import { useEffect, useMemo, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Hangi from "../components/Hangi";
import PageLoader from "../components/PageLoader";
import { DAILY_COUNT, NEW_YEAR_PHRASE, NEW_YEAR_WORDS } from "../data/newYear";
import { useNewYear } from "../lib/newYear";
import { useSeason, useSeasonReady } from "../lib/season";
import { speakKorean } from "../lib/speech";

const COPY = {
  uz: {
    title: "Yangi yil so'zlari",
    lead: "20 ta so'z, kuniga 5 tadan. Hammasini o'rgansangiz, yangi yil nishonini olasiz.",
    today: "Bugungi so'zlar",
    hint: "Tarjimani ko'rish uchun kartani bosing",
    start: "Testni boshlash",
    learned: "O'rganildi",
    dayDone: "Bugungi vazifa bajarildi. Qolganlari ertaga!",
    allDone: "Siz hammasini o'rgandingiz! Yangi yil nishoni sizniki.",
    badge: "Yangi yil nishoni",
    question: "Bu so'z nimani anglatadi?",
    right: "To'g'ri!",
    wrong: "Noto'g'ri. To'g'ri javob:",
    next: "Keyingi",
    finish: "Tugatish",
    again: "Qolgan so'zlarni takrorlash",
    phrase: "Tabrik",
    all: "Barcha so'zlar",
    listen: "Eshitish",
    note: "Natija shu qurilmada saqlanadi.",
    back: "Bosh sahifa",
    close: "Yopish",
  },
  en: {
    title: "New Year words",
    lead: "20 words, 5 a day. Learn them all to earn the New Year badge.",
    today: "Today's words",
    hint: "Tap a card to see the translation",
    start: "Start the test",
    learned: "Learned",
    dayDone: "Today's task is done. The rest is for tomorrow!",
    allDone: "You learned them all! The New Year badge is yours.",
    badge: "New Year badge",
    question: "What does this word mean?",
    right: "Correct!",
    wrong: "Not quite. The answer is:",
    next: "Next",
    finish: "Finish",
    again: "Repeat the remaining words",
    phrase: "Greeting",
    all: "All words",
    listen: "Listen",
    note: "Your progress is saved on this device.",
    back: "Home",
    close: "Close",
  },
  ru: {
    title: "Слова к Новому году",
    lead: "20 слов, по 5 в день. Выучите все, и получите новогодний значок.",
    today: "Слова на сегодня",
    hint: "Нажмите на карточку, чтобы увидеть перевод",
    start: "Начать тест",
    learned: "Выучено",
    dayDone: "Задание на сегодня выполнено. Остальное завтра!",
    allDone: "Вы выучили все слова! Новогодний значок ваш.",
    badge: "Новогодний значок",
    question: "Что означает это слово?",
    right: "Верно!",
    wrong: "Неверно. Правильный ответ:",
    next: "Дальше",
    finish: "Завершить",
    again: "Повторить оставшиеся слова",
    phrase: "Поздравление",
    all: "Все слова",
    listen: "Слушать",
    note: "Прогресс сохраняется на этом устройстве.",
    back: "Главная",
    close: "Закрыть",
  },
};

const WORDS = Object.fromEntries(NEW_YEAR_WORDS.map((word) => [word.id, word]));
const card = "rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900";
const upcomingYear = (now = new Date()) => (now.getMonth() === 0 ? now.getFullYear() : now.getFullYear() + 1);
const speak = (text) => Promise.resolve(speakKorean(text)).catch(() => {});

function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQuiz(ids) {
  return {
    index: 0,
    picked: null,
    queue: shuffle(ids).map((id) => ({
      id,
      options: shuffle([id, ...shuffle(NEW_YEAR_WORDS.filter((word) => word.id !== id)).slice(0, 3).map((word) => word.id)]),
    })),
  };
}

function Speaker({ text, label }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={(event) => {
        event.stopPropagation();
        speak(text);
      }}
      className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-slate-100 text-lg hover:bg-gold-200 dark:bg-white/10 dark:hover:bg-white/20"
    >
      🔊
    </button>
  );
}

