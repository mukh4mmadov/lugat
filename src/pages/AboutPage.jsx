import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Icon from "../components/Icon";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { useAuth } from "../hooks/useAuth";

const card = "rounded-3xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 md:p-8";
const WHAT = [
  ["cards", "/courses"],
  ["grammar", "/grammar"],
  ["topik", "/topik"],
  ["mic", "/speaking"],
  ["globe", "/korea"],
];

export default function AboutPage() {
  const { t } = useTranslation();
  const { user } = useAuth();
  useDocumentTitle(t("about.eyebrow"));

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <section className="rounded-3xl bg-slate-950 p-6 text-white ring-1 ring-slate-800 md:p-10">
        <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-400">{t("about.eyebrow")}</p>
        <h1 className="mt-3 text-3xl font-black leading-tight md:text-4xl">{t("about.title")}</h1>
        <p className="mt-4 text-base leading-7 text-slate-300 md:text-lg">{t("about.lead")}</p>
        {!user && (
          <Link to="/register" className="mt-6 inline-flex min-h-[3rem] items-center rounded-2xl bg-brand-500 px-6 font-black text-white transition hover:bg-brand-600">
            {t("about.startButton")}
          </Link>
        )}
      </section>

      <section className={card}>
        <h2 className="text-xl font-black md:text-2xl">{t("about.whatTitle")}</h2>
        <ul className="mt-4 space-y-2">
          {WHAT.map(([icon, to], index) => (
            <li key={to}>
              <Link to={to} className="flex items-start gap-3 rounded-2xl p-2 transition hover:bg-slate-100 dark:hover:bg-slate-800/60">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-500/10 text-brand-600 dark:text-brand-400">
                  <Icon name={icon} className="h-5 w-5" />
                </span>
                <span className="pt-1.5 text-sm leading-6 text-slate-700 dark:text-slate-200 md:text-base">{t(`about.what${index + 1}`)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <section className={card}>
          <h2 className="text-lg font-black md:text-xl">{t("about.whoTitle")}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{t("about.whoText")}</p>
        </section>
        <section className={card}>
          <h2 className="text-lg font-black md:text-xl">{t("about.freeTitle")}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{t("about.freeText")}</p>
          <Link to="/premium" className="mt-3 inline-flex items-center gap-1 text-sm font-black text-brand-600 dark:text-brand-400">
            Premium
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>
        </section>
      </div>

      <section className={card}>
        <h2 className="text-xl font-black md:text-2xl">{t("about.contactTitle")}</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">{t("about.contactText")}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <a
            href="https://t.me/mukh4mmadov"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-2xl bg-slate-900 px-5 text-sm font-black text-white dark:bg-white dark:text-slate-900"
          >
            <Icon name="send" className="h-4 w-4" />
            {t("about.telegramButton")}
          </a>
          <a
            href="mailto:omuhammadov467@gmail.com"
            className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-2xl border border-slate-300 px-5 text-sm font-black dark:border-slate-700"
          >
            <Icon name="mail" className="h-4 w-4" />
            omuhammadov467@gmail.com
          </a>
          <Link to="/feedback" className="inline-flex min-h-[2.75rem] items-center gap-2 rounded-2xl border border-slate-300 px-5 text-sm font-black dark:border-slate-700">
            <Icon name="mail" className="h-4 w-4" />
            {t("about.feedbackButton")}
          </Link>
        </div>
      </section>
    </div>
  );
}
