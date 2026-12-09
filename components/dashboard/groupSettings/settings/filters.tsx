import { useMemo, type ChangeEvent } from "react";
import styles from "../../../../styles/components/dashboard/groupSettings/settings.module.css";
import TextInput from "../../../ui/textInput";
import type { FilterRule } from "../../../../types";
import { useGroupSettings } from "../../../../hooks/useGroupSettings";
import { t } from "../../../../utils/i18n";

const parseFilterRules = (raw: unknown): FilterRule[] => {
  if (!raw) return [];
  try {
    const rules = JSON.parse(String(raw));
    return Array.isArray(rules) ? rules : [];
  } catch (error) {
    console.error("Error parsing filter rules:", error);
    return [];
  }
};

const Filters = () => {
  const { settings, saveSetting } = useGroupSettings();
  const filterRules = useMemo(
    () => parseFilterRules(settings.filterRules),
    [settings.filterRules],
  );

  const saveFilterRules = (rules: FilterRule[]) =>
    saveSetting("filterRules", JSON.stringify(rules));

  const addRule = () => {
    const newRule: FilterRule = {
      id: Date.now().toString(),
      type: "keyword",
      condition: "exclude",
      value: "",
    };
    saveFilterRules([...filterRules, newRule]);
  };

  const removeRule = (ruleId: string) => {
    saveFilterRules(filterRules.filter((rule) => rule.id !== ruleId));
  };

  const updateRule = (ruleId: string, patch: Partial<FilterRule>) => {
    saveFilterRules(
      filterRules.map((rule) =>
        rule.id === ruleId ? { ...rule, ...patch } : rule,
      ),
    );
  };

  return (
    <>
      <label>
        <strong>{t("filters.title")}</strong>
      </label>
      <label>{t("filters.desc")}</label>

      <div style={{ marginTop: "1rem" }}>
        {filterRules.length === 0 ? (
          <div className={styles.emptyFilters}>
            <p>{t("filters.noRules")}</p>
          </div>
        ) : (
          filterRules.map((rule) => (
            <div key={rule.id} className={styles.filterRule}>
              <select
                value={rule.type}
                onChange={(e: ChangeEvent<HTMLSelectElement>) => {
                  const newType = e.target.value as FilterRule["type"];
                  updateRule(
                    rule.id,
                    newType !== rule.type
                      ? { type: newType, value: "" }
                      : { type: newType },
                  );
                }}
                className={styles.filterRuleSelect}
                style={{ width: "120px" }}
              >
                <option value="keyword">{t("filters.keyword")}</option>
                <option value="media">{t("filters.media")}</option>
                <option value="author">{t("filters.author")}</option>
              </select>

              <select
                value={rule.condition}
                onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                  updateRule(rule.id, {
                    condition: e.target.value as FilterRule["condition"],
                  })
                }
                className={styles.filterRuleSelect}
                style={{ width: "100px" }}
              >
                <option value="include">{t("filters.include")}</option>
                <option value="exclude">{t("filters.exclude")}</option>
              </select>

              {rule.type === "keyword" ? (
                <TextInput
                  placeholder={t("filters.enterKeywords")}
                  value={rule.value}
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    updateRule(rule.id, { value: e.target.value })
                  }
                  className={styles.filterRuleInput}
                />
              ) : rule.type === "author" ? (
                <select
                  value={rule.value}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    updateRule(rule.id, { value: e.target.value })
                  }
                  className={styles.filterRuleSelect}
                  style={{ flex: 1 }}
                >
                  <option value="">{t("filters.selectAuthorType")}</option>
                  <option value="human">{t("common.human")}</option>
                  <option value="webhook">{t("common.webhook")}</option>
                  <option value="bot">{t("common.bot")}</option>
                </select>
              ) : (
                <select
                  value={rule.value}
                  onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                    updateRule(rule.id, { value: e.target.value })
                  }
                  className={styles.filterRuleSelect}
                  style={{ flex: 1 }}
                >
                  <option value="">{t("filters.selectMediaType")}</option>
                  <option value="images">{t("filters.images")}</option>
                  <option value="videos">{t("filters.videos")}</option>
                  <option value="attachments">{t("filters.attachments")}</option>
                  <option value="links">{t("filters.links")}</option>
                  <option value="embeds">{t("filters.embeds")}</option>
                </select>
              )}

              <button
                onClick={() => removeRule(rule.id)}
                className={styles.removeRuleButton}
              >
                {t("common.remove")}
              </button>
            </div>
          ))
        )}

        <button onClick={addRule} className={styles.addRuleButton}>
          {t("filters.addRule")}
        </button>
      </div>

      {filterRules.length > 0 && (
        <div className={styles.filterHelp}>
          <strong>{t("filters.howItWorks")}</strong>
          <ul>
            <li>
              <strong>{t("filters.include")}:</strong> {t("filters.includeDesc")}
            </li>
            <li>
              <strong>{t("filters.exclude")}:</strong> {t("filters.excludeDesc")}
            </li>
            <li>
              <strong>{t("filters.keyword")}:</strong> {t("filters.keywordsDesc")}
            </li>
            <li>
              <strong>{t("filters.media")}:</strong> {t("filters.mediaDesc")}
            </li>
            <li>
              <strong>{t("filters.author")}:</strong> {t("filters.authorDesc")}
            </li>
          </ul>
        </div>
      )}
    </>
  );
};

export default Filters;