export default function NewYearPage() {
  const { i18n } = useTranslation();
  const lang = ["uz", "en", "ru"].includes(String(i18n.language).slice(0, 2)) ? String(i18n.language).slice(0, 2) : "uz";
  const c = COPY[lang];
  const season = useSeason();
  const ready = useSeasonReady();
  const ny = useNewYear();
  const [flipped, setFlipped] = useState({});
  const [quiz, setQuiz] = useState(null);
  const { startDay } = ny;

  useEffect(() => {
    startDay();
  }, [startDay]);

  const batch = useMemo(() => ny.batch.map((id) => WORDS[id]).filter(Boolean), [ny.batch]);

  if (!season) return ready ? <Navigate to="/" replace /> : <PageLoader />;

  const current = quiz && quiz.index < quiz.queue.length ? quiz.queue[quiz.index] : null;
  const answered = quiz?.picked != null;

  function choose(id) {
    if (!quiz || answered) return;
    if (id === current.id) ny.markLearned(id);
    setQuiz({ ...quiz, picked: id });
  }

  function advance() {
    setQuiz({ ...quiz, index: quiz.index + 1, picked: null });
  }

  const finished = quiz && quiz.index >= quiz.queue.length;

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <section className="relative overflow-hidden rounded-3xl bg-slate-950 p-6 text-white ring-1 ring-slate-800 md:p-10">
        <div className="relative z-10 max-w-xl">
          <p className="text-sm font-black uppercase tracking-widest text-gold-400">{upcomingYear()} · 새해</p>
          <h1 className="mt-2 text-3xl font-black md:text-4xl">{c.title}</h1>
          <p className="mt-3 text-slate-300">{c.lead}</p>
          <div className="mt-5" role="progressbar" aria-valuemin={0} aria-valuemax={ny.total} aria-valuenow={ny.learned}>
            <div className="h-3 overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-gold-400 transition-all" style={{ width: `${(ny.learned / ny.total) * 100}%` }} />
            </div>
            <p className="mt-2 text-sm font-bold text-slate-300">
              {c.learned}: {ny.learned}/{ny.total}
            </p>
          </div>
        </div>
        <Hangi size={150} mood={ny.complete ? "cheer" : "happy"} className="ny-float pointer-events-none absolute -bottom-3 right-3 hidden opacity-95 sm:block md:h-[200px] md:w-[200px]" />
      </section>

      {ny.complete && (
        <section className="flex items-center gap-4 rounded-3xl border border-gold-500/40 bg-gold-200/10 p-5">
          <span className="text-5xl" aria-hidden="true">🎆</span>
          <div>
            <p className="text-lg font-black text-gold-400">{c.badge}</p>
            <p className="text-slate-600 dark:text-slate-300">{c.allDone}</p>
          </div>
        </section>
      )}

      <section className={`${card} p-5 md:p-6`}>
        <p className="text-sm font-bold text-gold-600 dark:text-gold-400">{c.phrase}</p>
        <div className="mt-2 flex items-start justify-between gap-3">
          <div>
            <p className="text-2xl font-black md:text-3xl">{NEW_YEAR_PHRASE.ko}</p>
            <p className="mt-1 text-slate-500 dark:text-slate-400">{NEW_YEAR_PHRASE.rom}</p>
            <p className="mt-2 font-semibold">{NEW_YEAR_PHRASE[lang]}</p>
          </div>
          <Speaker text={NEW_YEAR_PHRASE.ko} label={c.listen} />
        </div>
      </section>

      {!ny.complete && !quiz && (
        <section className={`${card} p-5 md:p-6`}>
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="text-xl font-black">{c.today}</h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">{c.hint}</p>
          </div>
          {ny.dayDone ? (
            <p className="mt-4 rounded-2xl bg-emerald-500/10 p-4 font-bold text-emerald-600 dark:text-emerald-400">{c.dayDone}</p>
          ) : (
            <>
              <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {batch.map((word) => {
                  const open = flipped[word.id];
                  return (
                    <li key={word.id} className="relative">
                      <button
                        type="button"
                        aria-pressed={Boolean(open)}
                        onClick={() => setFlipped((state) => ({ ...state, [word.id]: !state[word.id] }))}
                        className="flex min-h-[7.5rem] w-full flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4 pr-14 text-left transition hover:border-gold-500 dark:border-white/10 dark:bg-white/5"
                      >
                        <span className="text-2xl font-black">{word.ko}</span>
                        <span className="mt-2 block">
                          <span className="block text-sm text-slate-500 dark:text-slate-400">{word.rom}</span>
                          {open ? (
                            <span className="block text-lg font-bold text-gold-600 dark:text-gold-400">{word[lang]}</span>
                          ) : (
                            <span aria-hidden="true" className="block text-lg font-bold text-slate-400 dark:text-slate-500">· · ·</span>
                          )}
                        </span>
                      </button>
                      <span className="absolute right-3 top-3">
                        <Speaker text={word.ko} label={c.listen} />
                      </span>
                    </li>
                  );
                })}
              </ul>
              <button type="button" onClick={() => setQuiz(buildQuiz(ny.pending))} className="action-btn mt-5 bg-gold-400 text-slate-950 hover:bg-gold-300">
                {c.start}
              </button>
            </>
          )}
        </section>
      )}

      {quiz && current && (
        <section className={`${card} p-5 md:p-6`} aria-live="polite">
          <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
            {quiz.index + 1}/{quiz.queue.length} · {c.question}
          </p>
          <div className="mt-3 flex items-center gap-3">
            <p className="text-4xl font-black">{WORDS[current.id].ko}</p>
            <Speaker text={WORDS[current.id].ko} label={c.listen} />
          </div>
          <p className="mt-1 text-slate-500 dark:text-slate-400">{WORDS[current.id].rom}</p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {current.options.map((id) => {
              const right = id === current.id;
              const picked = quiz.picked === id;
              const tone = !answered
                ? "border-slate-200 hover:border-gold-500 dark:border-white/10"
                : right
                  ? "border-emerald-500 bg-emerald-500/10"
                  : picked
                    ? "border-rose-500 bg-rose-500/10"
                    : "border-slate-200 opacity-60 dark:border-white/10";
              return (
                <li key={id}>
                  <button type="button" disabled={answered} onClick={() => choose(id)} className={`w-full rounded-2xl border p-4 text-left text-lg font-bold transition ${tone}`}>
                    {WORDS[id][lang]}
                  </button>
                </li>
              );
            })}
          </ul>
          {answered && (
            <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
              <p className={`font-black ${quiz.picked === current.id ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400"}`}>
                {quiz.picked === current.id ? c.right : `${c.wrong} ${WORDS[current.id][lang]}`}
              </p>
              <button type="button" onClick={advance} className="action-btn bg-gold-400 text-slate-950 hover:bg-gold-300">
                {quiz.index + 1 >= quiz.queue.length ? c.finish : c.next}
              </button>
            </div>
          )}
        </section>
      )}

      {finished && (
        <section className={`${card} p-5 md:p-6`}>
          <p className="text-lg font-black">{ny.complete ? c.allDone : ny.dayDone ? c.dayDone : `${c.learned}: ${ny.learned}/${ny.total}`}</p>
          <div className="mt-4 flex flex-wrap gap-3">
            {!ny.dayDone && (
              <button type="button" onClick={() => setQuiz(buildQuiz(ny.pending))} className="action-btn bg-gold-400 text-slate-950 hover:bg-gold-300">
                {c.again}
              </button>
            )}
            <button type="button" onClick={() => setQuiz(null)} className="action-btn bg-slate-100 text-slate-900 dark:bg-white/10 dark:text-white">
              {c.close}
            </button>
          </div>
        </section>
      )}

      <section className={`${card} p-5 md:p-6`}>
        <h2 className="text-xl font-black">{c.all}</h2>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {NEW_YEAR_WORDS.map((word) => (
            <li key={word.id} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-100 px-4 py-3 dark:border-white/5">
              <span>
                <span className="text-lg font-black">{word.ko}</span>
                <span className="ml-2 text-sm text-slate-500 dark:text-slate-400">{word.rom}</span>
                <span className="block text-sm font-semibold">{word[lang]}</span>
              </span>
              {ny.learnedIds.includes(word.id) && <span className="text-lg font-black text-emerald-500" aria-label={c.learned}>✓</span>}
              <Speaker text={word.ko} label={c.listen} />
            </li>
          ))}
        </ul>
        <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
          {c.note} · {DAILY_COUNT}/{lang === "ru" ? "день" : lang === "en" ? "day" : "kun"}
        </p>
        <Link to="/" className="mt-4 inline-block text-sm font-bold underline">
          {c.back}
        </Link>
      </section>
    </div>
  );
}
