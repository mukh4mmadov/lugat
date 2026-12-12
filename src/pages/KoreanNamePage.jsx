import { useMemo, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import GlassCard from "../components/GlassCard";
import ShareResult from "../components/ShareResult";
import { useDocumentTitle } from "../hooks/useDocumentTitle";
import { RU_PREFIX } from "../hooks/useLocalePath";
import { POPULAR_NAMES, POPULAR_NAMES_RU, splitBlock, toHangul } from "../lib/hangulName";
import { drawNameCard } from "../lib/nameCard";
import { SITE_URL } from "../lib/resultCard";
import { speakKorean } from "../lib/speech";

const SOUND = {
  ㄱ: "g/k", ㄴ: "n", ㄷ: "d", ㄹ: "r/l", ㅁ: "m", ㅂ: "b", ㅅ: "s", ㅇ: "–/ng", ㅈ: "j", ㅊ: "ch", ㅋ: "k", ㅌ: "t", ㅍ: "p", ㅎ: "h",
  ㅏ: "a", ㅑ: "ya", ㅓ: "eo", ㅔ: "e", ㅖ: "ye", ㅗ: "o", ㅛ: "yo", ㅜ: "u", ㅠ: "yu", ㅡ: "eu", ㅣ: "i", ㅘ: "wa", ㅝ: "wo", ㅞ: "we", ㅟ: "wi",
};

export default function KoreanNamePage() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const ru = RU_PREFIX.test(pathname) || i18n.language === "ru";
  const path = ru ? "/ru/koreyskoe-imya" : "/koreyscha-ism";
  const rate = useSelector((state) => state.progress.settings.speechRate);
  const [params, setParams] = useSearchParams();
  const [name, setName] = useState(() => (params.get("name") || "").slice(0, 40));
  const hangul = useMemo(() => toHangul(name), [name]);
  const shown = name.trim();
  useDocumentTitle(t("koreanName.title"));

  function change(value) {
    const next = value.slice(0, 40);
    setName(next);
    setParams(next.trim() ? { name: next.trim() } : {}, { replace: true });
  }

  const shareUrl = `${SITE_URL}${path}`;
  const blocks = hangul.replace(/\s/g, "").split("");

  return (
    <div className="mx-auto max-w-3xl space-y-5">
      <header className="px-1">
        <h1 className="text-3xl font-black leading-tight">{t("koreanName.title")}</h1>
        <p className="mt-2 text-slate-600 dark:text-slate-300">{t("koreanName.lead")}</p>
      </header>

      <GlassCard>
        <label htmlFor="korean-name" className="text-sm font-black text-slate-600 dark:text-slate-300">{t("koreanName.label")}</label>
        <input
          id="korean-name"
          value={name}
          onChange={(event) => change(event.target.value)}
          placeholder={t("koreanName.placeholder")}
          autoComplete="off"
          autoCapitalize="words"
          spellCheck={false}
          className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-lg font-bold text-slate-900 outline-none focus:border-brand-500 dark:border-white/10 dark:bg-slate-900 dark:text-white"
        />
        <div className="mt-5 min-h-[9rem] rounded-3xl bg-slate-950 px-4 py-6 text-center text-white" aria-live="polite">
          {hangul ? (
            <>
              <p lang="ko" className="break-words text-5xl font-black leading-tight sm:text-6xl">{hangul}</p>
              <p className="mt-2 text-base font-bold text-white/70">{shown}</p>
              <button type="button" onClick={() => speakKorean(hangul, rate)} className="mt-4 rounded-xl bg-white/10 px-4 py-2 text-sm font-black hover:bg-white/20">
                🔊 {t("koreanName.listen")}
              </button>
            </>
          ) : (
            <p className="pt-10 text-sm font-bold text-white/60">{t("koreanName.empty")}</p>
          )}
        </div>
        {hangul && (
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <ShareResult
              draw={() => drawNameCard({ name: shown, hangul, eyebrow: t("koreanName.eyebrow"), footer: t("koreanName.cardFooter"), link: `ktalim.uz${path}` })}
              text={t("koreanName.shareText", { name: shown, hangul })}
              url={shareUrl}
              label={t("koreanName.share")}
              fileName={`korean-name-${hangul.replace(/\s/g, "")}`}
            />
          </div>
        )}
      </GlassCard>

      {blocks.length > 0 && (
        <GlassCard>
          <h2 className="text-xl font-black">{t("koreanName.blocks")}</h2>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t("koreanName.blocksText")}</p>
          <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {blocks.map((block, index) => (
              <div key={`${block}-${index}`} className="rounded-2xl bg-slate-100 p-3 text-center dark:bg-white/5">
                <p lang="ko" className="text-3xl font-black">{block}</p>
                <p className="mt-1 text-xs font-bold text-slate-600 dark:text-slate-300">
                  {splitBlock(block).map((letter) => `${letter} ${SOUND[letter] || ""}`).join(" + ")}
                </p>
              </div>
            ))}
          </div>
        </GlassCard>
      )}

      <GlassCard>
        <h2 className="text-xl font-black">{t("koreanName.popular")}</h2>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {(ru ? POPULAR_NAMES_RU : POPULAR_NAMES).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                change(item);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex items-baseline justify-between gap-2 rounded-xl bg-slate-100 px-3 py-2 text-left hover:bg-brand-100 dark:bg-white/5 dark:hover:bg-brand-500/20"
            >
              <span className="text-sm font-bold text-slate-700 dark:text-slate-200">{item}</span>
              <span lang="ko" className="font-black text-slate-900 dark:text-white">{toHangul(item)}</span>
            </button>
          ))}
        </div>
      </GlassCard>

      <GlassCard>
        <h2 className="text-xl font-black">{t("koreanName.howTitle")}</h2>
        <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700 marker:text-slate-400 dark:text-slate-200">
          <li>{t("koreanName.how1")}</li>
          <li>{t("koreanName.how2")}</li>
          <li>{t("koreanName.how3")}</li>
          <li>{t("koreanName.how4")}</li>
        </ul>
        <div className="mt-4 flex flex-wrap gap-2">
          <Link to={ru ? "/ru/guides/hangul" : "/guides/hangul"} className="rounded-xl bg-brand-600 px-4 py-2 text-sm font-black text-white hover:bg-brand-700">{t("koreanName.learn")} →</Link>
          <Link to={ru ? "/ru/guides" : "/guides"} className="rounded-xl bg-slate-200 px-4 py-2 text-sm font-black text-slate-800 hover:bg-slate-300 dark:bg-white/10 dark:text-white">{t("guides.title")} →</Link>
        </div>
      </GlassCard>
    </div>
  );
}
