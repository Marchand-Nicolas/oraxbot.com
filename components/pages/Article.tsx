import Head from "next/head";
import Link from "next/link";
import styles from "../../styles/Article.module.css";
import Footer from "../Footer";
import Header from "../Header";
import LocalizedHead from "../LocalizedHead";
import config from "../../utils/config.json";
import { createBlogTranslator } from "../../utils/i18n/blog";
import { getArticleMeta } from "../../utils/i18n/blog/articles";
import { SITE_URL, localizedUrl, type LanguageCode } from "../../utils/i18n";

const ARTICLE_SLUG = "discord-auto-translation-free";
const ARTICLE_PATH = `/blog/${ARTICLE_SLUG}`;

const ARTICLE_META = getArticleMeta(ARTICLE_SLUG);

const LOCALE_FOR_DATE: Record<LanguageCode, string> = {
  en: "en-US",
  fr: "fr-FR",
  es: "es-ES",
};

interface ArticleProps {
  lang: LanguageCode;
}

export default function Article({ lang }: ArticleProps) {
  const t = createBlogTranslator(lang);
  const title = t("metaTitle");
  const description = t("metaDescription");
  const homePath = lang === "en" ? "/" : `/${lang}/`;
  const pricingPath = lang === "en" ? "/pricing" : `/${lang}/pricing`;

  const publishedDate = new Date(ARTICLE_META.publishedAt);
  const formattedPublishedDate = new Intl.DateTimeFormat(
    LOCALE_FOR_DATE[lang],
    { year: "numeric", month: "long", day: "numeric" },
  ).format(publishedDate);

  const faqItems = [
    ["faq1Q", "faq1A"],
    ["faq2Q", "faq2A"],
    ["faq3Q", "faq3A"],
    ["faq4Q", "faq4A"],
  ] as const;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    inLanguage: lang,
    mainEntity: faqItems.map(([qKey, aKey]) => ({
      "@type": "Question",
      name: t(qKey),
      acceptedAnswer: {
        "@type": "Answer",
        text: t(aKey),
      },
    })),
  };

  return (
    <>
      <LocalizedHead
        lang={lang}
        path={ARTICLE_PATH}
        title={title}
        description={description}
        keywords={t("metaKeywords")}
        imageAlt={t("ogImageAlt")}
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: t("heroTitle"),
          description,
          inLanguage: lang,
          datePublished: ARTICLE_META.publishedAt,
          dateModified: ARTICLE_META.modifiedAt,
          mainEntityOfPage: {
            "@type": "WebPage",
            "@id": localizedUrl(lang, ARTICLE_PATH),
          },
          author: {
            "@type": "Organization",
            name: "Orax",
            url: SITE_URL,
          },
          publisher: {
            "@type": "Organization",
            name: "Orax",
            url: SITE_URL,
          },
        }}
      />
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      </Head>
      <Header lang={lang} />
      <main className={styles.page}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href={homePath}>{t("breadcrumbHome")}</Link>
          <span className={styles.breadcrumbSep} aria-hidden="true">
            /
          </span>
          <span className={styles.breadcrumbCurrent}>
            {t("breadcrumbGuide")}
          </span>
        </nav>

        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>{t("heroTitle")}</h1>
          <p className={styles.heroSubtitle}>{t("heroSubtitle")}</p>
          <div className={styles.meta}>
            <time dateTime={ARTICLE_META.publishedAt}>
              {t("publishedOn", { date: formattedPublishedDate })}
            </time>
            <span className={styles.metaDot} aria-hidden="true">
              ·
            </span>
            <span>
              {t("readingTime", {
                minutes: ARTICLE_META.readingTimeMinutes,
              })}
            </span>
          </div>
        </header>

        <article className={styles.content}>
          <p>{t("introP1")}</p>
          <p>
            {t("introP2Before")}
            <Link href={pricingPath} className={styles.linkInline}>
              {t("pricingLinkAnchor")}
            </Link>
            {t("introP2After")}
          </p>

          <nav className={styles.toc} aria-label={t("tocTitle")}>
            <p className={styles.tocTitle}>{t("tocTitle")}</p>
            <ul className={styles.tocList}>
              <li>
                <a href="#how-it-works">{t("tocHowItWorks")}</a>
              </li>
              <li>
                <a href="#setup">{t("tocSetup")}</a>
              </li>
              <li>
                <a href="#protected">{t("tocProtected")}</a>
              </li>
              <li>
                <a href="#faq">{t("tocFaq")}</a>
              </li>
            </ul>
          </nav>

          <section id="how-it-works" className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("howTitle")}</h2>
            <p>{t("howP1")}</p>
            <ul className={styles.list}>
              <li>{t("howLi1")}</li>
              <li>{t("howLi2")}</li>
              <li>{t("howLi3")}</li>
            </ul>
          </section>

          <section id="setup" className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("setupTitle")}</h2>

            <div className={styles.step}>
              <h3 className={styles.stepTitle}>{t("step1Title")}</h3>
              <p>{t("step1Body")}</p>
              <a
                href={config.inviteLink}
                target="_blank"
                rel="noreferrer"
                className={styles.ctaPrimary}
              >
                {t("step1Cta")}
              </a>
              <p className={styles.note}>{t("step1Note")}</p>
            </div>

            <div className={styles.step}>
              <h3 className={styles.stepTitle}>{t("step2Title")}</h3>
              <p>{t("step2Body")}</p>
              <ul className={styles.list}>
                <li>{t("step2Ex1")}</li>
                <li>{t("step2Ex2")}</li>
                <li>{t("step2Ex3")}</li>
              </ul>
              <p>{t("step2After")}</p>
            </div>

            <div className={styles.step}>
              <h3 className={styles.stepTitle}>{t("step3Title")}</h3>
              <p>
                {t("step3BodyBefore")}
                <a
                  href={config.topggVoteUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={styles.linkInline}
                >
                  {t("step3TopggLink")}
                </a>
                {t("step3BodyAfter")}
              </p>
            </div>

            <div className={styles.step}>
              <h3 className={styles.stepTitle}>{t("step4Title")}</h3>
              <ol className={styles.orderedList}>
                <li>{t("step4Li1")}</li>
                <li>{t("step4Li2")}</li>
                <li>{t("step4Li3")}</li>
              </ol>
            </div>
          </section>

          <section id="protected" className={styles.section}>
            <h2 className={styles.sectionTitle}>{t("protectedTitle")}</h2>
            <p>{t("protectedP1")}</p>
            <ul className={styles.list}>
              <li>{t("protectedLi1")}</li>
              <li>{t("protectedLi2")}</li>
              <li>{t("protectedLi3")}</li>
              <li>{t("protectedLi4")}</li>
            </ul>
            <p className={styles.note}>{t("protectedNote")}</p>
          </section>

          <section id="faq" className={styles.faq}>
            <h2 className={styles.sectionTitle}>{t("faqTitle")}</h2>
            {faqItems.map(([qKey, aKey]) => (
              <div key={qKey} className={styles.faqItem}>
                <h3 className={styles.faqQ}>{t(qKey)}</h3>
                <p className={styles.faqA}>{t(aKey)}</p>
              </div>
            ))}
          </section>

          <section className={styles.finalCta}>
            <h2 className={styles.finalCtaTitle}>{t("ctaTitle")}</h2>
            <p className={styles.finalCtaSubtitle}>{t("ctaSubtitle")}</p>
            <div className={styles.finalCtaButtons}>
              <a
                href={config.inviteLink}
                target="_blank"
                rel="noreferrer"
                className={styles.ctaPrimary}
              >
                {t("ctaPrimary")}
              </a>
              <a
                href={config.topggVoteUrl}
                target="_blank"
                rel="noreferrer"
                className={styles.ctaSecondary}
              >
                {t("ctaSecondary")}
              </a>
            </div>
          </section>

          <Link href={homePath} className={styles.backHome}>
            ← {t("backToHome")}
          </Link>
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
