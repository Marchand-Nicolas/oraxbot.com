import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
} from "react";
import Link from "next/link";
import styles from "../../../../styles/dashboard/OwnedGroup.module.css";
import settingsStyles from "../../../../styles/components/dashboard/groupSettings/settings.module.css";
import exploreStyles from "../../../../styles/components/dashboard/groupSettings/exploreTab.module.css";
import config from "../../../../utils/config.json";
import type { Channel } from "../../../../types";
import type { PlatformConfig } from "../../../../utils/platforms";
import { platformApi } from "../../../../utils/platformApi";
import { t } from "../../../../utils/i18n";
import Skeleton from "../../../ui/skeleton";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const DESCRIPTION_DEBOUNCE_MS = 500;
const ALLOWED_MIME_TYPES = new Set([
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
]);

interface PublishForm {
  description: string;
  image_url: string;
  alerts_channel_id: string;
  published: boolean;
}

type PendingImageAction =
  | { type: "upload"; dataUrl: string }
  | { type: "remove" };

interface ExploreTabProps {
  groupId?: string | string[];
  guildId?: string;
  platform?: PlatformConfig;
  onGroupNameResolved?: (name: string) => void;
}

const EMPTY_FORM: PublishForm = {
  description: "",
  image_url: "",
  alerts_channel_id: "",
  published: false,
};

