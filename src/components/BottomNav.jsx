import { NavLink, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import { selectReviewCount } from "../store";
import Icon from "./Icon";

const itemClass = (active) =>
  `relative flex min-h-[3.25rem] flex-1 flex-col items-center justify-center gap-1 text-[11px] transition ${
    active ? "font-bold text-brand-600 dark:text-brand-400" : "font-semibold text-slate-500 dark:text-slate-400"
  }`;

const count = (value) => (value > 99 ? "99+" : value);

export default function BottomNav({ onMenu, badge = 0 }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const due = useSelector(selectReviewCount);
  const items = [
    ["/", "home", t("nav.home"), (path) => path === "/"],
    ["/study", "book", t("nav.study"), (path) => /^\/(study|topic|units|courses|review|words|grammar|stories|guides|favorites|difficult|weak-words|flashcards|practice)/.test(path), due],
    ["/topik", "topik", "TOPIK", (path) => path.startsWith("/topik")],
    ["/speaking", "mic", t("nav.speaking"), (path) => path.startsWith("/speaking")],
  ];

  return (
    <nav
      aria-label={t("nav.mainNavigation")}
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/95 md:hidden"
    >
      <div className="mx-auto flex max-w-md items-stretch px-1">
        {items.map(([to, icon, label, isActive, number]) => (
          <NavLink key={to} to={to} className={() => itemClass(isActive(pathname))} aria-current={isActive(pathname) ? "page" : undefined}>
            <Icon name={icon} className="h-6 w-6" />
            <span className="max-w-full truncate">{label}</span>
            {number > 0 && (
              <span className="absolute left-1/2 top-1 ml-1.5 min-w-[1.1rem] rounded-full bg-brand-500 px-1 text-center text-[10px] font-black leading-[1.1rem] text-white">
                {count(number)}
              </span>
            )}
          </NavLink>
        ))}
        <button type="button" onClick={onMenu} className={itemClass(false)}>
          <Icon name="menu" className="h-6 w-6" />
          <span>{t("nav.menu")}</span>
          {badge > 0 && <span className="absolute left-1/2 top-2 ml-2 h-2.5 w-2.5 rounded-full bg-brand-500 ring-2 ring-white dark:ring-slate-950" aria-hidden="true" />}
        </button>
      </div>
    </nav>
  );
}
