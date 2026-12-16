import Link from "next/link";
import type { ReactNode } from "react";
import styles from "../../styles/Article.module.css";
import config from "../../utils/config.json";
import { guides, setupPaths, type GuideId } from "../../utils/guides";
import { localizedPath, localizedUrl, SITE_URL } from "../../utils/i18n";
import Footer from "../Footer";
import Header from "../Header";
import LocalizedHead from "../LocalizedHead";

interface GuideProps {
  id: GuideId;
  title: string;
  description: string;
  intro: ReactNode;
  example: [string, string][];
  heading: string;
  steps: string[];
  faq: [string, string][];
  related: GuideId[];
  docs: string;
}

export default function Guide({ id, title, description, intro, example, heading, steps, faq, related, docs }: GuideProps) {
  const fr = id === "fr";
  const lang = fr ? "fr" : "en";
  const { path, label } = guides[id];
  const article = path.startsWith("/blog/");
  const invite = fr ? "Ajouter Orax à Discord" : "Add Orax to Discord";
  return (
    <>
      <LocalizedHead
        lang={lang}
        path={path}
        alternatePaths={fr || id === "setup" ? setupPaths : { en: path }}
        title={`${title} | Orax`}
        description={description}
        imageAlt="Orax"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": article ? "Article" : "WebPage",
          name: title,
          headline: title,
          description,
          url: localizedUrl(lang, path),
          inLanguage: lang,
          author: { "@type": "Organization", name: "Orax", url: SITE_URL },
        }}
      />
      <Header lang={lang} />
      <main className={styles.page} lang={lang}>
        <nav className={styles.breadcrumb} aria-label={fr ? "Fil d’Ariane" : "Breadcrumb"}>
          <Link href={fr ? "/fr" : "/"}>Orax</Link> / <span>{label}</span>
        </nav>
        <header className={styles.hero}>
          <h1 className={styles.heroTitle}>{title}</h1>
          <p className={styles.heroSubtitle}>{description}</p>
          <a className={styles.ctaPrimary} href={config.inviteLink}>{invite}</a>
        </header>
        <article className={styles.content}>
          <p>{intro}</p>
          <figure className={styles.example}>
            <figcaption>{fr ? "Exemple de conversation" : "Example conversation"}</figcaption>
            {example.map(([channel, message]) => (
              <div key={channel}><b>{channel}</b> {message}</div>
            ))}
          </figure>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{heading}</h2>
            <ol className={styles.orderedList}>
              {steps.map((step) => <li key={step}>{step}</li>)}
            </ol>
            <a className={styles.linkInline} href={`https://docs.oraxbot.com/${docs}`}>
              {fr ? "Documentation des commandes (anglais)" : `Documentation: ${label}`}
            </a>
          </section>
          <section className={styles.faq}>
            <h2 className={styles.sectionTitle}>{fr ? "Questions fréquentes" : "Frequently asked questions"}</h2>
            {faq.map(([question, answer]) => (
              <div className={styles.faqItem} key={question}>
                <h3 className={styles.faqQ}>{question}</h3>
                <p className={styles.faqA}>{answer}</p>
              </div>
            ))}
          </section>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>{fr ? "À lire aussi" : "Related guides"}</h2>
            <ul className={styles.list}>
              {related.map((key) => {
                const code = key === "fr" ? "fr" : "en";
                return (
                  <li key={key}>
                    <Link className={styles.linkInline} lang={code} href={localizedPath(code, guides[key].path)}>
                      {guides[key].label}
                    </Link>
                  </li>
                );
              })}
              {fr && <li><Link className={styles.linkInline} href="/fr/blog/discord-auto-translation-free">Traduire automatiquement les messages Discord</Link></li>}
            </ul>
          </section>
          <div className={styles.finalCtaButtons}>
            <a className={styles.ctaPrimary} href={config.inviteLink}>{invite}</a>
            <Link className={styles.ctaSecondary} href="/dashboard">{fr ? "Tableau de bord" : "Dashboard"}</Link>
          </div>
        </article>
      </main>
      <Footer lang={lang} />
    </>
  );
}
