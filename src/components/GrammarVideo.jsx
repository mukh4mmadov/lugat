import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { grammarVideo } from "../data/grammarVideos";
import Icon from "./Icon";

const clock = (seconds) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

export default function GrammarVideo({ pointId }) {
  const { t, i18n } = useTranslation();
  const video = grammarVideo(pointId);
  const ref = useRef(null);
  const [subtitles, setSubtitles] = useState(true);
  const [time, setTime] = useState(0);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    const apply = () => {
      const track = element.textTracks?.[0];
      if (track) track.mode = subtitles ? "showing" : "hidden";
    };
    apply();
    element.textTracks?.addEventListener?.("addtrack", apply);
    return () => element.textTracks?.removeEventListener?.("addtrack", apply);
  }, [subtitles]);

  if (!video) return null;

  const jump = (start) => {
    const element = ref.current;
    if (!element) return;
    element.currentTime = start;
    element.play().catch(() => {});
  };
  const currentChapter = video.chapters.findLast((chapter) => time >= chapter.start) || video.chapters[0];

  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900" aria-labelledby="grammar-video-title">
      <div className="flex flex-wrap items-center gap-2 px-4 pb-3 pt-4 md:px-5">
        <Icon name="play" filled className="h-5 w-5 text-brand-500" />
        <h2 id="grammar-video-title" className="text-lg font-black">{t("grammarVideo.title")}</h2>
        <span className="rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-black text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">BETA</span>
        <span className="ml-auto text-sm font-bold text-slate-500 dark:text-slate-400">{t("grammarVideo.minutes", { count: Math.round(video.seconds / 60) })}</span>
      </div>
      <video
        ref={ref}
        className="aspect-video w-full bg-black"
        controls
        playsInline
        preload="metadata"
        crossOrigin="anonymous"
        poster={video.poster}
        onTimeUpdate={(event) => setTime(event.currentTarget.currentTime)}
      >
        <source src={video.src} type="video/mp4" />
        <track kind="subtitles" srcLang="uz" label="O'zbekcha" src={video.subtitles} default />
      </video>
      <div className="space-y-3 p-4 md:p-5">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubtitles((value) => !value)}
            aria-pressed={subtitles}
            className={`inline-flex min-h-[2.5rem] items-center gap-2 rounded-xl border px-3 text-sm font-black transition ${subtitles ? "border-slate-900 bg-slate-900 text-white dark:border-white dark:bg-white dark:text-slate-900" : "border-slate-300 dark:border-slate-700"}`}
          >
            CC · {subtitles ? t("grammarVideo.subtitlesOn") : t("grammarVideo.subtitlesOff")}
          </button>
          {!i18n.language.startsWith("uz") && <span className="text-xs font-bold text-slate-500 dark:text-slate-400">{t("grammarVideo.uzOnly")}</span>}
        </div>
        <details className="group rounded-2xl border border-slate-200 dark:border-slate-800">
          <summary className="flex min-h-[2.75rem] cursor-pointer list-none items-center justify-between gap-2 px-4 text-sm font-black">
            <span className="min-w-0 truncate">{t("grammarVideo.chapters")} · <span className="font-bold text-slate-500 dark:text-slate-400">{currentChapter.title}</span></span>
            <Icon name="chevronDown" className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
          </summary>
          <ol className="grid gap-1 px-2 pb-2 sm:grid-cols-2">
            {video.chapters.map((chapter) => {
              const active = chapter === currentChapter;
              return (
                <li key={chapter.start}>
                  <button
                    type="button"
                    onClick={() => jump(chapter.start)}
                    className={`flex min-h-[2.5rem] w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-bold transition ${active ? "bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300" : "hover:bg-slate-100 dark:hover:bg-slate-800"}`}
                  >
                    <span className="w-10 shrink-0 tabular-nums text-xs text-slate-500 dark:text-slate-400">{clock(chapter.start)}</span>
                    <span className="min-w-0 break-words">{chapter.title}</span>
                  </button>
                </li>
              );
            })}
          </ol>
        </details>
      </div>
    </section>
  );
}
