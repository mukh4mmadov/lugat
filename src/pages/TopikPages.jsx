import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, Navigate, useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { recordTopik, setPreference, store } from "../store";
import GlassCard from "../components/GlassCard";
import Icon from "../components/Icon";
import { useAuth } from "../context/AuthContext";
import PdfPageViewer from "../components/PdfPageViewer";
import TopikQuestion, { preloadPaperPages } from "../components/TopikQuestion";
import { useTopikExamContext } from "../hooks/useTopikExamContext";
import {
  EXAM_LEVELS,
  TOPIK_EXAMS,
  TOPIK_VARIANTS,
  examSections,
  explanationKey,
  getTopikExam,
  getQuestionType,
  getTopikVariant,
  getVariantQuestions,
  hasAnswer,
  isFreeExam,
  isTopik2,
  levelCuts,
  questionLabel,
  questionTypeBreakdown,
} from "../data/topik/exams";
import ShareResult from "../components/ShareResult";
import TopikExplanation from "../components/TopikExplanation";
import { useExplanations } from "../hooks/useExplanations";
import { useExamContent } from "../hooks/useExamContent";
import PageLoader from "../components/PageLoader";
import { replayRange } from "../lib/topikAudio";
import { questionsOfType, topikTypeKeys } from "../lib/topikTypes";
import { formatDate } from "../lib/dates";
import { getDeviceId } from "../lib/deviceId";
import { isPremium } from "../lib/premium";
import UpgradeCard from "../components/UpgradeCard";
import {
  createTopikAttempt,
  deleteTopikAttempt,
  findActiveAttempt,
  getTopikAttempt,
  listTopikAttempts,
  saveTopikReview,
  saveTopikWriting,
  submitTopikAttempt,
  updateTopikAttempt,
} from "../lib/topikAttempts";

const OPTION_MARKS = { 1: "①", 2: "②", 3: "③", 4: "④" };
const OPTIONS = ["1", "2", "3", "4"];

function formatClock(seconds) {
  const safe = Math.max(0, Math.floor(seconds || 0));
  const hours = Math.floor(safe / 3600);
  const minutes = Math.floor((safe % 3600) / 60);
  const remainder = safe % 60;
  const pad = (value) => String(value).padStart(2, "0");
  return hours ? `${hours}:${pad(minutes)}:${pad(remainder)}` : `${pad(minutes)}:${pad(remainder)}`;
}

