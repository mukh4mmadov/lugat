import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { useAuth } from "../hooks/useAuth";
import { lessonInfo } from "../data";
import { DAILY_GOALS, selectCurrentStreak, selectLessonProgress, selectReviewCount, setDailyGoal } from "../store";
import { dailyKey } from "../lib/study";
import Icon from "../components/Icon";
import Hangi from "../components/Hangi";
import WelcomeIntro from "../components/WelcomeIntro";
import NewYearCard from "../components/NewYearCard";
import { useSeason } from "../lib/season";

const SECTIONS = [
  { to: "/study", ko: "어휘", key: "vocab" },
  { to: "/grammar", ko: "문법", key: "grammar" },
  { to: "/topik", ko: "듣기", key: "listening" },
  { to: "/stories", ko: "읽기", key: "reading" },
  { to: "/speaking", ko: "말하기", key: "speaking" },
  { to: "/topik", ko: "모의고사", key: "exams" },
];

const card = "rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";

function useNextContent(progress) {
  const [next, setNext] = useState({ grammar: null, story: null });
  const grammarDone = progress.grammar;
  const storiesRead = progress.stories;
  useEffect(() => {
    let cancelled = false;
    Promise.all([import("../data/grammarIndex"), import("../data/stories")]).then(([grammar, stories]) => {
      if (cancelled || !grammar?.GRAMMAR_INDEX || !stories?.STORIES) return;
      const point = grammar.GRAMMAR_INDEX.find((item) => !grammarDone?.[item.id]?.done) || null;
      const story = stories.STORIES.find((item) => !item.id.endsWith("-b") && !storiesRead?.[item.id]?.read) || null;
      setNext({ grammar: point, story, tr: (text, language) => (typeof text === "string" ? text : text?.[language] || text?.uz || "") });
    });
    return () => {
      cancelled = true;
    };
  }, [grammarDone, storiesRead]);
  return next;
}

export default function HomePage() {
  const { user, loading } = useAuth();
  const season = useSeason();
  const seasonOnTop = useRef(null);
  if (loading) return null;
  if (seasonOnTop.current === null) seasonOnTop.current = season;
  return (
    <>
      {user && season && seasonOnTop.current && <div className="mb-6"><NewYearCard /></div>}
      {user ? <LearnerHome /> : <GuestHome seasonCard={season ? <NewYearCard /> : null} />}
      {user && season && !seasonOnTop.current && <div className="mt-8"><NewYearCard /></div>}
    </>
  );
}

function GuestHome({ seasonCard }) {
  const { t } = useTranslation();
  const totalWords = lessonInfo.reduce((sum, lesson) => sum + lesson.count, 0);
  return (
    <div className="space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white ring-1 ring-slate-800 md:p-12 lg:grid lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:items-center lg:gap-12">
        <div className="relative max-w-2xl">
          <p className="text-xs font-black uppercase tracking-[0.25em] text-brand-400">K-TALIM · TOPIK 1–6</p>
          <h1 className="mt-3 text-3xl font-black leading-tight md:text-5xl">{t("home.guest.title")}</h1>
          <p className="mt-4 text-base text-slate-300 md:text-lg">{t("home.subtitle")}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/register" className="inline-flex min-h-[3rem] items-center rounded-2xl bg-brand-500 px-6 font-black text-white transition hover:bg-brand-600">{t("account.signUp")}</Link>
            <Link to="/login" className="inline-flex min-h-[3rem] items-center rounded-2xl border border-slate-700 px-6 font-black transition hover:bg-slate-800">{t("account.logIn")}</Link>
          </div>
          <p className="mt-4 text-xs text-slate-400">{t("home.guestNote")}</p>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-slate-300">
            {[1, 2, 3].map((n) => (
              <li key={n} className="flex items-center gap-1.5">
                <Icon name="check" className="h-4 w-4 text-emerald-400" />
                {t(`home.trust${n}`)}
              </li>
            ))}
          </ul>
        </div>
        <Hangi size={150} mood="cheer" className="pointer-events-none absolute -bottom-4 right-2 hidden opacity-95 sm:block md:right-10 md:h-[220px] md:w-[220px] lg:hidden" />
        <ProductPreview />
      </section>

      {seasonCard}

      <section>
        <h2 className="text-xl font-black md:text-2xl">{t("home.insideTitle")}</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => (
            <SectionTile key={section.key} section={section} text={t(`home.section.${section.key}.text`, { words: totalWords })} />
          ))}
        </div>
      </section>

      <section className={`${card} p-5 md:p-8`}>
        <h2 className="text-xl font-black md:text-2xl">{t("home.howTitle")}</h2>
        <ol className="mt-4 grid gap-3 md:grid-cols-3">
          {[1, 2, 3].map((step) => (
            <li key={step} className="rounded-2xl bg-slate-100 p-4 dark:bg-slate-800/60">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-brand-500 text-sm font-black text-white">{step}</span>
              <p className="mt-3 font-black">{t(`home.how${step}.title`)}</p>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t(`home.how${step}.text`)}</p>
            </li>
          ))}
        </ol>
        <div className="mt-5 flex flex-wrap gap-2 text-sm font-bold">
          <Link to="/courses" className="inline-flex min-h-[2.75rem] items-center rounded-xl border border-slate-200 px-4 dark:border-slate-700">{t("home.browseLessons")}</Link>
          <Link to="/grammar" className="inline-flex min-h-[2.75rem] items-center rounded-xl border border-slate-200 px-4 dark:border-slate-700">{t("nav.grammar")}</Link>
          <Link to="/guides" className="inline-flex min-h-[2.75rem] items-center rounded-xl border border-slate-200 px-4 dark:border-slate-700">{t("guides.title")}</Link>
          <Link to="/koreyscha-ism" className="inline-flex min-h-[2.75rem] items-center rounded-xl border border-slate-200 px-4 dark:border-slate-700">{t("koreanName.short")}</Link>
        </div>
      </section>

      <KoreaBanner />
    </div>
  );
}

