import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { NEW_YEAR_PHRASE } from "../data/newYear";
import { daysToNewYear, newYearSummary } from "../lib/newYear";
import { speakKorean } from "../lib/speech";
import Hangi from "./Hangi";

const COPY = {
  uz: { days: "Yangi yilgacha", unit: "kun", today: "Bugun Yangi yil!", january: "Yangi yil muborak!", open: "Yangi yil so'zlari", learned: "o'rganildi", listen: "Eshitish" },
  en: { days: "Until the New Year", unit: "days", today: "It's New Year today!", january: "Happy New Year!", open: "New Year words", learned: "learned", listen: "Listen" },
  ru: { days: "До Нового года", unit: "дн.", today: "Сегодня Новый год!", january: "С Новым годом!", open: "Слова к Новому году", learned: "выучено", listen: "Слушать" },
};

function readLearned() {
  try {
    const saved = JSON.parse(localStorage.getItem("k-talim:newyear") || "null");
    return newYearSummary({ learned: saved?.learned || {}, batches: saved?.batches || {} });
  } catch {
    return newYearSummary({ learned: {}, batches: {} });
  }
}

export default function NewYearCard() {
  const { i18n } = useTranslation();
  const code = String(i18n.language).slice(0, 2);
  const lang = COPY[code] ? code : "uz";
  const c = COPY[lang];
  const now = new Date();
  const days = daysToNewYear(now);
  const january = now.getMonth() === 0;
  const progress = readLearned();

  return (
    <section className="relative overflow-hidden rounded-3xl border border-gold-500/30 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-5 text-white md:p-7">
      <div className="relative z-10 grid gap-4 sm:grid-cols-[auto_1fr_auto] sm:items-center">
        <div className="text-center sm:text-left">
          {days > 0 && !january ? (
            <>
              <p className="text-xs font-black uppercase tracking-widest text-gold-400">{c.days}</p>
              <p className="mt-1 text-5xl font-black tabular-nums text-gold-300">
                {days} <span className="text-lg font-bold">{c.unit}</span>
              </p>
            </>
          ) : (
            <p className="text-2xl font-black text-gold-300">{days === 0 ? c.today : c.january}</p>
          )}
        </div>
        <div>
          <p className="text-xl font-black md:text-2xl">{NEW_YEAR_PHRASE.ko}</p>
          <p className="text-sm text-slate-300">{NEW_YEAR_PHRASE.rom}</p>
          <p className="mt-1 text-sm font-semibold text-slate-100">{NEW_YEAR_PHRASE[lang]}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            <Link to="/newyear" className="action-btn bg-gold-400 !px-4 !py-2 text-slate-950 hover:bg-gold-300">
              {c.open} · {progress.learned}/{progress.total} {c.learned}
            </Link>
            <button
              type="button"
              aria-label={c.listen}
              onClick={() => Promise.resolve(speakKorean(NEW_YEAR_PHRASE.ko)).catch(() => {})}
              className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-lg hover:bg-white/20"
            >
              🔊
            </button>
          </div>
        </div>
        <Hangi size={96} mood="cheer" className="ny-float hidden shrink-0 sm:block" />
      </div>
    </section>
  );
}
