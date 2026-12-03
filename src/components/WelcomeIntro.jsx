import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { setPreference } from "../store";
import Hangi from "./Hangi";
import Icon from "./Icon";

const SLIDES = [
  { key: "s1", mood: "cheer" },
  { key: "s2", icon: "repeat" },
  { key: "s3", icon: "topik" },
  { key: "s4", mood: "happy", icon: "flame" },
];

export default function WelcomeIntro() {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];
  const last = index === SLIDES.length - 1;

  useEffect(() => {
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, []);

  const close = (to) => {
    dispatch(setPreference({ key: "introSeen", value: true }));
    if (to) navigate(to);
  };

  return createPortal(
    <div className="fixed inset-0 z-[80] flex flex-col bg-slate-950 text-white" role="dialog" aria-modal="true" aria-labelledby="intro-title">
      <div className="flex justify-end p-4">
        <button type="button" onClick={() => close()} className="min-h-[2.75rem] rounded-xl px-4 text-sm font-bold text-slate-400 hover:text-white">
          {t("intro.skip")}
        </button>
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col items-center justify-center px-6 text-center">
        <div className="grid h-48 place-items-center">
          {slide.mood ? (
            <div className="relative">
              <Hangi size={170} mood={slide.mood} />
              {slide.icon && (
                <span className="absolute -right-2 top-4 grid h-12 w-12 place-items-center rounded-2xl bg-amber-400/15 text-amber-300">
                  <Icon name={slide.icon} filled className="h-6 w-6" />
                </span>
              )}
            </div>
          ) : (
            <span className="grid h-32 w-32 place-items-center rounded-[2rem] bg-slate-900 text-brand-400 ring-1 ring-slate-800">
              <Icon name={slide.icon} className="h-14 w-14" strokeWidth={1.6} />
            </span>
          )}
        </div>
        <h1 id="intro-title" className="mt-8 text-3xl font-black leading-tight">{t(`intro.${slide.key}.title`)}</h1>
        <p className="mt-3 text-base leading-7 text-slate-300">{t(`intro.${slide.key}.text`)}</p>
      </div>
      <div className="mx-auto w-full max-w-md px-6 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
        <div className="mb-6 flex justify-center gap-2" aria-hidden="true">
          {SLIDES.map((item, dot) => (
            <span key={item.key} className={`h-2 rounded-full transition-all ${dot === index ? "w-6 bg-brand-500" : "w-2 bg-slate-700"}`} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => (last ? close("/topic/1") : setIndex(index + 1))}
          className="flex min-h-[3.5rem] w-full items-center justify-center gap-2 rounded-2xl bg-brand-500 text-base font-black text-white transition hover:bg-brand-600"
        >
          {last ? t("intro.start") : t("intro.next")}
          <Icon name="arrowRight" strokeWidth={2.5} />
        </button>
      </div>
    </div>,
    document.body,
  );
}