function weekDays(names) {
  const today = new Date();
  const monday = new Date(today);
  monday.setDate(today.getDate() - ((today.getDay() + 6) % 7));
  return names.map((label, index) => {
    const day = new Date(monday);
    day.setDate(monday.getDate() + index);
    const key = dailyKey(day);
    return { key, label, today: key === dailyKey(today) };
  });
}

function LearnerHome() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const { profile } = useAuth();
  const progress = useSelector((state) => state.progress);
  const reviews = useSelector(selectReviewCount);
  const streak = useSelector(selectCurrentStreak);
  const next = useNextContent(progress);
  const goal = progress.settings.dailyGoal || 20;
  const daily = progress.stats.daily || {};
  const doneToday = daily[dailyKey()] || 0;
  const nextLesson = lessonInfo.find((lesson) => selectLessonProgress({ progress }, lesson.lesson) < 100)?.lesson;
  const topikBest = progress.stats.topikBest || 0;
  const lang = String(i18n.language || "uz").slice(0, 2);

  const plan = [
    {
      key: "review",
      icon: "repeat",
      title: t("home.plan.review"),
      detail: reviews ? t("home.plan.reviewCount", { count: reviews }) : t("home.plan.reviewNone"),
      to: "/review",
      done: !reviews,
    },
    {
      key: "new",
      icon: "cards",
      title: t("home.plan.newWords"),
      detail: nextLesson ? t("home.plan.nextLesson", { lesson: nextLesson }) : t("home.plan.newNone"),
      to: nextLesson ? `/topic/${nextLesson}` : "/study",
      done: !nextLesson || doneToday >= goal,
    },
    next.grammar && {
      key: "grammar",
      ko: "가",
      title: t("home.plan.grammar"),
      detail: `${next.grammar.pattern} — ${next.tr ? next.tr(next.grammar.title, lang) : ""}`,
      to: `/grammar/${next.grammar.id}`,
    },
    {
      key: "topik",
      icon: "headphones",
      title: t("home.plan.topik"),
      detail: progress.stats.topikAttempts ? t("home.plan.topikBest", { score: topikBest }) : t("home.plan.topikFirst"),
      to: "/topik",
    },
    next.story && {
      key: "story",
      icon: "bookOpen",
      title: t("home.plan.story"),
      detail: next.tr ? next.tr(next.story.title, lang) : "",
      to: `/stories/${next.story.id}`,
    },
  ].filter(Boolean);
  const doneCount = plan.filter((item) => item.done).length;
  const upNext = plan.find((item) => !item.done);
  const allDone = !upNext;
  const days = weekDays(t("home.days").split(","));
  const firstVisit = !progress.settings.introSeen && !(progress.xp > 0) && !Object.keys(progress.words || {}).length;

  return (
    <div className="mx-auto max-w-5xl space-y-5">
      {firstVisit && <WelcomeIntro />}
      <div className="flex items-center gap-3">
        <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-lg font-black dark:border-slate-700 dark:bg-slate-800">
          {(profile?.first_name || "K").slice(0, 1).toUpperCase()}
        </div>
        <h1 className="min-w-0 flex-1 truncate text-xl font-black md:text-2xl">
          {profile?.first_name ? t("home.plan.hello", { name: profile.first_name }) : t("home.plan.title")}
        </h1>
        <span className="inline-flex h-9 items-center gap-1.5 rounded-full bg-amber-100 px-3 text-sm font-black text-amber-700 dark:bg-amber-400/15 dark:text-amber-300" title={t("home.streak")}>
          <Icon name="flame" filled className="h-4 w-4" />
          {streak}
        </span>
      </div>

      <section className="grid gap-5 lg:grid-cols-[1.4fr_.6fr]">
        <div className="min-w-0 space-y-3">
          <div className={`${card} flex items-center gap-4 p-5`}>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">{t("home.plan.eyebrow")}</p>
              <p className="mt-1 text-2xl font-black md:text-3xl">
                {allDone ? t("home.plan.allDone") : t("home.plan.progress", { done: doneCount, total: plan.length })}
              </p>
              <div className="mt-3 flex gap-1.5" aria-hidden="true">
                {plan.map((item) => (
                  <span key={item.key} className={`h-1.5 flex-1 rounded-full ${item.done ? "bg-brand-500" : "bg-slate-200 dark:bg-slate-700"}`} />
                ))}
              </div>
            </div>
            <Hangi size={84} mood={allDone ? "cheer" : "happy"} className="shrink-0" />
          </div>

          <ul className="space-y-2">
            {plan.map((item) => {
              const current = item === upNext;
              return (
                <li key={item.key}>
                  <Link
                    to={item.to}
                    className={`flex min-h-[4rem] items-center gap-3 rounded-2xl border px-3.5 py-3 transition ${
                      current
                        ? "border-brand-500 bg-white dark:bg-slate-800"
                        : item.done
                          ? "border-transparent bg-slate-100 text-slate-500 dark:bg-slate-900/60 dark:text-slate-400"
                          : "border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
                    }`}
                  >
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${current ? "bg-brand-50 text-brand-600 dark:bg-brand-500/15 dark:text-brand-400" : "bg-slate-100 text-blue-600 dark:bg-slate-800 dark:text-blue-400"}`}>
                      {item.ko ? <span lang="ko" className="text-base font-black">{item.ko}</span> : <Icon name={item.icon} />}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className={`block font-bold ${item.done ? "line-through decoration-slate-400" : ""}`}>{item.title}</span>
                      <span className="block truncate text-sm text-slate-500 dark:text-slate-400">{item.detail}</span>
                    </span>
                    {item.done ? (
                      <Icon name="check" strokeWidth={2.5} className="h-5 w-5 shrink-0 text-emerald-500" label={t("home.plan.doneMark")} />
                    ) : current ? (
                      <span className="shrink-0 text-xs font-black text-brand-600 dark:text-brand-400">{t("home.plan.up")}</span>
                    ) : (
                      <Icon name="chevronRight" className="h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400" />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          {upNext && (
            <Link to={upNext.to} className="flex min-h-[3.5rem] items-center justify-center gap-2 rounded-2xl bg-brand-500 px-5 text-base font-black text-white transition hover:bg-brand-600">
              {t("home.plan.continue")}: {upNext.title}
              <Icon name="arrowRight" strokeWidth={2.5} />
            </Link>
          )}
        </div>

        <div className="min-w-0 space-y-3">
          <div className={`${card} p-4`}>
            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">{t("home.week")}</p>
            <div className="mt-3 grid grid-cols-7 gap-1.5 text-center text-xs text-slate-500 dark:text-slate-400">
              {days.map((day) => {
                const active = (daily[day.key] || 0) > 0;
                return (
                  <div key={day.key}>
                    <div
                      className={`grid h-8 place-items-center rounded-xl ${
                        active
                          ? "bg-amber-100 text-amber-600 dark:bg-amber-400/15 dark:text-amber-300"
                          : day.today
                            ? "border-2 border-dashed border-brand-400"
                            : "bg-slate-100 dark:bg-slate-800"
                      }`}
                    >
                      {active && <Icon name="flame" filled className="h-3.5 w-3.5" />}
                    </div>
                    <div className={`mt-1 ${day.today ? "font-black text-slate-900 dark:text-white" : ""}`}>{day.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className={`${card} p-4`}>
            <p className="text-sm font-bold">{t("home.goal.title")}</p>
            <p className="mt-2 text-3xl font-black tabular-nums">
              {doneToday}
              <span className="text-lg text-slate-500 dark:text-slate-400">/{goal}</span>
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
              <div className={`h-full rounded-full transition-all ${doneToday >= goal ? "bg-emerald-500" : "bg-brand-500"}`} style={{ width: `${Math.min(100, (doneToday / goal) * 100)}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {DAILY_GOALS.map((value) => (
                <button key={value} type="button" aria-pressed={goal === value} onClick={() => dispatch(setDailyGoal(value))} className={`min-h-[2.25rem] min-w-[2.75rem] rounded-full px-2.5 text-xs font-black ${goal === value ? "bg-slate-900 text-white dark:bg-white dark:text-slate-900" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
                  {value}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2 text-center">
            <Stat label={t("home.stat.words")} value={Object.values(progress.words || {}).filter((word) => (word.knownCount || 0) > 0).length} />
            <Stat label={t("home.stat.grammar")} value={Object.values(progress.grammar || {}).filter((item) => item.done).length} />
            <Stat label={t("home.stat.stories")} value={Object.values(progress.stories || {}).filter((item) => item.read).length} />
            <Stat label={t("home.stat.topik")} value={topikBest || "—"} />
          </div>
          <Link to="/stats" className="flex min-h-[2.75rem] items-center justify-center gap-1 text-sm font-black text-brand-600 dark:text-brand-400">
            {t("home.stat.more")}
            <Icon name="chevronRight" className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section>
        <h2 className="text-lg font-black md:text-xl">{t("home.sectionsTitle")}</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => (
            <SectionTile key={section.key} section={section} text={t(`home.section.${section.key}.short`)} />
          ))}
        </div>
      </section>

      <Link to="/guides" className={`${card} block p-5 transition hover:border-slate-300 dark:hover:border-slate-700`}>
        <p className="flex items-center gap-2 font-black">
          <Icon name="compass" className="h-5 w-5 text-blue-600 dark:text-blue-400" />
          {t("guides.title")}
        </p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t("home.guidesText")}</p>
      </Link>

      <Link to="/koreyscha-ism" className={`${card} flex items-center gap-4 p-5 transition hover:border-slate-300 dark:hover:border-slate-700`}>
        <span lang="ko" aria-hidden="true" className="text-2xl font-black text-blue-600 dark:text-blue-400">이름</span>
        <span>
          <span className="block font-black">{t("koreanName.title")}</span>
          <span className="mt-1 block text-sm text-slate-600 dark:text-slate-300">{t("koreanName.teaser")}</span>
        </span>
      </Link>

      <KoreaBanner />
    </div>
  );
}

function ProductPreview() {
  const { t } = useTranslation();
  return (
    <div className="relative hidden lg:block" aria-hidden="true">
      <div className="rounded-3xl border border-white/10 bg-slate-900 p-6 shadow-2xl shadow-black/40">
        <p className="text-[11px] font-black uppercase tracking-[0.2em] text-slate-400">{t("home.preview.label")}</p>
        <p lang="ko" className="mt-5 text-center text-5xl font-black tracking-tight">감사합니다</p>
        <p className="mt-2 text-center text-sm text-slate-400">gamsahamnida</p>
        <p className="mt-4 text-center text-xl font-black text-brand-400">{t("home.preview.meaning")}</p>
        <div className="mt-6 grid grid-cols-2 gap-2 text-sm font-black">
          <span className="rounded-xl border border-white/10 py-2.5 text-center text-slate-300">{t("home.preview.again")}</span>
          <span className="rounded-xl bg-brand-500 py-2.5 text-center text-white">{t("home.preview.know")}</span>
        </div>
      </div>
      <div className="relative -mt-3 ml-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-800 p-4 shadow-xl shadow-black/30">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/10 text-brand-400">
          <Icon name="topik" className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-black">{t("home.preview.examLabel")}</p>
          <p className="text-xs text-slate-400">{t("home.preview.examMeta")}</p>
        </div>
      </div>
      <Hangi size={84} mood="cheer" className="pointer-events-none absolute -right-6 -top-12" />
    </div>
  );
}

function SectionTile({ section, text }) {
  const { t } = useTranslation();
  return (
    <Link to={section.to} className={`${card} group block p-5 transition hover:border-slate-300 dark:hover:border-slate-700`}>
      <p className="text-2xl font-black text-brand-600 dark:text-brand-400" lang="ko">{section.ko}</p>
      <p className="mt-1 text-lg font-black">{t(`home.section.${section.key}.title`)}</p>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{text}</p>
    </Link>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
      <p className="text-xl font-black tabular-nums">{value}</p>
      <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">{label}</p>
    </div>
  );
}

function KoreaBanner() {
  const { t } = useTranslation();
  return (
    <Link to="/korea" className={`${card} flex items-center gap-4 p-5 transition hover:border-slate-300 dark:hover:border-slate-700 md:p-6`}>
      <div className="min-w-0 flex-1">
        <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-600 dark:text-brand-400">{t("korea.eyebrow")}</p>
        <p className="mt-1 text-xl font-black md:text-2xl">{t("korea.homeTitle")}</p>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{t("korea.homeText")}</p>
      </div>
      <span className="hidden shrink-0 items-center gap-1 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-black text-white dark:bg-white dark:text-slate-900 sm:inline-flex">
        {t("korea.homeButton")}
        <Icon name="arrowRight" className="h-4 w-4" />
      </span>
    </Link>
  );
}