const ExploreTab = ({
  groupId,
  guildId,
  platform,
  onGroupNameResolved,
}: ExploreTabProps) => {
  const resolvedGroupId = Array.isArray(groupId) ? groupId[0] : groupId;

  const [form, setForm] = useState<PublishForm>(EMPTY_FORM);
  const [isPublishedLive, setIsPublishedLive] = useState(false);
  const [channels, setChannels] = useState<Channel[]>([]);
  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [error, setError] = useState("");

  const [optimisticImageData, setOptimisticImageData] = useState<string | null>(
    null,
  );
  const [selectedFileName, setSelectedFileName] = useState("");
  const [isImageBusy, setIsImageBusy] = useState(false);
  const [imageError, setImageError] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const formRef = useRef<PublishForm>(EMPTY_FORM);
  const savedImageUrlRef = useRef("");
  const savingRef = useRef(false);
  const dirtyRef = useRef(false);
  const pendingImageActionRef = useRef<PendingImageAction | null>(null);
  const descriptionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null,
  );
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (descriptionTimerRef.current) {
        clearTimeout(descriptionTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (!resolvedGroupId) return;
    let cancelled = false;

    if (descriptionTimerRef.current) {
      clearTimeout(descriptionTimerRef.current);
      descriptionTimerRef.current = null;
    }
    dirtyRef.current = false;
    pendingImageActionRef.current = null;

    setIsInitialLoading(true);
    setError("");
    setImageError("");
    setOptimisticImageData(null);
    setSelectedFileName("");
    setIsImageBusy(false);

    async function loadExistingData() {
      try {
        const res = await fetch(
          `${config.apiV2}explore_get_group?group_id=${encodeURIComponent(
            resolvedGroupId!,
          )}`,
        );
        if (!res.ok) return;
        const data = await res.json();
        if (cancelled || !data || !data.result || !data.group) return;
        const g = data.group;
        const published = g.published === 1 || g.published === true;
        const loaded: PublishForm = {
          description: g.description || "",
          image_url: g.image_url || "",
          alerts_channel_id: g.alerts_channel_id || "",
          published,
        };
        formRef.current = loaded;
        savedImageUrlRef.current = loaded.image_url;
        setForm(loaded);
        setIsPublishedLive(published);
        if (
          typeof g.name === "string" &&
          g.name.trim() &&
          g.name !== "Unknown group"
        ) {
          onGroupNameResolved?.(g.name);
        }
      } catch (e) {
        console.error("Failed to load existing explore group data", e);
      } finally {
        if (!cancelled) setIsInitialLoading(false);
      }
    }

    loadExistingData();
    return () => {
      cancelled = true;
    };
  }, [resolvedGroupId, onGroupNameResolved]);

  useEffect(() => {
    if (!guildId) return;
    let cancelled = false;

    async function loadChannels() {
      try {
        const data = await platformApi<{ result?: Channel[] }>(
          "get_guild_channels",
          { guildId },
          { platform },
        );
        if (cancelled) return;
        if (data && Array.isArray(data.result)) {
          setChannels(data.result);
        } else {
          setChannels([]);
        }
      } catch (e) {
        console.error("Failed to load channels for explore tab", e);
        if (!cancelled) setChannels([]);
      }
    }

    loadChannels();
    return () => {
      cancelled = true;
    };
  }, [guildId, platform]);

  const flushSave = useCallback(async () => {
    if (!resolvedGroupId || savingRef.current) return;

    if (descriptionTimerRef.current) {
      clearTimeout(descriptionTimerRef.current);
      descriptionTimerRef.current = null;
    }

    savingRef.current = true;
    if (mountedRef.current) {
      setError("");
    }

    try {
      while (dirtyRef.current || pendingImageActionRef.current) {
        dirtyRef.current = false;
        const imageAction = pendingImageActionRef.current;
        pendingImageActionRef.current = null;

        if (mountedRef.current && imageAction) {
          setIsImageBusy(true);
        }

        const snapshot = formRef.current;
        const payload = {
          group_id: resolvedGroupId,
          description: snapshot.description || null,
          image_url:
            imageAction?.type === "remove"
              ? null
              : savedImageUrlRef.current || null,
          image_data:
            imageAction?.type === "upload" ? imageAction.dataUrl : undefined,
          remove_image: imageAction?.type === "remove" ? true : undefined,
          alerts_channel_id: snapshot.alerts_channel_id || null,
          published: snapshot.published ? 1 : 0,
        };

        const data = await platformApi<{
          result?: boolean;
          image_url?: string | null;
          message?: string;
          error?: string | number;
        }>("explore_save_group", payload, { platform });

        if (!data || data.result === false || data.error) {
          if (
            mountedRef.current &&
            imageAction &&
            !pendingImageActionRef.current
          ) {
            setOptimisticImageData(null);
            setSelectedFileName("");
            setForm((prev) => {
              const next = { ...prev, image_url: savedImageUrlRef.current };
              formRef.current = next;
              return next;
            });
            setIsImageBusy(false);
          }
          throw new Error(
            data?.message ||
              (typeof data?.error === "string" ? data.error : "") ||
              t("groupSettings.exploreSaveError"),
          );
        }

        const confirmedImageUrl =
          typeof data.image_url === "string"
            ? data.image_url
            : data.image_url === null
              ? ""
              : savedImageUrlRef.current;
        savedImageUrlRef.current = confirmedImageUrl;

        if (mountedRef.current) {
          setIsPublishedLive(snapshot.published);
          if (imageAction && !pendingImageActionRef.current) {
            setOptimisticImageData(null);
            setSelectedFileName("");
            setForm((prev) => {
              const next = { ...prev, image_url: confirmedImageUrl };
              formRef.current = next;
              return next;
            });
            setIsImageBusy(false);
          }
        }
      }

    } catch (e) {
      console.error(e);
      if (mountedRef.current) {
        setIsImageBusy(false);
        setError(
          e instanceof Error && e.message
            ? e.message
            : t("groupSettings.exploreSaveError"),
        );
      }
    } finally {
      savingRef.current = false;
    }
  }, [resolvedGroupId, platform]);

  const queueImmediateSave = useCallback(() => {
    dirtyRef.current = true;
    void flushSave();
  }, [flushSave]);

  const handlePublishedChange = (e: ChangeEvent<HTMLInputElement>) => {
    const checked = e.target.checked;
    setForm((prev) => {
      const next = { ...prev, published: checked };
      formRef.current = next;
      return next;
    });
    queueImmediateSave();
  };

  const handleChannelChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setForm((prev) => {
      const next = { ...prev, alerts_channel_id: value };
      formRef.current = next;
      return next;
    });
    queueImmediateSave();
  };

  const handleDescriptionChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setForm((prev) => {
      const next = { ...prev, description: value };
      formRef.current = next;
      return next;
    });
    if (descriptionTimerRef.current) {
      clearTimeout(descriptionTimerRef.current);
    }
    descriptionTimerRef.current = setTimeout(() => {
      descriptionTimerRef.current = null;
      queueImmediateSave();
    }, DESCRIPTION_DEBOUNCE_MS);
  };

  const handleDescriptionBlur = () => {
    if (descriptionTimerRef.current) {
      clearTimeout(descriptionTimerRef.current);
      descriptionTimerRef.current = null;
      queueImmediateSave();
    }
  };

  const processSelectedFile = (file: File | undefined | null) => {
    if (!file) return;

    setImageError("");

    if (!ALLOWED_MIME_TYPES.has(file.type)) {
      setImageError(t("groupSettings.exploreBannerUnsupported"));
      return;
    }

    if (file.size > MAX_IMAGE_BYTES) {
      setImageError(t("groupSettings.exploreBannerTooLarge"));
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setOptimisticImageData(reader.result);
        setSelectedFileName(file.name);
        setIsImageBusy(true);
        pendingImageActionRef.current = {
          type: "upload",
          dataUrl: reader.result,
        };
        if (fileInputRef.current) {
          fileInputRef.current.value = "";
        }
        void flushSave();
      }
    };
    reader.onerror = () => {
      setImageError(t("groupSettings.exploreBannerReadError"));
    };
    reader.readAsDataURL(file);
  };

  const handleFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    processSelectedFile(file);
  };

  const handleDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };

  const handleDragLeave = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    processSelectedFile(file);
  };

  const handleRemoveImage = () => {
    setOptimisticImageData(null);
    setSelectedFileName("");
    setImageError("");
    setIsImageBusy(true);
    setForm((prev) => {
      const next = { ...prev, image_url: "" };
      formRef.current = next;
      return next;
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    pendingImageActionRef.current = { type: "remove" };
    void flushSave();
  };

  const previewSrc = optimisticImageData || form.image_url;

  if (isInitialLoading) {
    return (
      <div className={styles.settingsContainer}>
        <div className={styles.tabSettingsGrid}>
          <Skeleton height="420px" width="100%" />
          <Skeleton height="420px" width="100%" />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.settingsContainer}>
      {error && (
        <div className={exploreStyles.errorBanner} role="alert">
          {error}
        </div>
      )}

      <div className={styles.tabSettingsGrid}>
        {/* Public Listing Column */}
        <div className={styles.settingsColumn}>
          <div className={exploreStyles.sectionHeaderRow}>
            <h3 className={exploreStyles.sectionTitleInline}>
              {t("groupSettings.exploreListingTitle")}
            </h3>
            {isPublishedLive && resolvedGroupId && (
              <div className={exploreStyles.statusGroup}>
                <Link
                  href={`/explore?group=${encodeURIComponent(resolvedGroupId)}`}
                  className={exploreStyles.viewListingLink}
                >
                  {t("groupSettings.exploreViewListing")} ↗
                </Link>
              </div>
            )}
          </div>

          <div className={styles.settingItem}>
            <label className={exploreStyles.checkboxLabel}>
              <input
                type="checkbox"
                name="published"
                checked={form.published}
                onChange={handlePublishedChange}
              />
              <strong>{t("groupSettings.explorePublishedLabel")}</strong>
            </label>
            <p className={exploreStyles.hint}>
              {t("groupSettings.explorePublishedDescPrefix")}
              <Link
                href="/explore"
                target="_blank"
                rel="noreferrer"
                className={exploreStyles.inlineLink}
              >
                {t("groupSettings.explorePublishedDescLink")}
              </Link>
              {t("groupSettings.explorePublishedDescSuffix")}
            </p>
          </div>

          <div className={styles.settingItem}>
            <label
              htmlFor="explore-description"
              className={exploreStyles.fieldLabel}
            >
              {t("groupSettings.exploreDescriptionLabel")}
            </label>
            <textarea
              id="explore-description"
              className={exploreStyles.textarea}
              name="description"
              value={form.description}
              onChange={handleDescriptionChange}
              onBlur={handleDescriptionBlur}
              placeholder={t("groupSettings.exploreDescriptionPlaceholder")}
              rows={5}
            />
          </div>

          <div className={styles.settingItem}>
            <label
              htmlFor="explore-proposals-channel"
              className={exploreStyles.fieldLabel}
            >
              {t("groupSettings.exploreProposalsChannelLabel")}
            </label>
            <select
              id="explore-proposals-channel"
              className={settingsStyles.selectInput}
              name="alerts_channel_id"
              value={form.alerts_channel_id}
              onChange={handleChannelChange}
            >
              <option value="">
                {t("groupSettings.exploreSelectChannel")}
              </option>
              {channels.map((channel) => (
                <option key={channel.id} value={channel.id}>
                  {channel.name}
                </option>
              ))}
            </select>
            <p className={exploreStyles.hint}>
              {t("groupSettings.exploreProposalsChannelHint", {
                platform: platform?.label || "",
              }).replace(/\s{2,}/g, " ")}
            </p>
          </div>
        </div>

        {/* Banner Image Column */}
        <div className={styles.settingsColumn}>
          <h3 className={styles.sectionTitle}>
            {t("groupSettings.exploreBannerTitle")}
          </h3>

          <div className={styles.settingItem}>
            <span className={exploreStyles.fieldLabel}>
              {t("groupSettings.exploreBannerLabel")}
            </span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              onChange={handleFileInputChange}
              className={exploreStyles.hiddenFileInput}
            />
            <div
              className={`${exploreStyles.uploadDropzone} ${
                isDragging ? exploreStyles.uploadDropzoneDragging : ""
              }`}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
            >
              <svg
                className={exploreStyles.uploadIcon}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909m-18 3.75h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5zm10.5-11.25h.008v.008h-.008V8.25zm.375 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z"
                />
              </svg>
              <p className={exploreStyles.uploadDropzoneTitle}>
                {selectedFileName
                  ? t("groupSettings.exploreBannerSelected", {
                      name: selectedFileName,
                    })
                  : t("groupSettings.exploreBannerDropzone")}
              </p>
              <p className={exploreStyles.hint}>
                {t("groupSettings.exploreBannerHint")}
              </p>
            </div>

            {imageError && <p className={exploreStyles.error}>{imageError}</p>}

            {previewSrc && (
              <div className={exploreStyles.imagePreviewWrap}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  key={previewSrc}
                  src={previewSrc}
                  alt="Group banner preview"
                  className={exploreStyles.imagePreview}
                />
                <div className={exploreStyles.imagePreviewActions}>
                  <button
                    type="button"
                    className={exploreStyles.removeImageButton}
                    onClick={handleRemoveImage}
                    disabled={isImageBusy}
                  >
                    {t("groupSettings.exploreBannerRemove")}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExploreTab;
