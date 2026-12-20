import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import GlassCard from "../components/GlassCard";
import Icon from "../components/Icon";
import { useAuth } from "../context/AuthContext";
import { formatDate } from "../lib/dates";
import { supabase } from "../lib/supabase";
import { normalizePromoCode } from "../data/promo";
import { PREMIUM_PLANS, TELEGRAM_USERNAME, formatPrice, premiumUntil, telegramOrderLink, usePremiumPrices } from "../lib/premium";

const FEATURES = [
  { key: "lessons", free: "full", premium: "full" },
  { key: "anki", free: "full", premium: "full" },
  { key: "grammarCourse", free: "full", premium: "full" },
  { key: "topik35", free: "full", premium: "full" },
  { key: "topikTypes", free: "full", premium: "full" },
  { key: "topikPapers", free: "none", premium: "full" },
  { key: "speaking", free: "limited", premium: "full" },
  { key: "ai", free: "limited", premium: "full" },
  { key: "aiReview", free: "limited", premium: "full" },
  { key: "stories", free: "limited", premium: "full" },
  { key: "grammarCheck", free: "limited", premium: "full" },
  { key: "korea", free: "limited", premium: "full" },
  { key: "freeze", free: "none", premium: "full" },
];

function PromoBox() {
  const { t, i18n } = useTranslation();
  const { user, refreshUser } = useAuth();
  const [params] = useSearchParams();
  const [code, setCode] = useState(() => normalizePromoCode(params.get("promo")).slice(0, 24));
  const [state, setState] = useState(null);

  const apply = async (event) => {
    event.preventDefault();
    setState({ busy: true });
    try {
      const { data } = await supabase.auth.getSession();
      const response = await fetch("/api/rewards", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${data.session?.access_token || ""}` },
        body: JSON.stringify({ kind: "promo", code }),
      });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        setState({ error: ["invalid", "expired", "used"].includes(payload.reason) ? payload.reason : "error" });
        return;
      }
      await refreshUser?.().catch(() => {});
      setState({ ok: t("premium.promo.ok", { count: payload.days, date: formatDate(payload.premiumUntil, i18n.language) }) });
    } catch {
      setState({ error: "error" });
    }
  };

  return (
    <GlassCard className="space-y-3 p-5">
      <h2 className="text-lg font-black">{t("premium.promo.title")}</h2>
      {user ? (
        <form onSubmit={apply} className="flex gap-2">
          <input
            value={code}
            onChange={(event) => setCode(normalizePromoCode(event.target.value).slice(0, 24))}
            placeholder="KTALIM7"
            aria-label={t("premium.promo.title")}
            className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-white px-4 py-3 font-mono text-base font-black uppercase tracking-widest outline-none focus:border-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:focus:border-white"
          />
          <button type="submit" disabled={state?.busy || code.length < 3} className="shrink-0 rounded-2xl bg-slate-900 px-5 py-3 text-sm font-black text-white disabled:opacity-50 dark:bg-white dark:text-slate-900">
            {t("premium.promo.apply")}
          </button>
        </form>
      ) : (
        <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">
          {t("premium.promo.signIn")}{" "}
          <Link to="/register" className="font-black text-blue-600 underline dark:text-blue-300">{t("nav.register", { defaultValue: "Register" })}</Link>
        </p>
      )}
      {state?.ok && <p role="status" className="text-sm font-black text-emerald-600">{state.ok}</p>}
      {state?.error && <p role="alert" className="text-sm font-bold text-rose-600">{t(`premium.promo.${state.error}`)}</p>}
    </GlassCard>
  );
}

function Cell({ value }) {
  const { t } = useTranslation();
  if (value === "full") return <Icon name="check" strokeWidth={2.5} className="mx-auto h-5 w-5 text-emerald-500" label="✓" />;
  if (value === "none") return <span className="text-slate-300 dark:text-slate-600">—</span>;
  if (value === "soon") return <span className="rounded-full bg-blue-100 px-2 py-0.5 text-[11px] font-black text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">{t("premium.soon")}</span>;
  return <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t("premium.limited")}</span>;
}

export default function PremiumPage() {
  const { t, i18n } = useTranslation();
  const { user, refreshUser } = useAuth();
  usePremiumPrices();
  const [plan, setPlan] = useState("quarter");
  const [copied, setCopied] = useState(false);
  const until = premiumUntil(user);
  const selected = PREMIUM_PLANS.find((item) => item.id === plan);

  useEffect(() => {
    if (user) refreshUser?.().catch(() => {});
  }, [user?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const message = t("premium.orderMessage", {
    plan: t(`premium.plan.${selected.id}`),
    price: formatPrice(selected.price),
    email: user?.email || "",
  });

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <section className="rounded-3xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 md:p-8">
        <p className="inline-flex items-center gap-1.5 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-black uppercase tracking-wider text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">
          <Icon name="gem" className="h-3.5 w-3.5" />
          Premium
        </p>
        <h1 className="mt-4 text-2xl font-black leading-tight md:text-4xl">{t("premium.title")}</h1>
        <p className="mt-3 text-base leading-7 text-slate-600 dark:text-slate-300">{t("premium.subtitle")}</p>
        {until && (
          <p role="status" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-100 px-4 py-2 text-sm font-black text-amber-800 dark:bg-amber-400/15 dark:text-amber-200">
            <Icon name="check" strokeWidth={2.5} className="h-4 w-4" />
            {t("premium.activeUntil", { date: formatDate(until, i18n.language) })}
          </p>
        )}
      </section>

      <div aria-label={t("premium.plansLabel")} role="radiogroup" className="grid gap-2.5 md:grid-cols-3 md:gap-3">
        {PREMIUM_PLANS.map((item) => {
          const monthly = Math.round(item.price / item.months / 100) * 100;
          const saving = Math.round((1 - monthly / PREMIUM_PLANS[0].price) * 100);
          const active = plan === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              onClick={() => setPlan(item.id)}
              aria-checked={active}
              className={`relative flex min-h-[4rem] items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left transition md:block md:p-5 ${
                active
                  ? "border-brand-500 bg-brand-50 dark:bg-brand-500/10"
                  : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              }`}
            >
              {item.id === "quarter" && (
                <span className="absolute -top-2.5 right-4 rounded-md bg-amber-400 px-2 py-0.5 text-[11px] font-black text-amber-950 md:left-5 md:right-auto">{t("premium.popular")}</span>
              )}
              <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 md:hidden ${active ? "border-brand-500" : "border-slate-400"}`}>
                {active && <span className="h-2.5 w-2.5 rounded-full bg-brand-500" />}
              </span>
              <span className="min-w-0 flex-1 md:block">
                <span className="block text-sm font-bold text-slate-700 dark:text-slate-200">{t(`premium.plan.${item.id}`)}</span>
                <span className="block text-xs text-slate-500 dark:text-slate-400">
                  {item.months > 1 ? t("premium.perMonth", { price: formatPrice(monthly) }) : t("premium.billedMonthly")}
                  {saving > 0 && <span className="ml-1.5 font-black text-emerald-700 dark:text-emerald-400">−{saving}%</span>}
                </span>
              </span>
              <span className="shrink-0 text-lg font-black tabular-nums md:mt-3 md:block md:text-3xl">
                {formatPrice(item.price)} <span className="text-xs font-bold text-slate-500 md:text-base">{t("premium.currency")}</span>
              </span>
            </button>
          );
        })}
      </div>

      {user ? (
        <div className="space-y-3">
          <a
            href={telegramOrderLink(message)}
            target="_blank"
            rel="noreferrer"
            className="flex min-h-[3.5rem] w-full items-center justify-center gap-2 rounded-2xl bg-brand-500 px-6 text-center text-base font-black text-white transition hover:bg-brand-600"
          >
            <Icon name="send" />
            {t("premium.buyTelegram", { plan: t(`premium.plan.${selected.id}`), price: formatPrice(selected.price) })}
          </a>
          <details className="group rounded-2xl border border-slate-200 bg-white text-sm dark:border-slate-800 dark:bg-slate-900">
            <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between px-4 font-bold">
              {t("premium.howTitle")}
              <Icon name="chevronDown" className="h-4 w-4 transition group-open:rotate-180" />
            </summary>
            <div className="space-y-3 px-4 pb-4">
              <ol className="space-y-2">
                {[1, 2, 3].map((step) => (
                  <li key={step} className="flex gap-3">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-900 text-xs font-black text-white dark:bg-white dark:text-slate-900">{step}</span>
                    <span className="leading-6 text-slate-700 dark:text-slate-200">{t(`premium.step${step}`, { username: TELEGRAM_USERNAME })}</span>
                  </li>
                ))}
              </ol>
              <div className="rounded-xl border border-dashed border-slate-300 p-3 dark:border-slate-700">
                <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{t("premium.messageHint", { username: TELEGRAM_USERNAME })}</p>
                <p className="mt-1 whitespace-pre-line font-semibold">{message}</p>
                <button type="button" onClick={copy} className="mt-2 min-h-[2.5rem] rounded-xl border border-slate-300 px-3 text-xs font-black dark:border-slate-700">
                  {copied ? t("premium.copied") : t("premium.copy")}
                </button>
              </div>
            </div>
          </details>
        </div>
      ) : (
        <div className="rounded-2xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{t("premium.signInFirst")}</p>
          <div className="mt-3 flex justify-center gap-2">
            <Link to="/register" className="inline-flex min-h-[2.75rem] items-center rounded-2xl bg-brand-500 px-5 text-sm font-black text-white">{t("nav.register", { defaultValue: "Register" })}</Link>
            <Link to="/login" state={{ from: { pathname: "/premium" } }} className="inline-flex min-h-[2.75rem] items-center rounded-2xl border border-slate-300 px-5 text-sm font-black dark:border-slate-700">{t("nav.login")}</Link>
          </div>
        </div>
      )}

      <section className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:p-6">
        <h2 className="text-lg font-black md:text-xl">{t("premium.compareTitle")}</h2>
        <div className="mt-3 grid grid-cols-[minmax(0,1fr)_4.5rem_4.5rem] items-center gap-x-2 border-b border-slate-200 pb-2 text-[11px] font-black uppercase tracking-wide text-slate-500 dark:border-slate-800 dark:text-slate-400 md:grid-cols-[minmax(0,1fr)_7rem_7rem]">
          <span>{t("premium.feature")}</span>
          <span className="text-center">{t("premium.free")}</span>
          <span className="text-center text-brand-600 dark:text-brand-400">{t("premium.colPremium")}</span>
        </div>
        <ul className="divide-y divide-slate-100 dark:divide-slate-800">
          {FEATURES.map((feature) => (
            <li key={feature.key} className="grid grid-cols-[minmax(0,1fr)_4.5rem_4.5rem] items-center gap-x-2 py-2.5 md:grid-cols-[minmax(0,1fr)_7rem_7rem]">
              <span className="min-w-0">
                <span className="block text-sm font-semibold">{t(`premium.f.${feature.key}`)}</span>
                <span className="hidden text-xs text-slate-500 dark:text-slate-400 md:block">{t(`premium.f.${feature.key}Hint`)}</span>
              </span>
              <span className="text-center"><Cell value={feature.free} /></span>
              <span className="text-center"><Cell value={feature.premium} /></span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{t("premium.soonNote")}</p>
      </section>

      <section className="rounded-3xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 md:p-6">
        <h2 className="text-lg font-black md:text-xl">{t("premium.faqTitle")}</h2>
        <div className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
          {[1, 2, 3, 4, 5].map((n) => (
            <details key={n} className="group py-1">
              <summary className="flex min-h-[3rem] cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold md:text-base">
                {t(`premium.faq${n}.q`)}
                <Icon name="chevronDown" className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
              </summary>
              <p className="pb-3 text-sm leading-6 text-slate-600 dark:text-slate-300">{t(`premium.faq${n}.a`, { username: TELEGRAM_USERNAME })}</p>
            </details>
          ))}
        </div>
      </section>

      <PromoBox />
    </div>
  );
}