function useTopikAttempts() {
  const [attempts, setAttempts] = useState(() => listTopikAttempts());
  useEffect(() => {
    const refresh = () => setAttempts(listTopikAttempts());
    window.addEventListener("topik-attempts-changed", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("topik-attempts-changed", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, []);
  return attempts;
}

function variantTitle(t, variant) {
  const exam = getTopikExam(variant.examId);
  const title = t(`topik.variant.${variant.mode}`, { number: exam.number });
  return isTopik2(exam) ? `TOPIK II · ${title}` : title;
}

function variantSummary(t, variant) {
  const count = getVariantQuestions(variant).length;
  if (variant.mode === "mock") return t("topik.mockMeta", { count, minutes: variant.durationSeconds / 60 });
  return t("topik.sectionMeta", { count });
}

const SECTION_KO = { listening: "듣기", writing: "쓰기", reading: "읽기" };
const sectionName = (t, section) => `${SECTION_KO[section]} · ${t(`topik.${section}`)}`;

function sectionRange(questions, section) {
  const numbers = questions.filter((item) => item.section === section).map(questionLabel);
  return numbers.length ? `${Math.min(...numbers)}–${Math.max(...numbers)}` : "";
}

const levelMax = (level) => (level === "TOPIK II" ? 300 : 200);
const levelOf = (attempt) => getTopikExam(getTopikVariant(attempt.variantId)?.examId)?.level;

function levelLabel(t, result) {
  if (!result) return "";
  if (result.writing?.pending) return t("topik.writing.pendingShort");
  return result.level ? t("topik.levelBadge", { level: result.level }) : t("topik.noLevel");
}

const TOPIK_TABS = ["exams", "types", "words", "results"];

export function TopikHomePage() {
  const { t } = useTranslation();
  const [params, setParams] = useSearchParams();
  const tab = TOPIK_TABS.includes(params.get("tab")) ? params.get("tab") : "exams";
  const level = params.get("level") === "2" ? "TOPIK II" : "TOPIK I";
  const two = level === "TOPIK II";
  const attempts = useTopikAttempts();
  const submitted = attempts.filter((attempt) => attempt.status === "submitted");
  const levelSubmitted = submitted.filter((attempt) => levelOf(attempt) === level);
  const mockResults = levelSubmitted.filter((attempt) => getTopikVariant(attempt.variantId)?.mode === "mock");
  const bestMock = mockResults.reduce((best, attempt) => Math.max(best, attempt.result?.total || 0), 0);
  const latestMock = mockResults[0];
  const setLevel = (next) => {
    const nextParams = new URLSearchParams(params);
    if (next === "TOPIK II") nextParams.set("level", "2");
    else nextParams.delete("level");
    setParams(nextParams, { replace: true });
  };
  const setTab = (key) => {
    const nextParams = new URLSearchParams(params);
    if (key === "exams") nextParams.delete("tab");
    else nextParams.set("tab", key);
    setParams(nextParams, { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-5">
      <GlassCard className="relative overflow-hidden p-5 md:p-8">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-blue-300/30 blur-3xl dark:bg-blue-500/20" />
        <div className="relative">
          <div role="radiogroup" aria-label={t("topik.levelSwitch")} className="inline-flex rounded-2xl bg-slate-900/5 p-1 dark:bg-white/10">
            {EXAM_LEVELS.map((name) => (
              <button
                key={name}
                type="button"
                role="radio"
                aria-checked={level === name}
                onClick={() => setLevel(name)}
                className={`rounded-xl px-4 py-1.5 text-sm font-black transition ${level === name ? "bg-white text-brand-700 shadow-sm dark:bg-slate-900 dark:text-brand-300" : "text-slate-500 dark:text-slate-300"}`}
              >
                {name}
              </button>
            ))}
          </div>
          <p className="mt-4 text-xs font-black uppercase tracking-[0.25em] text-brand-600 dark:text-brand-300">{level} · 한국어능력시험</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-black tracking-tight md:text-4xl">{t(two ? "topik2.title" : "topik.title")}</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 dark:text-slate-300 md:text-base">{t(two ? "topik2.subtitle" : "topik.subtitle")}</p>
          <div className="mt-5 grid grid-cols-3 gap-2 md:max-w-xl">
            <StatTile label={t("topik.statAttempts")} value={levelSubmitted.length} />
            <StatTile label={t("topik.statBestMock")} value={mockResults.length ? `${bestMock}/${levelMax(level)}` : "—"} />
            <StatTile label={t("topik.statLatestLevel")} value={latestMock ? levelLabel(t, latestMock.result) : "—"} />
          </div>
          <LevelScale level={level} best={mockResults.length ? bestMock : null} />
        </div>
      </GlassCard>

      <div role="tablist" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1">
        {TOPIK_TABS.map((key) => (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={tab === key}
            onClick={() => setTab(key)}
            className={`shrink-0 rounded-2xl px-4 py-2.5 text-sm font-black transition ${tab === key ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-white/70 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}
          >
            {t(`topik.tab.${key}`)}
          </button>
        ))}
      </div>

      {tab === "exams" && <ExamsTab attempts={attempts} level={level} />}
      {tab === "types" && <TypesTab />}
      {tab === "words" && <WordsTab />}
      {tab === "results" && <ResultsTab submitted={levelSubmitted} level={level} />}
    </div>
  );
}

function LevelScale({ level, best }) {
  const { t } = useTranslation();
  const max = levelMax(level);
  const cuts = levelCuts({ level }).slice().reverse();
  const tones = ["bg-brand-200/70 dark:bg-brand-500/20", "bg-brand-300/70 dark:bg-brand-500/30", "bg-emerald-200/80 dark:bg-emerald-500/25", "bg-emerald-300/80 dark:bg-emerald-500/35"];
  const shades = cuts.length === 2 ? [tones[1], tones[3]] : tones;
  return (
    <div className="mt-5 md:max-w-xl">
      <div className="relative h-3 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        {cuts.map(([name, min], index) => {
          const end = cuts[index + 1]?.[1] ?? max;
          return <div key={name} className={`absolute inset-y-0 ${shades[index]}`} style={{ left: `${(min / max) * 100}%`, width: `${((end - min) / max) * 100}%` }} />;
        })}
        {best !== null && <div className="absolute inset-y-0 left-0 rounded-full bg-blue-500/80" style={{ width: `${Math.min(100, (best / max) * 100)}%` }} />}
      </div>
      <div className="relative mt-1.5 h-4 text-[11px] font-bold text-slate-500 dark:text-slate-400">
        <span className="absolute left-0">0</span>
        {cuts.map(([name, min]) => (
          <span key={name} className="absolute -translate-x-1/2 whitespace-nowrap" style={{ left: `${(min / max) * 100}%` }}>
            {cuts.length === 2 ? `${t("topik.levelBadge", { level: name })} · ${min}` : min}
          </span>
        ))}
        <span className="absolute right-0">{max}</span>
      </div>
      {cuts.length > 2 && <p className="mt-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">{t("topik2.levelHint")}</p>}
    </div>
  );
}

function ExamsTab({ attempts, level }) {
  const { t } = useTranslation();
  const { user } = useAuth();
  const premium = isPremium(user);
  const exams = TOPIK_EXAMS.filter((exam) => (exam.level || "TOPIK I") === level).sort((a, b) => b.number - a.number);
  const two = level === "TOPIK II";
  return (
    <section className="space-y-3">
      <p className="text-sm text-slate-600 dark:text-slate-300">{t(two ? "topik2.examsIntro" : "topik.examsIntro")}</p>
      {!premium && exams.some((exam) => !isFreeExam(exam)) && <p className="text-xs font-semibold text-blue-700 dark:text-blue-300">{t("topik.freeNote")}</p>}
      {exams.map((exam) => {
        const variants = TOPIK_VARIANTS.filter((variant) => variant.examId === exam.id);
        const mock = variants.find((variant) => variant.mode === "mock");
        const parts = variants.filter((variant) => variant !== mock);
        return (
        <GlassCard key={exam.id} className="p-3 md:p-5">
          <div className="md:hidden">
            <Link to={mock ? `/topik/${mock.id}` : `/topik/words/${exam.id}`} className="flex min-h-[3rem] items-center gap-3">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-slate-100 text-base font-black tabular-nums dark:bg-slate-800">{exam.number}</span>
              <div className="min-w-0 flex-1">
                <h2 className="flex items-center gap-1.5 truncate text-base font-bold">
                  {t(isTopik2(exam) ? "topik2.examTitle" : "topik.examTitle", { number: exam.number })}
                  {isFreeExam(exam) ? (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">{t("premium.free")}</span>
                  ) : (
                    <Icon name="lock" className="h-3.5 w-3.5 shrink-0 text-amber-500" label="Premium" />
                  )}
                </h2>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">{t(isTopik2(exam) ? "topik2.examMeta" : "topik.examMeta", { count: exam.questions.length })}</p>
              </div>
              {mock && <VariantStatus variant={mock} attempts={attempts} />}
            </Link>
            <details className="group mt-1">
              <summary className="flex min-h-[2.75rem] cursor-pointer list-none items-center justify-between rounded-xl px-1 text-sm font-semibold text-slate-600 dark:text-slate-300">
                {t("topik.moreModes")}
                <Icon name="chevronDown" className="h-4 w-4 transition group-open:rotate-180" />
              </summary>
              <div className="grid gap-2 pb-1">
                {parts.map((variant) => <VariantCard key={variant.id} variant={variant} attempts={attempts} />)}
                <Link to={`/topik/words/${exam.id}`} className="flex min-h-[2.75rem] items-center gap-2 rounded-2xl border border-slate-200 px-3 text-sm font-semibold dark:border-slate-800">
                  <Icon name="book" className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  {t("topikWords.link")}
                </Link>
              </div>
            </details>
          </div>
          <div className="hidden md:block">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-300">{exam.level}{exam.form ? ` · ${t("topik.form", { form: exam.form })}` : ""}</p>
              <h2 className="text-xl font-black">{t(isTopik2(exam) ? "topik2.examTitle" : "topik.examTitle", { number: exam.number })} <span className="text-sm font-bold text-slate-400" lang="ko">제{exam.number}회</span>{!isFreeExam(exam) && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 align-middle text-[11px] font-black text-amber-700 dark:bg-amber-400/15 dark:text-amber-300">Premium</span>}</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t(isTopik2(exam) ? "topik2.examMeta" : "topik.examMeta", { count: exam.questions.length })}</p>
            </div>
            <Link to={`/topik/words/${exam.id}`} className="rounded-xl bg-blue-100 px-3 py-1.5 text-xs font-black text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">{t("topikWords.link")}</Link>
          </div>
          <div className={`mt-3 grid gap-2 ${isTopik2(exam) ? "sm:grid-cols-2 lg:grid-cols-4" : "sm:grid-cols-3"}`}>
            {TOPIK_VARIANTS.filter((variant) => variant.examId === exam.id).map((variant) => (
              <VariantCard key={variant.id} variant={variant} attempts={attempts} />
            ))}
          </div>
          </div>
        </GlassCard>
        );
      })}
    </section>
  );
}

function TypesTab() {
  const { t } = useTranslation();
  const results = useSelector((state) => state.progress.topikPractice || {});
  const types = topikTypeKeys();
  const { user } = useAuth();
  const premium = isPremium(user);
  return (
    <section className="space-y-5">
      <p className="text-sm text-slate-600 dark:text-slate-300">{t("topik.types.intro")}</p>
      {["listening", "reading"].map((section) => (
        <div key={section}>
          <h2 className="text-lg font-black">{section === "listening" ? `🎧 듣기 · ${t("topik.listening")}` : `📖 읽기 · ${t("topik.reading")}`}</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {types.filter((type) => type.section === section).map((type) => {
              const items = questionsOfType(type.key, premium);
              const answered = items.filter((item) => results[item.qid] !== undefined);
              const right = answered.filter((item) => results[item.qid] === 1).length;
              const percent = answered.length ? Math.round((right / answered.length) * 100) : null;
              return (
                <Link key={type.key} to={`/topik/practice/${type.key}`} className="group rounded-3xl border border-slate-200 bg-white/80 p-4 transition hover:-translate-y-0.5 hover:border-brand-300 dark:border-white/10 dark:bg-white/5">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-lg font-black" lang="ko">{type.ko}</p>
                      <p className="text-sm font-bold text-slate-600 dark:text-slate-300">{t(`topik.type.${type.id}`)} · {type.ranges.map(([from, to]) => `${from}–${to}`).join(", ")}</p>
                    </div>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-black ${percent === null ? "bg-slate-100 text-slate-500 dark:bg-white/10" : percent >= 80 ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : percent >= 50 ? "bg-amber-400/20 text-amber-700 dark:text-amber-300" : "bg-rose-500/15 text-rose-700 dark:text-rose-300"}`}>
                      {percent === null ? t("topik.types.notStarted") : `${percent}%`}
                    </span>
                  </div>
                  <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">💡 {t(`topik.tip.${type.key}`)}</p>
                  <div className="mt-3 flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400">
                    <span>{t("topik.types.progress", { done: answered.length, total: items.length })}</span>
                    <span className="text-brand-600 transition group-hover:translate-x-1 dark:text-brand-300">{t("topik.types.start")} →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </section>
  );
}

function WordsTab() {
  const { t } = useTranslation();
  const cards = [
    { to: "/words/topik1", ko: "어휘", title: t("anki.deck.topik1"), text: t("topik.words.deckText"), action: t("anki.browse"), extra: { to: "/study?level=t1", label: t("units.open") } },
    { to: "/words/topik2", ko: "중급 어휘", title: t("anki.deck.topik2"), text: t("anki.deck.topik2Text"), action: t("anki.browse"), extra: { to: "/study?level=t2b", label: t("units.open") } },
    { to: "/grammar", ko: "문법", title: t("topik.words.grammarTitle"), text: t("topik.words.grammarText"), action: t("topik.words.open") },
    { to: "/study", ko: "단어장", title: t("anki.deck.lessons"), text: t("anki.deck.lessonsText"), action: t("topik.words.open") },
    { to: "/guides", ko: "가이드", title: t("guides.title"), text: t("topik.words.guidesText"), action: t("topik.words.open") },
  ];
  return (
    <section className="grid gap-3 md:grid-cols-2">
      {cards.map((card) => (
        <GlassCard key={card.to} className="flex flex-col p-5">
          <p className="text-2xl font-black text-brand-600 dark:text-brand-300" lang="ko">{card.ko}</p>
          <h2 className="mt-1 text-lg font-black">{card.title}</h2>
          <p className="mt-1 flex-1 text-sm text-slate-600 dark:text-slate-300">{card.text}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Link to={card.to} className="rounded-xl bg-slate-950 px-4 py-2 text-sm font-black text-white dark:bg-white dark:text-slate-950">{card.action}</Link>
            {card.extra && <Link to={card.extra.to} className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-black dark:border-white/10">{card.extra.label}</Link>}
          </div>
        </GlassCard>
      ))}
    </section>
  );
}

function ResultsTab({ submitted, level }) {
  const { t, i18n } = useTranslation();
  const about = level === "TOPIK II" ? "topik2" : "topik";
  return (
    <section className="grid gap-4 lg:grid-cols-5">
      <GlassCard className="p-5 lg:col-span-3">
        <h2 className="text-xl font-black">{t("topik.recentAttempts")}</h2>
        {submitted.length ? (
          <ul className="mt-4 divide-y divide-slate-200 dark:divide-white/10">
            {submitted.slice(0, 30).map((attempt) => {
              const variant = getTopikVariant(attempt.variantId);
              if (!variant) return null;
              return (
                <li key={attempt.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
                  <div className="min-w-0">
                    <p className="font-bold">{variantTitle(t, variant)}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{formatDate(attempt.submittedAt, i18n.language, { time: true })} · {formatClock(attempt.elapsedSeconds)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-black tabular-nums dark:bg-white/10">{attempt.result?.total ?? 0} / {attempt.result?.maxTotal ?? 0}</span>
                    {variant.mode === "mock" && <LevelPill result={attempt.result} />}
                    <Link to={`/topik/result/${attempt.id}`} className="rounded-xl bg-slate-950 px-3 py-1.5 text-sm font-bold text-white dark:bg-white dark:text-slate-950">{t("topik.viewResult")}</Link>
                  </div>
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{t("topik.noAttempts")}</p>
        )}
      </GlassCard>
      <GlassCard className="p-5 lg:col-span-2">
        <h2 className="text-xl font-black">{t("topik.aboutTitle")}</h2>
        <ul className="mt-4 space-y-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
          <li>📝 {t(`${about}.aboutFormat`)}</li>
          <li>⏱️ {t(`${about}.aboutTime`)}</li>
          <li>🏅 {t(`${about}.aboutLevels`)}</li>
          <li>💾 {t("topik.aboutStorage")}</li>
          <li>⌨️ {t("topik.aboutKeys")}</li>
        </ul>
      </GlassCard>
    </section>
  );
}

function variantState(attempts, variant) {
  const active = attempts.find((attempt) => attempt.variantId === variant.id && attempt.status === "in_progress");
  const best = attempts
    .filter((attempt) => attempt.variantId === variant.id && attempt.status === "submitted")
    .reduce((max, attempt) => Math.max(max, attempt.result?.total || 0), -1);
  return { active, best };
}

function VariantStatus({ variant, attempts }) {
  const { t } = useTranslation();
  const { active, best } = variantState(attempts, variant);
  return (
    <span className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-black ${active ? "bg-amber-400 text-slate-950" : best >= 0 ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-slate-900 text-white dark:bg-white dark:text-slate-900"}`}>
      {active ? t("topik.resume") : best >= 0 ? best : t("topik.start")}
    </span>
  );
}

function VariantCard({ variant, attempts }) {
  const { t } = useTranslation();
  const { active, best } = variantState(attempts, variant);
  const icon = { mock: "target", listening: "headphones", writing: "file", reading: "bookOpen" }[variant.mode] || "file";
  return (
    <Link
      to={`/topik/${variant.id}`}
      className={`flex items-center gap-3 rounded-2xl border p-3 transition hover:-translate-y-0.5 ${variant.mode === "mock" ? "border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900" : "border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900"}`}
    >
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"><Icon name={icon} /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-black">{t(`topik.variantShort.${variant.mode}`)}</span>
        <span className="block truncate text-[11px] font-semibold text-slate-500 dark:text-slate-400">{variantSummary(t, variant)}</span>
      </span>
      <span className={`shrink-0 rounded-lg px-2 py-1 text-[11px] font-black ${active ? "bg-amber-400 text-slate-950" : best >= 0 ? "bg-emerald-500/15 text-emerald-700 dark:text-emerald-300" : "bg-slate-950 text-white dark:bg-white dark:text-slate-950"}`}>
        {active ? t("topik.resume") : best >= 0 ? best : t("topik.start")}
      </span>
    </Link>
  );
}

export function TopikAttemptPage() {
  const { variantId } = useParams();
  return <TopikAttemptRoute key={variantId} variantId={variantId} />;
}

function TopikAttemptRoute({ variantId }) {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { user } = useAuth();
  const variant = getTopikVariant(variantId);
  const lockedExam = variant && !isFreeExam(getTopikExam(variant.examId)) && !isPremium(user) ? getTopikExam(variant.examId) : null;
  const [attempt, setAttempt] = useState(() => (variant ? findActiveAttempt(variant.id) : null));
  const examReady = useExamContent(lockedExam ? null : variant?.examId);

  if (!variant) return <Navigate to="/topik" replace />;
  if (lockedExam) {
    return (
      <GlassCard className="mx-auto max-w-xl p-6 text-center md:p-8">
        <p className="text-4xl">⭐</p>
        <h1 className="mt-2 text-2xl font-black">{t(isTopik2(lockedExam) ? "topik2.examTitle" : "topik.examTitle", { number: lockedExam.number })}</h1>
        <UpgradeCard feature="topikPapers" className="mt-5" />
        <Link to="/topik" className="mt-4 inline-block text-sm font-bold text-brand-600 dark:text-brand-300">← {t("topik.back")}</Link>
      </GlassCard>
    );
  }
  if (!examReady) return <PageLoader />;
  if (!attempt) {
    return <TopikIntro variant={variant} onStart={() => setAttempt(createTopikAttempt(variant.id))} />;
  }
  return (
    <TopikExam
      key={attempt.id}
      variant={variant}
      initialAttempt={attempt}
      onSubmitted={(submitted) => navigate(`/topik/result/${submitted.id}`, { replace: true })}
    />
  );
}

function TopikIntro({ variant, onStart }) {
  const { t } = useTranslation();
  const exam = getTopikExam(variant.examId);
  const hasAudio = !variant.section || variant.section === "listening";
  const hasWriting = isTopik2(exam) && (!variant.section || variant.section === "writing");
  const steps = hasAudio ? ["info", "sound", "rules"] : ["info", "rules"];
  const [step, setStep] = useState(0);
  const [soundOk, setSoundOk] = useState(false);
  const soundRef = useRef(null);
  const current = steps[step];
  const rules = (variant.mode === "mock"
    ? [isTopik2(exam) ? "topik2.rules.mockTimer" : "topik.rules.mockTimer", "topik.rules.autoSubmit", "topik.rules.examAudio", hasWriting && "topik.rules.writing", "topik.rules.saved", "topik.rules.noAi"]
    : ["topik.rules.untimed", hasAudio ? "topik.rules.audio" : "topik.rules.paper", hasWriting && "topik.rules.writing", "topik.rules.saved", "topik.rules.ai"]
  ).filter(Boolean);

  useEffect(() => () => soundRef.current?.pause(), []);

  useEffect(() => {
    const pages = getVariantQuestions(variant).slice(0, 3).flatMap((item) => {
      const content = exam.content?.[item.number];
      return [content?.shared?.page, content?.stem?.page, content?.options?.[0]?.box?.page];
    });
    preloadPaperPages(exam.pdf, [...new Set(pages.filter(Boolean))]);
  }, [exam, variant]);

  const playSample = () => {
    const audio = soundRef.current;
    if (!audio) return;
    audio.currentTime = 0;
    audio.play().catch(() => {});
    window.setTimeout(() => audio.pause(), 8000);
  };

  return (
    <div className="mx-auto max-w-3xl">
      <Link to="/topik" className="text-sm font-bold text-brand-600 dark:text-brand-300">← {t("topik.back")}</Link>
      <div className="mt-4 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl dark:border-white/10 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{exam.level} · 제{exam.number}회 한국어능력시험</p>
            <p className="mt-0.5 text-lg font-black">{variantTitle(t, variant)}</p>
          </div>
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{step + 1} / {steps.length}</p>
        </div>
        <ol className="flex border-b border-slate-200 text-xs font-bold dark:border-white/10">
          {steps.map((name, index) => (
            <li key={name} className={`flex-1 px-3 py-2.5 text-center ${index === step ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white" : index < step ? "text-emerald-600 dark:text-emerald-300" : "text-slate-400"}`}>
              {index < step ? "✓ " : ""}{t(`topik.introStep.${name}`)}
            </li>
          ))}
        </ol>
        <div className="p-6 md:p-8">
          {current === "info" && (
            <div>
              <h1 className="text-2xl font-black">시험 정보 <span className="text-base font-bold text-slate-500">· {t("topik.introStep.info")}</span></h1>
              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                <InfoRow label={t("topik.examLabel")} value={`${exam.level} · 제${exam.number}회${exam.form ? ` · ${t("topik.form", { form: exam.form })}` : ""}`} />
                <InfoRow label={t("topik.questionsLabel")} value={variantSummary(t, variant)} />
                <InfoRow label={t("topik.sectionsLabel")} value={variant.section ? t(`topik.${variant.section}`) : examSections(exam).map((section) => t(`topik.${section}`)).join(" + ")} />
              </dl>
              <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{t(`${isTopik2(exam) ? "topik2" : "topik"}.variantDescription.${variant.mode}`)}</p>
            </div>
          )}
          {current === "sound" && (
            <div className="text-center">
              <h1 className="text-2xl font-black">소리 확인 <span className="text-base font-bold text-slate-500">· {t("topik.introStep.sound")}</span></h1>
              <p className="mt-3 text-slate-600 dark:text-slate-300">{t("topik.soundCheckText")}</p>
              <audio ref={soundRef} src={exam.audio} preload="none" />
              <button type="button" onClick={playSample} className="mx-auto mt-6 grid h-24 w-24 place-items-center rounded-full bg-brand-500 text-4xl text-white shadow-xl transition hover:scale-105">🔊</button>
              <label className="mx-auto mt-6 flex max-w-sm items-center justify-center gap-3 rounded-2xl bg-slate-100 p-4 text-left text-sm font-bold dark:bg-white/5">
                <input type="checkbox" checked={soundOk} onChange={(event) => setSoundOk(event.target.checked)} className="h-5 w-5 accent-brand-600" />
                {t("topik.soundCheckConfirm")}
              </label>
            </div>
          )}
          {current === "rules" && (
            <div>
              <h1 className="text-2xl font-black">유의 사항 <span className="text-base font-bold text-slate-500">· {t("topik.introStep.rules")}</span></h1>
              <ul className="mt-5 space-y-3">
                {rules.map((rule, index) => (
                  <li key={rule} className="flex gap-3 rounded-2xl bg-slate-100 p-4 text-sm leading-6 dark:bg-white/5">
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-slate-900 dark:bg-white text-xs font-black text-white dark:text-slate-900">{index + 1}</span>
                    <span>{t(rule)}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="mt-8 flex items-center justify-between gap-3">
            <button type="button" onClick={() => setStep((value) => value - 1)} disabled={step === 0} className="rounded-2xl border border-slate-300 px-5 py-3 font-bold disabled:opacity-0 dark:border-white/20">← {t("topik.previous")}</button>
            {step < steps.length - 1 ? (
              <button type="button" onClick={() => { soundRef.current?.pause(); setStep((value) => value + 1); }} disabled={current === "sound" && !soundOk} className="rounded-2xl bg-slate-900 dark:bg-white px-6 py-3 font-black text-white dark:text-slate-900 disabled:opacity-40">
                {t("topik.next")} →
              </button>
            ) : (
              <button type="button" onClick={onStart} className="rounded-2xl bg-brand-500 px-6 py-3 text-lg font-black text-white transition hover:bg-brand-600">
                시험 시작 · {t("topik.start")}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoRow({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 p-4 dark:border-white/10">
      <dt className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{label}</dt>
      <dd className="mt-1 font-black">{value}</dd>
    </div>
  );
}

const EXAM_THEME_KEY = "k-talim:exam-theme";
const TRANSLATE_KEY = "k-talim:topik-translate";
const SETTING_NAMES = { [EXAM_THEME_KEY]: "examTheme", [TRANSLATE_KEY]: "topikTranslate" };

function readSetting(key, fallback) {
  const saved = store.getState().progress.settings?.[SETTING_NAMES[key]];
  if (saved) return saved;
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function writeSetting(key, value) {
  store.dispatch(setPreference({ key: SETTING_NAMES[key], value }));
  try {
    localStorage.removeItem(key);
  } catch {
  }
}

function ExamPortal({ dark, children }) {
  return createPortal(<div className={dark ? "dark" : ""}>{children}</div>, document.body);
}

function audioStatus(timeline, time) {
  if (!timeline) return null;
  const entries = Object.entries(timeline).map(([number, range]) => ({ number: Number(number), ...range }));
  if (!entries.length) return null;
  if (time < entries[0].start) return { phase: "intro", number: entries[0].number, remaining: entries[0].start - time };
  const current = entries.find((entry) => time >= entry.start && time < entry.end);
  if (!current) return { phase: "done" };
  return time < current.speechEnd
    ? { phase: "listen", number: current.number, remaining: current.speechEnd - time }
    : { phase: "answer", number: current.number, remaining: current.end - time };
}

const PHASES = [
  ["intro", "대기"],
  ["listen", "듣기"],
  ["answer", "풀이"],
];

function ListeningPanel({ isMock, status, question, blocked, onResume, clip, onPlay, onStop, onGoNext, nextSection, canReplay }) {
  const { t } = useTranslation();
  if (isMock) {
    if (status?.phase === "done") {
      return (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-800 dark:border-emerald-400/20 dark:bg-emerald-500/10 dark:text-emerald-200">
          <span className="flex items-center gap-1.5"><Icon name="check" className="h-4 w-4" />{t("topik.listeningDone")}</span>
          {question.section === "listening" && nextSection && (
            <button type="button" onClick={onGoNext} className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-black text-white">{t(nextSection === "writing" ? "topik.goWriting" : "topik.goReading")} →</button>
          )}
        </div>
      );
    }
    const playingOther = status && status.number !== question.number && status.phase !== "intro";
    return (
      <div className="flex flex-wrap items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
        <span className="text-sm font-black text-slate-900 dark:text-white">
          <Icon name="headphones" className="mr-1.5 inline h-4 w-4 align-[-3px]" />{status ? t("topik.audioQuestion", { number: status.number }) : t("topik.audioWaiting")}
        </span>
        <div className="flex items-center gap-1.5" aria-label={t("topik.audioPhase")}>
          {PHASES.map(([phase, label]) => {
            const active = status?.phase === phase;
            return (
              <span
                key={phase}
                className={`rounded-lg border px-2.5 py-1 text-xs font-black tabular-nums transition ${
                  active ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900" : "border-slate-200 text-slate-400 dark:border-white/10"
                }`}
              >
                {label}
                {active && status.remaining > 0 ? ` ${formatClock(Math.ceil(status.remaining))}` : ""}
              </span>
            );
          })}
        </div>
        {playingOther && <span className="text-xs font-semibold text-amber-600 dark:text-amber-300">{t("topik.audioElsewhere", { number: status.number })}</span>}
        {blocked && (
          <button type="button" onClick={onResume} className="ml-auto rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-black text-white"><Icon name="play" filled className="mr-1 inline h-3.5 w-3.5 align-[-2px]" />{t("topik.audioResume")}</button>
        )}
      </div>
    );
  }
  if (!canReplay) return null;
  const playing = clip?.number === question.number;
  return (
    <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-white/10 dark:bg-slate-900">
      <button
        type="button"
        onClick={playing ? onStop : onPlay}
        className="shrink-0 rounded-lg bg-slate-900 dark:bg-white px-4 py-2 text-sm font-black text-white dark:text-slate-900 transition hover:bg-slate-700 dark:hover:bg-slate-200"
      >
        <Icon name={playing ? "pause" : "play"} filled className="mr-1.5 inline h-3.5 w-3.5 align-[-2px]" />{playing ? t("topik.stopAudio") : t("topik.playQuestion", { number: question.number })}
      </button>
      <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
        <div className="h-full rounded-full bg-slate-900 dark:bg-white transition-all" style={{ width: `${playing ? Math.min(100, clip.progress * 100) : 0}%` }} />
      </div>
      <span className="hidden text-xs font-semibold text-slate-500 sm:inline">{t("topik.replayHint")}</span>
    </div>
  );
}

function AllQuestions({ questions, answers, flagged, cursor, onJump, onClose, onSubmit }) {
  const { t } = useTranslation();
  const unanswered = questions.filter((item) => !hasAnswer(answers[item.number])).length;
  const flaggedCount = questions.filter((item) => flagged[item.number]).length;
  const sections = ["listening", "writing", "reading"].filter((section) => questions.some((item) => item.section === section));
  useEffect(() => {
    const onKey = (event) => event.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/50 sm:items-center sm:p-4" onClick={onClose}>
      <div role="dialog" aria-modal="true" aria-labelledby="topik-all-title" className="flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl bg-white text-slate-900 shadow-2xl dark:bg-slate-900 dark:text-white sm:rounded-3xl" onClick={(event) => event.stopPropagation()}>
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-white/10">
          <h2 id="topik-all-title" className="text-xl font-black text-slate-900 dark:text-white">전체 문제 <span className="text-sm font-bold text-slate-500">· {t("topik.allQuestions")}</span></h2>
          <button type="button" onClick={onClose} aria-label={t("topik.closeSheet")} className="rounded-lg px-2 py-1 text-xl text-slate-400 hover:text-slate-700 dark:hover:text-white">✕</button>
        </div>
        <div className="min-h-0 flex-1 space-y-5 overflow-y-auto px-5 py-4">
          <div className="flex flex-wrap gap-2 text-xs font-black">
            <span className="rounded-lg bg-slate-900 dark:bg-white px-3 py-1.5 text-white dark:text-slate-900">{t("topik.totalQuestions", { count: questions.length })}</span>
            <span className={`rounded-lg px-3 py-1.5 ${unanswered ? "bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-200" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-200"}`}>
              {t("topik.unansweredCount", { count: unanswered })}
            </span>
            {flaggedCount > 0 && <span className="rounded-lg bg-amber-100 px-3 py-1.5 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200">⚑ {t("topik.flaggedCount", { count: flaggedCount })}</span>}
          </div>
          {sections.map((section) => (
            <div key={section}>
              <p className="mb-2 text-xs font-black text-slate-500 dark:text-slate-400">{sectionName(t, section)}</p>
              <div className="grid grid-cols-5 overflow-hidden rounded-xl border border-slate-200 dark:border-white/10 sm:grid-cols-10">
                {questions.map((item, index) => {
                  if (item.section !== section) return null;
                  const chosen = hasAnswer(answers[item.number]) ? answers[item.number] : null;
                  const current = index === cursor;
                  return (
                    <button
                      key={item.number}
                      type="button"
                      onClick={() => onJump(index)}
                      aria-label={t("topik.questionNumber", { number: questionLabel(item) })}
                      aria-current={current ? "step" : undefined}
                      className={`relative border-b border-r border-slate-200 text-center transition hover:bg-slate-100 dark:border-white/10 dark:hover:bg-white/10 ${
                        chosen ? "" : "bg-rose-50 dark:bg-rose-500/10"
                      } ${current ? "outline outline-2 -outline-offset-2 outline-slate-900 dark:outline-white" : ""}`}
                    >
                      <span className="block bg-slate-50 py-1 text-xs font-black tabular-nums text-slate-600 dark:bg-white/5 dark:text-slate-300">{String(questionLabel(item)).padStart(2, "0")}</span>
                      <span className={`block py-1.5 text-base ${chosen ? "font-black text-slate-900 dark:text-white dark:text-white" : "text-rose-400"}`}>{chosen ? OPTION_MARKS[chosen] || "✎" : "–"}</span>
                      {flagged[item.number] && <span className="absolute right-1 top-1 text-[10px] text-amber-500">⚑</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
        <div className="flex gap-3 border-t border-slate-200 px-5 py-4 dark:border-white/10">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-slate-300 px-4 py-3 text-sm font-bold dark:border-white/15">{t("topik.closeSheet")}</button>
          <button type="button" onClick={onSubmit} className="flex-1 rounded-xl bg-slate-900 dark:bg-white px-4 py-3 text-sm font-black text-white dark:text-slate-900">답안 제출로 이동 · {t("topik.goSubmit")}</button>
        </div>
      </div>
    </div>
  );
}

function ExamSidebar({ questions, answers, flagged, cursor, onJump }) {
  const { t } = useTranslation();
  const sections = ["listening", "writing", "reading"].filter((section) => questions.some((item) => item.section === section));
  return (
    <aside className="hidden w-72 shrink-0 overflow-y-auto border-l border-slate-200 p-5 dark:border-slate-800 lg:block">
      {sections.map((section) => (
        <div key={section} className="mb-5">
          <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">{sectionName(t, section)}</p>
          <div className="grid grid-cols-6 gap-1.5">
            {questions.map((item, index) => {
              if (item.section !== section) return null;
              const chosen = hasAnswer(answers[item.number]);
              const current = index === cursor;
              const tone = current
                ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900"
                : chosen
                  ? "bg-slate-200 text-slate-900 dark:bg-slate-700 dark:text-white"
                  : "text-slate-500 ring-1 ring-inset ring-slate-200 hover:bg-slate-100 dark:text-slate-400 dark:ring-slate-800 dark:hover:bg-slate-900";
              return (
                <button
                  key={item.number}
                  type="button"
                  onClick={() => onJump(index)}
                  aria-label={t("topik.questionNumber", { number: questionLabel(item) })}
                  aria-current={current ? "step" : undefined}
                  className={`relative h-8 rounded-md text-xs font-semibold tabular-nums transition ${tone} ${flagged[item.number] ? "ring-2 ring-inset ring-amber-500" : ""}`}
                >
                  {questionLabel(item)}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
}

function TopikExam({ variant, initialAttempt, onSubmitted }) {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { setContext } = useTopikExamContext();
  const exam = getTopikExam(variant.examId);
  const questions = useMemo(() => getVariantQuestions(variant), [variant]);
  const isMock = variant.mode === "mock";
  const [attempt, setAttempt] = useState(initialAttempt);
  const [cursor, setCursor] = useState(Math.min(initialAttempt.cursor || 0, questions.length - 1));
  const [now, setNow] = useState(Date.now());
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [listOpen, setListOpen] = useState(false);
  const [paperOpen, setPaperOpen] = useState(false);
  const [saveError, setSaveError] = useState(false);
  const [warning, setWarning] = useState(null);
  const [timeUp, setTimeUp] = useState(false);
  const [dark, setDark] = useState(() => readSetting(EXAM_THEME_KEY, store.getState().progress.theme || "dark") === "dark");
  const [translate, setTranslate] = useState(() => readSetting(TRANSLATE_KEY, "on") === "on");
  const submittedRef = useRef(false);
  const timeSpentRef = useRef({ ...(initialAttempt.timeSpent || {}) });
  const warnedRef = useRef(new Set());
  const scrollRef = useRef(null);

  const question = questions[cursor];
  const answers = useMemo(() => attempt.answers || {}, [attempt.answers]);
  const flagged = useMemo(() => attempt.flagged || {}, [attempt.flagged]);
  const answeredCount = questions.filter((item) => hasAnswer(answers[item.number])).length;
  const flaggedCount = questions.filter((item) => flagged[item.number]).length;
  const elapsed = Math.floor((now - attempt.startedAt) / 1000);
  const remaining = variant.durationSeconds ? variant.durationSeconds - elapsed : null;
  const hasListening = questions.some((item) => item.section === "listening");

  const persist = useCallback((patch) => {
    const next = updateTopikAttempt(attempt.id, patch);
    if (next) {
      setAttempt(next);
      setSaveError(false);
    } else {
      setAttempt((previous) => ({ ...previous, ...patch }));
      setSaveError(true);
    }
  }, [attempt.id]);

  const finish = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    updateTopikAttempt(attempt.id, { timeSpent: timeSpentRef.current });
    const submitted = submitTopikAttempt(attempt.id);
    if (submitted) {
      dispatch(recordTopik({
        score: submitted.result?.total,
        variantId: submitted.variantId,
        answered: questions.filter((item) => hasAnswer(submitted.answers?.[item.number])).length,
        total: questions.length,
      }));
      onSubmitted(submitted);
    } else {
      submittedRef.current = false;
    }
  }, [attempt.id, onSubmitted, dispatch, questions]);

  const questionRef = useRef(question);
  questionRef.current = question;

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNow(Date.now());
      if (document.visibilityState === "visible" && questionRef.current) {
        const number = questionRef.current.number;
        timeSpentRef.current[number] = (timeSpentRef.current[number] || 0) + 1;
      }
    }, 1000);
    const spent = timeSpentRef.current;
    const save = window.setInterval(() => updateTopikAttempt(attempt.id, { timeSpent: spent }), 10000);
    return () => {
      window.clearInterval(timer);
      window.clearInterval(save);
      updateTopikAttempt(attempt.id, { timeSpent: spent });
    };
  }, [attempt.id]);

  useEffect(() => {
    if (remaining === null) return;
    if (remaining <= 0) {
      setTimeUp(true);
      return;
    }
    for (const minutes of [10, 5, 1]) {
      if (remaining <= minutes * 60 && remaining > minutes * 60 - 5 && !warnedRef.current.has(minutes)) {
        warnedRef.current.add(minutes);
        setWarning(minutes);
      }
    }
  }, [remaining]);

  useEffect(() => {
    if (!warning) return undefined;
    const timer = window.setTimeout(() => setWarning(null), 6000);
    return () => window.clearTimeout(timer);
  }, [warning]);

  useEffect(() => {
    if (!timeUp) return undefined;
    const timer = window.setTimeout(finish, 2500);
    return () => window.clearTimeout(timer);
  }, [timeUp, finish]);

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const guard = (event) => {
      if (!isMock || submittedRef.current) return;
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", guard);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("beforeunload", guard);
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    };
  }, [isMock]);

  useEffect(() => {
    const pages = questions.slice(cursor, cursor + 3).flatMap((item) => {
      const content = exam.content?.[item.number];
      return [content?.shared?.page, content?.stem?.page, content?.options?.[0]?.box?.page];
    });
    preloadPaperPages(exam.pdf, [...new Set(pages.filter(Boolean))]);
  }, [cursor, exam, questions]);

  useEffect(() => {
    updateTopikAttempt(attempt.id, { cursor });
    scrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }, [attempt.id, cursor]);

  useEffect(() => {
    if (isMock || !question) {
      setContext(null);
    } else {
      setContext({ examId: exam.id, variantId: variant.id, questionNumber: question.number, selectedOption: answers[question.number] || null, answers });
    }
  }, [answers, exam.id, isMock, question, setContext, variant.id]);

  useEffect(() => () => setContext(null), [setContext]);

  const selectAnswer = useCallback((option) => {
    if (!question || timeUp || question.section === "writing") return;
    const nextAnswers = { ...answers };
    if (nextAnswers[question.number] === option) delete nextAnswers[question.number];
    else nextAnswers[question.number] = option;
    persist({ answers: nextAnswers });
  }, [answers, persist, question, timeUp]);

  const answersRef = useRef(answers);
  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);
  const writeAnswer = useCallback((number, value) => {
    if (submittedRef.current) return;
    const nextAnswers = { ...answersRef.current };
    if (hasAnswer(value)) nextAnswers[number] = value;
    else delete nextAnswers[number];
    answersRef.current = nextAnswers;
    persist({ answers: nextAnswers });
  }, [persist]);

  const toggleFlag = useCallback(() => {
    if (!question) return;
    const nextFlagged = { ...flagged };
    if (nextFlagged[question.number]) delete nextFlagged[question.number];
    else nextFlagged[question.number] = true;
    persist({ flagged: nextFlagged });
  }, [flagged, persist, question]);

  const go = useCallback((index) => {
    setCursor(Math.max(0, Math.min(questions.length - 1, index)));
    setListOpen(false);
  }, [questions.length]);

  const audioRef = useRef(null);
  const clipEndRef = useRef(null);
  const [audioTime, setAudioTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [blocked, setBlocked] = useState(false);
  const [volume, setVolume] = useState(1);
  const [clip, setClip] = useState(null);

  const expectedTime = useCallback(() => (Date.now() - attempt.startedAt) / 1000, [attempt.startedAt]);

  const syncAndPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.duration && expectedTime() >= audio.duration) return;
    audio.currentTime = Math.max(0, expectedTime());
    audio.play().then(() => setBlocked(false)).catch(() => setBlocked(true));
  }, [expectedTime]);

  useEffect(() => {
    const audio = audioRef.current;
    return () => audio?.pause();
  }, []);

  const recordingOver = audioDuration > 0 && (now - attempt.startedAt) / 1000 >= audioDuration;
  const status = useMemo(() => {
    if (!isMock || !hasListening) return null;
    return recordingOver ? { phase: "done" } : audioStatus(exam.audioTimeline, audioTime);
  }, [audioTime, exam.audioTimeline, hasListening, isMock, recordingOver]);

  const followedRef = useRef(null);
  useEffect(() => {
    if (!isMock || !status) return;
    if (status.phase === "listen" || status.phase === "answer") {
      if (followedRef.current === status.number) return;
      followedRef.current = status.number;
      const index = questions.findIndex((item) => item.number === status.number);
      if (index >= 0 && questionRef.current?.section === "listening") setCursor(index);
    } else if (status.phase === "done" && followedRef.current !== "done") {
      followedRef.current = "done";
      const next = questions.findIndex((item) => item.section !== "listening");
      if (next >= 0 && questionRef.current?.section === "listening") setCursor(next);
    }
  }, [isMock, questions, status]);

  const playQuestion = useCallback((number) => {
    const audio = audioRef.current;
    const range = replayRange(exam, number);
    if (!audio || !range) return;
    clipEndRef.current = range.end;
    setClip({ number, start: range.start, end: range.end, progress: 0 });
    audio.currentTime = range.start;
    audio.play().catch(() => setClip(null));
  }, [exam]);

  const stopClip = useCallback(() => {
    clipEndRef.current = null;
    setClip(null);
    audioRef.current?.pause();
  }, []);

  useEffect(() => {
    if (!isMock) stopClip();
  }, [cursor, isMock, stopClip]);

  useEffect(() => {
    const onKey = (event) => {
      if (confirmOpen || paperOpen || listOpen || timeUp || event.metaKey || event.ctrlKey || event.altKey) return;
      if (event.target.closest?.("input, textarea, select, [contenteditable='true'], [role='dialog']")) return;
      if (OPTIONS.includes(event.key)) {
        event.preventDefault();
        selectAnswer(event.key);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        go(cursor + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(cursor - 1);
      } else if (event.key.toLowerCase() === "f") {
        toggleFlag();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [confirmOpen, cursor, go, listOpen, paperOpen, selectAnswer, timeUp, toggleFlag]);

  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  };

  const toggleDark = () => {
    setDark((value) => {
      writeSetting(EXAM_THEME_KEY, value ? "light" : "dark");
      return !value;
    });
  };

  const toggleTranslate = () => {
    setTranslate((value) => {
      writeSetting(TRANSLATE_KEY, value ? "off" : "on");
      return !value;
    });
  };

  if (!question) return <GlassCard role="alert">{t("topik.noQuestions")}</GlassCard>;

  const timerTone = remaining !== null && remaining < 300
    ? "text-rose-600 dark:text-rose-400"
    : "text-slate-900 dark:text-white";
  const sectionLabel = sectionName(t, question.section);
  const sectionStart = (section) => questions.findIndex((item) => item.section === section);
  const paperSections = examSections(exam).filter((section) => questions.some((item) => item.section === section));
  const afterListening = paperSections.find((section) => section !== "listening") || null;
  const isLast = cursor === questions.length - 1;
  const showListening = hasListening && (isMock || question.section === "listening");

  return (
    <ExamPortal dark={dark}>
      <div className="fixed inset-0 z-[55] flex flex-col bg-white text-slate-900 dark:bg-slate-950 dark:text-white" role="application" aria-label={variantTitle(t, variant)}>
        <audio
          ref={audioRef}
          src={exam.audio}
          preload={isMock ? "auto" : "metadata"}
          className="hidden"
          onLoadedMetadata={(event) => {
            setAudioDuration(event.currentTarget.duration);
            if (isMock) syncAndPlay();
          }}
          onTimeUpdate={(event) => {
            const time = event.currentTarget.currentTime;
            setAudioTime(time);
            if (clipEndRef.current !== null) {
              setClip((current) => current && { ...current, progress: (time - current.start) / (current.end - current.start) });
              if (time >= clipEndRef.current) stopClip();
            }
          }}
          onPause={(event) => {
            if (isMock && !event.currentTarget.ended && expectedTime() < (event.currentTarget.duration || Infinity)) setBlocked(true);
          }}
        >
          {t("topik.audioUnsupported")}
        </audio>

        <header className="shrink-0 border-b border-slate-200 dark:border-slate-800">
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2 md:gap-3 md:px-5">
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold md:text-base">TOPIK {isTopik2(exam) ? "II" : "I"} · 제{exam.number}회</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{sectionLabel}</p>
            </div>
            <div role="timer" aria-live="off" className={`flex items-center gap-1.5 px-1 font-bold tabular-nums ${timerTone}`}>
              <Icon name="clock" className="h-4 w-4 opacity-60" />
              <span className="text-lg md:text-xl">{formatClock(remaining === null ? elapsed : remaining)}</span>
            </div>
            <button type="button" onClick={toggleDark} title={dark ? t("topik.themeLight") : t("topik.themeDark")} aria-label={dark ? t("topik.themeLight") : t("topik.themeDark")} className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800">
              <Icon name={dark ? "sun" : "moon"} />
            </button>
            <button type="button" onClick={toggleFullscreen} title={t("topik.fullscreen")} aria-label={t("topik.fullscreen")} className="hidden h-10 w-10 shrink-0 place-items-center rounded-xl text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 sm:grid">
              <Icon name="maximize" />
            </button>
            <button type="button" onClick={() => setConfirmOpen(true)} className="hidden h-10 shrink-0 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 lg:block">
              답안 제출
            </button>
          </div>
          <div className="mx-auto flex max-w-7xl items-center gap-1 px-3 text-sm md:px-5">
            {isMock && paperSections.map((section) => (
              <button key={section} type="button" onClick={() => go(sectionStart(section))} className={`-mb-px shrink-0 border-b-2 px-2.5 py-2 transition ${question.section === section ? "border-slate-900 font-bold text-slate-900 dark:border-white dark:text-white" : "border-transparent text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}>
                {SECTION_KO[section]} <span className="hidden tabular-nums min-[400px]:inline">{sectionRange(questions, section)}</span>
              </button>
            ))}
            {!isMock && (
              <button type="button" onClick={toggleTranslate} aria-pressed={translate} className={`my-1 flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-bold transition ${translate ? "bg-slate-100 text-slate-900 dark:bg-slate-800 dark:text-white" : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"}`}>
                <Icon name="globe" className="h-4 w-4" />
                {t("topik.translate")}
              </button>
            )}
            <span className="ml-auto py-2 text-xs tabular-nums text-slate-500 dark:text-slate-400">{t("topik.answeredCount", { answered: answeredCount, total: questions.length })}</span>
          </div>
          <div className="h-0.5 bg-slate-100 dark:bg-slate-900" aria-hidden="true">
            <div className="h-full bg-slate-900 transition-all dark:bg-white" style={{ width: `${(answeredCount / questions.length) * 100}%` }} />
          </div>
        </header>

        {warning && (
          <div role="alert" className="absolute left-1/2 top-28 z-10 -translate-x-1/2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-center font-bold text-slate-900 shadow-xl dark:border-slate-700 dark:bg-slate-900 dark:text-white">
            시험 종료 {warning}분 전입니다 · {t("topik.timeWarning", { minutes: warning })}
          </div>
        )}

        <div className="flex min-h-0 flex-1">
        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
          <main className="mx-auto max-w-4xl space-y-3 p-3 pb-6 md:p-6">
            {saveError && <p role="alert" className="rounded-xl bg-rose-100 p-3 text-sm font-semibold text-rose-800 dark:bg-rose-500/15 dark:text-rose-200">{t("topik.saveError")}</p>}
            {showListening && (
              <ListeningPanel
                isMock={isMock}
                status={status}
                question={question}
                blocked={blocked}
                onResume={syncAndPlay}
                clip={clip}
                onPlay={() => playQuestion(question.number)}
                onStop={stopClip}
                onGoNext={() => afterListening && go(sectionStart(afterListening))}
                nextSection={afterListening}
                canReplay={Boolean(replayRange(exam, question.number))}
              />
            )}
            <TopikQuestion
              exam={exam}
              question={question}
              selected={answers[question.number]}
              onSelect={question.section === "writing" ? (value) => writeAnswer(question.number, value) : selectAnswer}
              showShared={showSharedFor(exam, question)}
              translate={translate && !isMock}
            />
            <button type="button" onClick={() => setPaperOpen(true)} className="min-h-[2.75rem] text-sm font-semibold text-slate-500 underline decoration-dotted underline-offset-4 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white">
              {t("topik.viewOriginalPage", { number: question.page })}
            </button>
          </main>
        </div>
        <ExamSidebar questions={questions} answers={answers} flagged={flagged} cursor={cursor} onJump={go} />
        </div>

        <footer className="shrink-0 border-t border-slate-200 px-3 pb-[calc(env(safe-area-inset-bottom)+0.6rem)] pt-2.5 dark:border-slate-800">
          <div className="mx-auto flex max-w-7xl items-center gap-2">
            <button type="button" onClick={() => go(cursor - 1)} disabled={cursor === 0} aria-label={t("topik.prevQuestion")} className="flex min-h-[2.75rem] items-center gap-1 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-900 transition disabled:opacity-30 dark:border-slate-700 dark:text-white md:px-5">
              <Icon name="chevronRight" className="h-4 w-4 rotate-180" /> <span className="hidden sm:inline">이전</span>
            </button>
            {isMock && hasListening && status?.phase !== "done" && (
              <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-xl px-4 py-2 md:flex">
                <span className="shrink-0 text-xs font-bold tabular-nums text-slate-600 dark:text-slate-300">{formatClock(audioTime)} / {formatClock(audioDuration)}</span>
                <div className="h-1.5 min-w-0 flex-1 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className="h-full rounded-full bg-slate-900 dark:bg-white" style={{ width: `${audioDuration ? Math.min(100, (audioTime / audioDuration) * 100) : 0}%` }} />
                </div>
                <label className="flex shrink-0 items-center gap-1.5 text-xs text-slate-500">
                  <Icon name="volume" className="h-4 w-4" />
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={volume}
                    aria-label={t("topik.volume")}
                    onChange={(event) => {
                      const value = Number(event.target.value);
                      setVolume(value);
                      if (audioRef.current) audioRef.current.volume = value;
                    }}
                    className="w-20 accent-slate-900"
                  />
                </label>
              </div>
            )}
            <div className="flex flex-1 items-center justify-center gap-2 md:flex-none">
              <button type="button" onClick={() => setListOpen(true)} className="flex min-h-[2.75rem] items-center gap-1.5 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:text-white dark:hover:bg-slate-800 lg:hidden">
                <Icon name="grid" className="h-4 w-4" /> <span className="hidden sm:inline">전체 문제</span>
                <span className="tabular-nums text-slate-500 dark:text-slate-400">{questionLabel(question)}번</span>
              </button>
              <button type="button" onClick={toggleFlag} aria-pressed={!!flagged[question.number]} title={t("topik.flag")} aria-label={t("topik.flag")} className={`flex min-h-[2.75rem] items-center gap-1.5 rounded-xl border px-3 text-sm font-bold transition ${flagged[question.number] ? "border-amber-500 text-amber-600 dark:text-amber-400" : "border-slate-300 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"}`}>
                <Icon name="flag" className="h-4 w-4" /><span className="hidden lg:inline">{flagged[question.number] ? t("topik.flagged") : t("topik.flag")}</span>
              </button>
              {!isMock && (
                <button type="button" onClick={() => window.dispatchEvent(new CustomEvent("k-talim:open-ai-chat"))} aria-label={t("topik.askAi")} title={t("topik.askAi")} className="flex min-h-[2.75rem] items-center gap-1.5 rounded-xl border border-slate-300 px-3 text-sm font-bold text-slate-600 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800">
                  <Icon name="sparkle" className="h-4 w-4" /><span className="hidden lg:inline">{t("topik.askAi")}</span>
                </button>
              )}
            </div>
            <span className="hidden flex-1 text-center text-xs text-slate-400 lg:block">{t("topik.keysHint")}</span>
            {isLast ? (
              <button type="button" onClick={() => setConfirmOpen(true)} className="min-h-[2.75rem] rounded-xl bg-slate-900 px-4 text-sm font-bold text-white dark:bg-white dark:text-slate-900 md:px-5">
                답안 제출
              </button>
            ) : (
              <button type="button" onClick={() => go(cursor + 1)} aria-label={t("topik.nextQuestion")} className="flex min-h-[2.75rem] items-center gap-1 rounded-xl bg-slate-900 px-4 text-sm font-bold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200 md:px-5">
                <span className="hidden sm:inline">다음</span> <Icon name="chevronRight" className="h-4 w-4" />
              </button>
            )}
          </div>
        </footer>

        {paperOpen && (
          <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/70 p-3" onClick={() => setPaperOpen(false)}>
            <div role="dialog" aria-modal="true" className="flex max-h-full w-full max-w-4xl flex-col gap-2" onClick={(event) => event.stopPropagation()}>
              <button type="button" onClick={() => setPaperOpen(false)} className="self-end rounded-xl bg-white px-4 py-2 text-sm font-black text-slate-900">✕ {t("topik.closeSheet")}</button>
              <PdfPageViewer url={exam.pdf} page={question.page} maxHeightClass="max-h-[80vh]" />
            </div>
          </div>
        )}

        {listOpen && (
          <AllQuestions
            questions={questions}
            answers={answers}
            flagged={flagged}
            cursor={cursor}
            onJump={go}
            onClose={() => setListOpen(false)}
            onSubmit={() => {
              setListOpen(false);
              setConfirmOpen(true);
            }}
          />
        )}

        {confirmOpen && (
          <ConfirmSubmit
            unanswered={questions.length - answeredCount}
            flagged={flaggedCount}
            remaining={remaining}
            onCancel={() => setConfirmOpen(false)}
            onConfirm={finish}
          />
        )}

        {timeUp && (
          <div className="fixed inset-0 z-[80] grid place-items-center bg-slate-950/70 p-4">
            <div role="alertdialog" className="max-w-sm rounded-3xl bg-white p-8 text-center shadow-2xl dark:bg-slate-900">
              <p className="text-5xl">⏰</p>
              <h2 className="mt-3 text-2xl font-black">시험이 종료되었습니다</h2>
              <p className="mt-2 text-slate-600 dark:text-slate-300">{t("topik.timeUpText")}</p>
            </div>
          </div>
        )}
      </div>
    </ExamPortal>
  );
}

function showSharedFor(exam, question) {
  const content = exam.content?.[question.number];
  if (!content) return false;
  return content.instruction.includes("물음에 답하십시오") || content.group[0] === question.number;
}

function AnswerSheet({ questions, answers, flagged, cursor, onJump, results }) {
  const { t } = useTranslation();
  const sections = ["listening", "writing", "reading"].filter((section) => questions.some((question) => question.section === section));
  return (
    <div className="space-y-4">
      <p className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">답안지 · {t("topik.answerSheet")}</p>
      {sections.map((section) => (
        <div key={section}>
          <p className="mb-2 text-xs font-bold text-slate-500 dark:text-slate-400">{sectionName(t, section)}</p>
          <div className="grid grid-cols-6 gap-1.5 sm:grid-cols-10 lg:grid-cols-6">
            {questions.map((question, index) => {
              if (question.section !== section) return null;
              const chosen = hasAnswer(answers[question.number]) ? answers[question.number] : null;
              let tone;
              if (results) {
                tone = !chosen
                  ? "bg-slate-200 text-slate-500 dark:bg-white/10 dark:text-slate-400"
                  : question.section === "writing"
                    ? "bg-blue-500 text-white"
                    : chosen === question.answer
                    ? "bg-emerald-500 text-white"
                    : "bg-rose-500 text-white";
              } else if (index === cursor) {
                tone = "bg-brand-600 text-white ring-2 ring-brand-300";
              } else if (chosen) {
                tone = "bg-slate-900 text-white dark:bg-white dark:text-slate-900";
              } else {
                tone = "bg-white text-slate-700 dark:bg-white/5 dark:text-slate-300";
              }
              return (
                <button
                  key={question.number}
                  type="button"
                  onClick={() => onJump(index)}
                  aria-label={t("topik.questionNumber", { number: questionLabel(question) })}
                  aria-current={!results && index === cursor ? "step" : undefined}
                  className={`relative flex h-10 flex-col items-center justify-center rounded-lg border border-slate-200/70 text-[11px] font-black leading-none tabular-nums transition hover:scale-105 dark:border-white/10 ${tone}`}
                >
                  <span>{questionLabel(question)}</span>
                  {chosen && <span className="mt-0.5 text-[10px] opacity-90">{OPTION_MARKS[chosen] || "✎"}</span>}
                  {flagged[question.number] && <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-amber-400 ring-2 ring-white dark:ring-slate-900" />}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      {!results && (
        <div className="flex flex-wrap gap-3 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-slate-900 dark:bg-white dark:bg-brand-500/70" />{t("topik.legendAnswered")}</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" />{t("topik.legendFlagged")}</span>
          <span className="flex items-center gap-1"><span className="h-2.5 w-2.5 rounded bg-brand-600 ring-1 ring-brand-300" />{t("topik.legendCurrent")}</span>
        </div>
      )}
    </div>
  );
}

function ConfirmSubmit({ unanswered, flagged, remaining, onCancel, onConfirm }) {
  const { t } = useTranslation();
  const confirmRef = useRef(null);
  useEffect(() => {
    confirmRef.current?.focus();
    const onKey = (event) => { if (event.key === "Escape") onCancel(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);
  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center bg-slate-950/60 p-4 backdrop-blur-sm sm:items-center" onClick={onCancel}>
      <div role="dialog" aria-modal="true" aria-labelledby="topik-submit-title" className="w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl dark:bg-slate-900" onClick={(event) => event.stopPropagation()}>
        <div className="bg-slate-900 dark:bg-white px-6 py-4 text-white dark:text-slate-900">
          <h2 id="topik-submit-title" className="text-xl font-black">답안을 제출하시겠습니까?</h2>
          <p className="text-sm text-brand-100">{t("topik.confirmTitle")}</p>
        </div>
        <div className="p-6">
          <p className="text-slate-600 dark:text-slate-300">{t("topik.confirmText")}</p>
          <ul className="mt-4 space-y-2 text-sm font-semibold">
            <li className={unanswered ? "text-rose-600 dark:text-rose-300" : "text-emerald-600 dark:text-emerald-300"}>
              {unanswered ? `✗ ${t("topik.confirmUnanswered", { count: unanswered })}` : `✓ ${t("topik.confirmAllAnswered")}`}
            </li>
            {flagged > 0 && <li className="text-amber-600 dark:text-amber-300">⚑ {t("topik.confirmFlagged", { count: flagged })}</li>}
            {remaining !== null && <li className="text-slate-500 dark:text-slate-400">⏳ {t("topik.confirmTimeLeft", { time: formatClock(remaining) })}</li>}
          </ul>
          <div className="mt-6 flex gap-3">
            <button type="button" onClick={onCancel} className="flex-1 rounded-2xl border border-slate-300 px-4 py-3 font-bold dark:border-white/20">{t("topik.keepWorking")}</button>
            <button ref={confirmRef} type="button" onClick={onConfirm} className="flex-1 rounded-2xl bg-rose-600 px-4 py-3 font-black text-white">제출 · {t("topik.finish")}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

function AiReviewPanel({ attempt, variant, mistakes, explained, onExplained }) {
  const { t, i18n } = useTranslation();
  const { user, session } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [limitReached, setLimitReached] = useState(false);
  const pending = mistakes.filter((question) => !explained[question.number]);
  const premium = isPremium(user);
  const usedFree = !premium && Object.keys(explained).length > 0;

  const run = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session?.access_token || ""}` },
        body: JSON.stringify({
          action: "topikReview",
          variantId: variant.id,
          numbers: pending.map((question) => question.number),
          answers: attempt.answers || {},
          language: i18n.language,
          deviceId: getDeviceId(),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 429) {
        setLimitReached(true);
        return;
      }
      if (!response.ok) throw new Error(data.error || "failed");
      onExplained(data.explanations || {});
    } catch {
      setError(t("topik.ai.failed"));
    } finally {
      setBusy(false);
    }
  };

  if (!mistakes.length) return null;
  return (
    <GlassCard className="relative overflow-hidden p-6 md:p-8">
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-blue-400/25 blur-3xl" />
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-300">🤖 {t("topik.ai.eyebrow")}</p>
          <h2 className="mt-1 text-2xl font-black">{t("topik.ai.title")}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{t("topik.ai.text", { count: mistakes.length })}</p>
          <p className="mt-2 text-xs font-bold text-slate-500 dark:text-slate-400">{t("topik.ai.progress", { done: mistakes.length - pending.length, total: mistakes.length })}</p>
        </div>
        <div className="flex flex-col items-stretch gap-2">
          {!user ? (
            <Link to="/login" state={{ from: { pathname: window.location.pathname } }} className="rounded-2xl bg-blue-600 px-5 py-3 text-center font-black text-white">{t("topik.ai.signIn")}</Link>
          ) : pending.length === 0 ? (
            <span className="rounded-2xl bg-emerald-100 px-5 py-3 text-center font-black text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200">✓ {t("topik.ai.allDone")}</span>
          ) : usedFree || limitReached ? (
            <Link to="/premium" className="rounded-2xl bg-blue-600 px-5 py-3 text-center font-black text-white">
              ⭐ {limitReached && premium ? t("topik.ai.limitPremium") : t("topik.ai.unlock", { count: pending.length })}
            </Link>
          ) : (
            <button type="button" onClick={run} disabled={busy} className="rounded-2xl bg-blue-600 px-5 py-3 font-black text-white disabled:opacity-60">
              {busy ? t("topik.ai.working") : premium ? t("topik.ai.explainBatch", { count: Math.min(10, pending.length) }) : t("topik.ai.explainOne")}
            </button>
          )}
          {!premium && user && !usedFree && pending.length > 0 && <p className="text-center text-[11px] font-semibold text-slate-500">{t("topik.ai.freeHint")}</p>}
        </div>
      </div>
      {error && <p role="alert" className="relative mt-3 text-sm font-bold text-rose-600">{error}</p>}
    </GlassCard>
  );
}

const WRITING_LIMITS = { free: 2, premium: 20 };

function WritingCheckPanel({ attempt, variant, onChecked }) {
  const { t, i18n } = useTranslation();
  const { user, session } = useAuth();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [limitReached, setLimitReached] = useState(false);
  const premium = isPremium(user);

  const run = async () => {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/ai-chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${session?.access_token || ""}` },
        body: JSON.stringify({ action: "topikWriting", variantId: variant.id, answers: attempt.answers || {}, language: i18n.language, deviceId: getDeviceId() }),
      });
      const data = await response.json().catch(() => ({}));
      if (response.status === 429) {
        setLimitReached(true);
        return;
      }
      if (!response.ok || !data.checks) throw new Error(data.error || "failed");
      onChecked(data.checks);
    } catch {
      setError(t("topik.writingCheck.failed"));
    } finally {
      setBusy(false);
    }
  };

  return (
    <GlassCard className="relative overflow-hidden p-6 md:p-8">
      <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-fuchsia-400/25 blur-3xl" />
      <div className="relative flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-black uppercase tracking-widest text-fuchsia-600 dark:text-fuchsia-300">✍️ {t("topik.writingCheck.eyebrow")}</p>
          <h2 className="mt-1 text-2xl font-black">{t("topik.writingCheck.title")}</h2>
          <p className="mt-2 text-sm leading-6 text-slate-600 dark:text-slate-300">{t("topik.writingCheck.text")}</p>
        </div>
        <div className="flex w-full flex-col items-stretch gap-2 sm:w-auto">
          {!user ? (
            <Link to="/login" state={{ from: { pathname: window.location.pathname } }} className="rounded-2xl bg-fuchsia-600 px-5 py-3 text-center font-black text-white">{t("topik.writingCheck.signIn")}</Link>
          ) : limitReached ? (
            premium
              ? <span className="rounded-2xl bg-slate-100 px-5 py-3 text-center font-black text-slate-700 dark:bg-white/10 dark:text-slate-200">{t("topik.writingCheck.limitPremium")}</span>
              : <Link to="/premium" className="rounded-2xl bg-fuchsia-600 px-5 py-3 text-center font-black text-white">⭐ {t("topik.writingCheck.limitFree")}</Link>
          ) : (
            <button type="button" onClick={run} disabled={busy} className="rounded-2xl bg-fuchsia-600 px-5 py-3 font-black text-white disabled:opacity-60">
              {busy ? t("topik.writingCheck.working") : `🤖 ${t("topik.writingCheck.run")}`}
            </button>
          )}
          {user && <p className="text-center text-[11px] font-semibold text-slate-500">{t("topik.writingCheck.limits", WRITING_LIMITS)}</p>}
        </div>
      </div>
      {error && <p role="alert" className="relative mt-3 text-sm font-bold text-rose-600">{error}</p>}
    </GlassCard>
  );
}

function WritingFeedback({ check, question }) {
  const { t } = useTranslation();
  const parts = check.blanks
    ? check.blanks.map((row) => [row.blank, row.score, 5])
    : Object.entries(check.criteria || {}).map(([key, value]) => [t(`topik.writingCheck.${key}`), value, WRITING_CRITERIA_MAX[question.number]?.[key] ?? value]);
  return (
    <div className="mt-4 space-y-3 rounded-2xl border border-fuchsia-200 bg-fuchsia-50/70 p-4 text-sm leading-6 dark:border-fuchsia-400/20 dark:bg-fuchsia-500/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-black uppercase tracking-widest text-fuchsia-600 dark:text-fuchsia-300">🤖 {t("topik.writingCheck.score")}</p>
        <p className="text-lg font-black tabular-nums">{check.score} / {question.points}</p>
      </div>
      {parts.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {parts.map(([label, value, max]) => (
            <span key={label} className="rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-700 dark:bg-white/10 dark:text-slate-200">
              {label}: <span className="tabular-nums">{value}/{max}</span>
            </span>
          ))}
        </div>
      )}
      {check.feedback && <p className="text-slate-800 dark:text-slate-100">{check.feedback}</p>}
      {check.mistakes?.length > 0 && (
        <div>
          <p className="font-black">{t("topik.writingCheck.mistakes")}</p>
          <ul className="mt-1 space-y-2">
            {check.mistakes.map((row, index) => (
              <li key={index} className="rounded-xl bg-white/80 p-2.5 dark:bg-white/5">
                <p className="break-words">
                  <span className="text-rose-600 line-through decoration-rose-400/70 dark:text-rose-300" lang="ko">{row.wrong}</span>
                  {" → "}
                  <span className="font-bold text-emerald-700 dark:text-emerald-300" lang="ko">{row.right}</span>
                </p>
                {row.why && <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{row.why}</p>}
              </li>
            ))}
          </ul>
        </div>
      )}
      {(check.improved || check.blanks?.some((row) => row.corrected)) && (
        <div>
          <p className="font-black">✨ {t("topik.writingCheck.improved")}</p>
          <p className="mt-1 whitespace-pre-line break-words rounded-xl bg-white/80 p-3 text-[15px] leading-7 dark:bg-white/5" lang="ko">
            {check.blanks?.some((row) => row.corrected) ? check.blanks.map((row) => `${row.blank} ${row.corrected}`).join("\n") : check.improved}
          </p>
        </div>
      )}
    </div>
  );
}

const WRITING_CRITERIA_MAX = {
  53: { content: 7, structure: 7, language: 16 },
  54: { content: 12, structure: 12, language: 26 },
};

function Explanation({ data }) {
  const { t } = useTranslation();
  const rows = [
    ["whyWrong", "❌", "text-rose-700 dark:text-rose-200"],
    ["whyRight", "✅", "text-emerald-700 dark:text-emerald-200"],
    ["keyPoint", "🔑", "text-slate-800 dark:text-slate-100"],
    ["tip", "💡", "text-slate-800 dark:text-slate-100"],
  ];
  return (
    <div className="mt-4 space-y-2 rounded-2xl border border-blue-200 bg-blue-50/70 p-4 text-sm leading-6 dark:border-blue-400/20 dark:bg-blue-500/10">
      <p className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-300">🤖 {t("topik.ai.eyebrow")}</p>
      {rows.map(([key, icon, tone]) =>
        data[key] ? (
          <p key={key} className={tone}>
            <span className="mr-1">{icon}</span>
            <b>{t(`topik.ai.${key}`)}:</b> {data[key]}
          </p>
        ) : null,
      )}
    </div>
  );
}

export function TopikResultPage() {
  const { t, i18n } = useTranslation();
  const { attemptId } = useParams();
  const navigate = useNavigate();
  const [attempt, setAttempt] = useState(() => getTopikAttempt(attemptId));
  useEffect(() => setAttempt(getTopikAttempt(attemptId)), [attemptId]);
  const [filter, setFilter] = useState("all");
  const [openQuestion, setOpenQuestion] = useState(null);
  const resultExam = attempt?.status === "submitted" ? getTopikExam(getTopikVariant(attempt.variantId)?.examId) : null;
  const explanations = useExplanations(explanationKey(resultExam));
  const examReady = useExamContent(resultExam?.id);

  if (!attempt || attempt.status !== "submitted") {
    return (
      <GlassCard role="alert" className="mx-auto max-w-xl text-center">
        <p className="font-bold">{t("topik.resultUnavailable")}</p>
        <Link to="/topik" className="mt-4 inline-block font-bold text-brand-600 underline dark:text-brand-300">{t("topik.backToTests")}</Link>
      </GlassCard>
    );
  }

  if (!examReady) return <PageLoader />;

  const variant = getTopikVariant(attempt.variantId);
  const exam = getTopikExam(variant.examId);
  const questions = getVariantQuestions(variant);
  const { result, answers = {}, flagged = {}, timeSpent = {}, aiReview = {} } = attempt;
  const two = isTopik2(exam);
  const breakdown = questionTypeBreakdown(questions, answers, exam);
  const slowest = questions
    .filter((question) => timeSpent[question.number])
    .sort((a, b) => timeSpent[b.number] - timeSpent[a.number])
    .slice(0, 5);
  const percent = result.maxTotal ? Math.round((result.total / result.maxTotal) * 100) : 0;
  const statusOf = (question) => {
    if (!hasAnswer(answers[question.number])) return "unanswered";
    if (question.section === "writing") return "written";
    return answers[question.number] === question.answer ? "correct" : "incorrect";
  };
  const visible = questions.filter((question) => {
    if (filter === "all") return true;
    if (filter === "flagged") return flagged[question.number];
    return statusOf(question) === filter;
  });
  const choiceQuestions = questions.filter((question) => question.section !== "writing");
  const counts = {
    all: questions.length,
    correct: questions.filter((question) => statusOf(question) === "correct").length,
    incorrect: questions.filter((question) => statusOf(question) === "incorrect").length,
    unanswered: questions.filter((question) => statusOf(question) === "unanswered").length,
    flagged: questions.filter((question) => flagged[question.number]).length,
  };
  const writing = result.writing || null;
  const writingPending = Boolean(writing?.pending);

  const mistakes = choiceQuestions.filter((question) => statusOf(question) !== "correct");
  const saveExplanations = (explanations) => setAttempt((current) => saveTopikReview(current.id, explanations) || { ...current, aiReview: { ...(current.aiReview || {}), ...explanations } });
  const saveWriting = (checks) => setAttempt((current) => saveTopikWriting(current.id, checks) || current);
  const writingCheck = attempt.writingCheck || {};

  const retake = () => {
    createTopikAttempt(variant.id);
    navigate(`/topik/${variant.id}`);
  };
  const remove = () => {
    if (!window.confirm(t("topik.deleteConfirm"))) return;
    deleteTopikAttempt(attempt.id);
    navigate("/topik", { replace: true });
  };

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <GlassCard className="relative overflow-hidden p-6 md:p-8">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-300/30 blur-3xl" />
        <div className="relative grid gap-6 md:grid-cols-[auto_1fr] md:items-center">
          <ScoreRing percent={percent} label={`${result.total}`} sub={`/ ${result.maxTotal}`} />
          <div>
            <p className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-300">{exam.level} · {t("topik.form", { form: exam.form })}</p>
            <h1 className="mt-1 text-3xl font-black">{variantTitle(t, variant)}</h1>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{formatDate(attempt.submittedAt, i18n.language, { time: true })} · {t("topik.elapsed")}: {formatClock(attempt.elapsedSeconds)}</p>
            {variant.mode === "mock" && (writingPending ? (
              <p className="mt-4 inline-block rounded-2xl bg-amber-100 px-4 py-2 font-black text-amber-800 dark:bg-amber-500/15 dark:text-amber-200">
                ⏳ {t("topik.writing.pendingLevel")}
              </p>
            ) : (
              <p className={`mt-4 inline-block rounded-2xl px-4 py-2 font-black ${result.level ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-200" : "bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200"}`}>
                {result.level ? `🏅 ${t(two ? "topik2.estimatedLevel" : "topik.estimatedLevel", { level: result.level })}` : t(two ? "topik2.belowLevel" : "topik.belowLevel")}
              </p>
            ))}
            {variant.mode === "mock" && (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{two ? t("topik2.levelHint") : t("topik.levelHint", { level1: exam.level1Min, level2: exam.level2Min })}</p>
            )}
          </div>
        </div>
        <div className={`relative mt-6 grid gap-3 sm:grid-cols-2 ${writing && result.listening ? "lg:grid-cols-5" : "lg:grid-cols-4"}`}>
          {result.listening && <ScoreTile label={`🎧 ${t("topik.listeningScore")}`} value={`${result.listening.score} / 100`} sub={t("topik.correctOf", { correct: result.listening.correct, total: result.listening.total })} />}
          {writing && <ScoreTile label={`✍️ ${t("topik.writingScore")}`} value={writingPending ? "—" : `${writing.score} / 100`} sub={writingPending ? t("topik.writing.pendingShort") : t("topik.writing.writtenOf", { answered: writing.answered, total: writing.total })} />}
          {result.reading && <ScoreTile label={`📖 ${t("topik.readingScore")}`} value={`${result.reading.score} / 100`} sub={t("topik.correctOf", { correct: result.reading.correct, total: result.reading.total })} />}
          {choiceQuestions.length > 0 && <ScoreTile label={t("topik.accuracy")} value={`${Math.round((counts.correct / choiceQuestions.length) * 100)}%`} sub={t("topik.correctOf", { correct: counts.correct, total: choiceQuestions.length })} />}
          <ScoreTile label={t("topik.unanswered")} value={counts.unanswered} sub={t("topik.questionsWord")} />
        </div>
        {writing && (
          <p className="relative mt-4 rounded-2xl bg-blue-50 p-4 text-sm leading-6 text-blue-900 dark:bg-blue-500/10 dark:text-blue-100">
            ✍️ {t(writingPending ? "topik.writing.pendingText" : "topik.writing.scoredText")}
          </p>
        )}
        <div className="relative mt-6 flex flex-wrap gap-3">
          <ShareResult
            fileName={`k-talim-topik-${variant.id}`}
            text={t("shareResult.topikText", { title: variantTitle(t, variant), total: result.total, max: result.maxTotal })}
            card={{
              eyebrow: `${exam.level} · ${t(`topik.variant.${variant.mode}`, { number: exam.number })}`,
              score: result.total,
              outOf: result.maxTotal,
              percent,
              badge: variant.mode === "mock" && result.level ? t(two ? "topik2.estimatedLevel" : "topik.estimatedLevel", { level: result.level }) : null,
              chips: [
                result.listening && `🎧 ${result.listening.score}/100`,
                writing && !writingPending && `✍️ ${writing.score}/100`,
                result.reading && `📖 ${result.reading.score}/100`,
                choiceQuestions.length > 0 && t("topik.correctOf", { correct: counts.correct, total: choiceQuestions.length }),
              ].filter(Boolean),
            }}
          />
          <button type="button" onClick={retake} className="rounded-2xl bg-slate-950 px-5 py-3 font-black text-white dark:bg-white dark:text-slate-950">{t("topik.retake")}</button>
          <Link to="/topik" className="rounded-2xl border border-slate-300 px-5 py-3 font-bold dark:border-white/20">{t("topik.backToTests")}</Link>
          <button type="button" onClick={remove} className="rounded-2xl px-5 py-3 font-bold text-rose-600 hover:bg-rose-50 dark:text-rose-300 dark:hover:bg-rose-500/10">{t("topik.deleteAttempt")}</button>
        </div>
      </GlassCard>

      {writingPending && <WritingCheckPanel attempt={attempt} variant={variant} onChecked={saveWriting} />}

      {(breakdown.length > 0 || slowest.length > 0) && (
      <GlassCard className="p-6 md:p-8">
        {breakdown.length > 0 && (
          <>
            <h2 className="text-2xl font-black">{t("topik.typeAnalysis")}</h2>
            <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{t("topik.typeAnalysisHint")}</p>
          </>
        )}
        <div className={`grid gap-3 md:grid-cols-2 ${breakdown.length ? "mt-5" : ""}`}>
          {breakdown.map((group) => {
            const percentCorrect = Math.round((group.correct / group.total) * 100);
            const tone = percentCorrect >= 80 ? "bg-emerald-500" : percentCorrect >= 50 ? "bg-amber-400" : "bg-rose-500";
            return (
              <div key={group.key} className="rounded-2xl bg-slate-100/90 p-4 dark:bg-white/5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-black">{group.ko}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {group.section === "listening" ? "🎧" : "📖"} {t(`topik.type.${group.id}`)} · {group.ranges.join(", ")}
                    </p>
                  </div>
                  <div className="shrink-0 text-right">
                    <p className="font-black tabular-nums">{group.correct}/{group.total}</p>
                    {group.lost > 0 && <p className="text-xs font-bold text-rose-600 dark:text-rose-300">−{group.lost} {t("topik.pointsShort")}</p>}
                  </div>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                  <div className={`h-full rounded-full ${tone}`} style={{ width: `${percentCorrect}%` }} />
                </div>
              </div>
            );
          })}
        </div>
        {slowest.length > 0 && (
          <div className={breakdown.length ? "mt-6" : ""}>
            <p className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">⏱ {t("topik.slowestQuestions")}</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {slowest.map((question) => (
                <span key={question.number} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-bold dark:bg-white/10">
                  {two ? `${SECTION_KO[question.section]} ` : ""}{questionLabel(question)}번 · {formatClock(timeSpent[question.number])}
                </span>
              ))}
            </div>
          </div>
        )}
      </GlassCard>
      )}

      <AiReviewPanel attempt={attempt} variant={variant} mistakes={mistakes} explained={aiReview} onExplained={saveExplanations} />

      <div className="grid gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
        <GlassCard className="h-fit p-5 lg:sticky lg:top-24">
          <AnswerSheet
            questions={questions}
            answers={answers}
            flagged={flagged}
            cursor={-1}
            results
            onJump={(index) => {
              setFilter("all");
              setOpenQuestion(questions[index].number);
              window.setTimeout(() => document.getElementById(`review-${questions[index].number}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 50);
            }}
          />
        </GlassCard>

        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-black">{t("topik.reviewAnswers")}</h2>
            <div className="flex flex-wrap gap-1.5">
              {["all", "incorrect", "unanswered", "correct", "flagged"].map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setFilter(key)}
                  aria-pressed={filter === key}
                  className={`rounded-full px-3 py-1.5 text-xs font-bold transition ${filter === key ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950" : "bg-white/70 text-slate-600 dark:bg-white/10 dark:text-slate-300"}`}
                >
                  {t(`topik.filter.${key}`)} ({counts[key]})
                </button>
              ))}
            </div>
          </div>
          {visible.length === 0 && <GlassCard className="text-sm text-slate-500 dark:text-slate-400">{t("topik.filterEmpty")}</GlassCard>}
          {visible.map((question) => {
            const status = statusOf(question);
            const isWriting = question.section === "writing";
            const open = isWriting || openQuestion === question.number;
            const type = getQuestionType(question.number, exam);
            const score = isWriting
              ? (Number.isFinite(attempt.writingScores?.[question.number]) ? attempt.writingScores[question.number] : "—")
              : status === "correct" ? question.points : 0;
            return (
              <GlassCard key={question.number} id={`review-${question.number}`} className="scroll-mt-24 p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className={`grid h-10 w-10 place-items-center rounded-xl text-sm font-black text-white ${status === "correct" ? "bg-emerald-500" : status === "incorrect" ? "bg-rose-500" : status === "written" ? "bg-blue-500" : "bg-slate-400"}`}>{questionLabel(question)}</span>
                    <div>
                      <p className="font-black">
                        {status === "correct" ? `✓ ${t("topik.correct")}` : status === "incorrect" ? `✗ ${t("topik.incorrect")}` : status === "written" ? `✍️ ${t("topik.writing.written")}` : t("topik.unanswered")}
                        {flagged[question.number] && <span className="ml-2 text-amber-500">⚑</span>}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {t(`topik.${question.section}`)} · {score}/{question.points} {t("topik.pointsShort")}
                        {type && ` · ${type.ko}`}
                        {timeSpent[question.number] ? ` · ⏱ ${formatClock(timeSpent[question.number])}` : ""}
                      </p>
                    </div>
                  </div>
                  {!isWriting && (
                    <div className="flex items-center gap-4 text-sm">
                      <span>{t("topik.yourAnswer")}: <b className={status === "incorrect" ? "text-rose-600 dark:text-rose-300" : ""}>{answers[question.number] ? OPTION_MARKS[answers[question.number]] : "—"}</b></span>
                      <span>{t("topik.correctAnswer")}: <b className="text-emerald-600 dark:text-emerald-300">{OPTION_MARKS[question.answer]}</b></span>
                      <button type="button" onClick={() => setOpenQuestion(open ? null : question.number)} aria-expanded={open} className="rounded-xl border border-slate-200 px-3 py-1.5 font-bold dark:border-white/10">
                        {open ? t("topik.hidePaper") : t("topik.showPaper")}
                      </button>
                    </div>
                  )}
                </div>
                {(open || status !== "correct") && explanations?.[question.number] && <TopikExplanation entry={explanations[question.number]} className="mt-4" />}
                {aiReview[question.number] && <Explanation data={aiReview[question.number]} />}
                {open && (
                  <div className="mt-4 rounded-2xl bg-slate-100/80 p-3 dark:bg-white/5 md:p-4">
                    <TopikQuestion exam={exam} question={question} selected={answers[question.number]} review showShared />
                    {question.section === "listening" && exam.transcript?.[question.number] && (
                      <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-slate-900">
                        <p className="text-xs font-black uppercase tracking-widest text-slate-500 dark:text-slate-400">📜 {t("topik.transcript")}</p>
                        <p className="mt-2 whitespace-pre-line text-[15px] leading-7">{exam.transcript[question.number]}</p>
                      </div>
                    )}
                  </div>
                )}
                {isWriting && writingCheck[question.number] && <WritingFeedback check={writingCheck[question.number]} question={question} />}
              </GlassCard>
            );
          })}
        </section>
      </div>
    </div>
  );
}

function ScoreRing({ percent, label, sub }) {
  const radius = 52;
  const circumference = 2 * Math.PI * radius;
  return (
    <div className="relative mx-auto h-36 w-36">
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="10" className="stroke-slate-200 dark:stroke-white/10" />
        <circle cx="60" cy="60" r={radius} fill="none" strokeWidth="10" strokeLinecap="round" className="stroke-brand-500 transition-all duration-700" strokeDasharray={circumference} strokeDashoffset={circumference * (1 - percent / 100)} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div><p className="text-4xl font-black tabular-nums">{label}</p><p className="text-sm font-bold text-slate-500 dark:text-slate-400">{sub}</p></div>
      </div>
    </div>
  );
}

function ScoreTile({ label, value, sub }) {
  return (
    <div className="rounded-2xl bg-slate-100/90 p-4 dark:bg-white/5">
      <p className="text-xs font-bold text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-2xl font-black tabular-nums">{value}</p>
      {sub && <p className="text-xs text-slate-500 dark:text-slate-400">{sub}</p>}
    </div>
  );
}

function StatTile({ label, value }) {
  return (
    <div className="rounded-2xl border border-white/60 bg-white/70 p-3 dark:border-white/10 dark:bg-white/5">
      <p className="text-[11px] font-bold leading-tight text-slate-500 [overflow-wrap:anywhere] dark:text-slate-400">{label}</p>
      <p className="mt-1 text-xl font-black tabular-nums">{value}</p>
    </div>
  );
}

function LevelPill({ result }) {
  const { t } = useTranslation();
  return (
    <span className={`rounded-full px-3 py-1 text-xs font-black ${result?.level ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-200" : "bg-slate-100 text-slate-500 dark:bg-white/10 dark:text-slate-400"}`}>
      {levelLabel(t, result)}
    </span>
  );
}
