import {
  Link,
  NavLink,
  Outlet,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { m as motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { Suspense, useEffect, useLayoutEffect, useState, useRef } from "react";
import PageLoader from "./PageLoader";
import VoiceNotice from "./VoiceNotice";
import AnnouncementBanner from "./AnnouncementBanner";
import Garland from "./Garland";
import SnowFall from "./SnowFall";
import { useSeason } from "../lib/season";
import UserMessages from "./UserMessages";
import PremiumExpiryBanner from "./PremiumExpiryBanner";
import BottomNav from "./BottomNav";
import Icon from "./Icon";
import { setLastPlace, setPremiumUntil, setTheme } from "../store";
import LevelChip from "./LevelChip";
import XpCelebrations from "./XpCelebrations";
import LanguageSelector from "./LanguageSelector";
import AdminBell from "./AdminBell";
import UserBell from "./UserBell";
import AIChatWidget from "./AIChatWidget";
import { TopikExamProvider } from "../context/TopikExamContext";
import { useAuth } from "../hooks/useAuth";
import { supabase } from "../lib/supabase";
import InstallAppButton from "./InstallAppButton";
import { useStudyTimer } from "../hooks/useStudyTimer";
import { formatDate } from "../lib/dates";
import { premiumUntil } from "../lib/premium";
import { syncReferral } from "../lib/growth";
import { LAST_ROUTE_KEY, UNREAD_EVENT } from "../lib/feedback";


export default function Layout() {
  const season = useSeason();
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useSelector((state) => state.progress.theme);
  const nextTheme = theme === "dark" ? "light" : "dark";
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("k-dark", theme === "dark");
    return () => document.documentElement.classList.remove("k-dark");
  }, [theme]);
  const [isChangingLanguage, setIsChangingLanguage] = useState(false);
  const [displayLang, setDisplayLang] = useState(i18n.language);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [moreMenuOpen, setMoreMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(() => navigator.onLine);
  const userMenuRef = useRef(null);
  const moreMenuRef = useRef(null);

  const { user, profile, signOut } = useAuth();
  const premiumDate = premiumUntil(user);
  useEffect(() => {
    dispatch(setPremiumUntil(premiumDate));
  }, [dispatch, premiumDate]);
  useStudyTimer(location.pathname);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user?.id) syncReferral(user.id);
  }, [user?.id]);

  const userId = user?.id;
  useEffect(() => {
    let cancelled = false;
    setIsAdmin(false);
    if (!userId) return undefined;
    supabase
      .rpc("is_feedback_admin")
      .then(({ data }) => {
        if (!cancelled) setIsAdmin(data === true);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [userId]);

  const [unread, setUnread] = useState({ user: 0, admin: 0 });

  useEffect(() => {
    let cancelled = false;
    setUnread({ user: 0, admin: 0 });
    if (!userId) return undefined;
    const count = (query) => query.then(({ count: total }) => total || 0, () => 0);
    const refresh = async () => {
      const [mine, team] = await Promise.all([
        count(supabase.from("feedback_tickets").select("id", { count: "exact", head: true }).eq("user_id", userId).eq("user_unread", true)),
        isAdmin ? count(supabase.from("feedback_tickets").select("id", { count: "exact", head: true }).eq("admin_unread", true)) : 0,
      ]);
      if (!cancelled) setUnread({ user: mine, admin: team });
    };
    refresh();
    window.addEventListener(UNREAD_EVENT, refresh);
    window.addEventListener("focus", refresh);
    return () => {
      cancelled = true;
      window.removeEventListener(UNREAD_EVENT, refresh);
      window.removeEventListener("focus", refresh);
    };
  }, [userId, isAdmin]);

  const lastPlace = useSelector((state) => state.progress.lastPlace);
  useEffect(() => {
    const path = location.pathname;
    if (!/^\/(study\/\d+|lesson\/\d+\/\w+|topik\/(?!result)[^/]+)$/.test(path)) return;
    if (lastPlace?.path === path) return;
    dispatch(setLastPlace({ path, at: Date.now() }));
  }, [location.pathname, lastPlace?.path, dispatch]);

  useEffect(() => {
    if (/^\/(feedback|admin|login|register|auth)/.test(location.pathname)) return;
    try {
      window.sessionStorage.setItem(LAST_ROUTE_KEY, location.pathname);
    } catch {
    }
  }, [location.pathname]);

  useEffect(() => {
    const updateOnlineStatus = () => setIsOnline(navigator.onLine);
    window.addEventListener("online", updateOnlineStatus);
    window.addEventListener("offline", updateOnlineStatus);
    return () => {
      window.removeEventListener("online", updateOnlineStatus);
      window.removeEventListener("offline", updateOnlineStatus);
    };
  }, []);


  const primaryNavItems = [
    ["/", t("nav.home")],
    ["/courses", t("nav.courses")],
    ["/topik", t("nav.topik")],
    ["/speaking", t("nav.speaking")],
    ["/korea", t("nav.korea")],
    ["/search", t("nav.search")],
  ];

  const navRef = useRef(null);
  const measureRef = useRef(null);
  const [visibleCount, setVisibleCount] = useState(primaryNavItems.length);
  const navLabels = primaryNavItems.map(([, label]) => label).join("|");
  useLayoutEffect(() => {
    const nav = navRef.current;
    const measure = measureRef.current;
    if (!nav || !measure) return undefined;
    const fit = () => {
      const available = nav.clientWidth;
      if (!available) return;
      const gap = parseFloat(getComputedStyle(nav).columnGap) || 0;
      const widths = [...measure.children].map((child) => child.getBoundingClientRect().width);
      const more = widths.pop() || 0;
      let used = more;
      let count = 0;
      for (const width of widths) {
        if (used + gap + width > available) break;
        used += gap + width;
        count += 1;
      }
      setVisibleCount(count);
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(nav);
    document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [navLabels]);
  const overflowNavItems = primaryNavItems.slice(visibleCount);

  const navGroups = [
    {
      key: "learn",
      items: [
        ["/study", t("nav.study"), "cards"],
        ["/grammar", t("grammar.title"), "grammar"],
        ["/stories", t("stories.title"), "bookOpen"],
        ["/guides", t("guides.title"), "compass"],
        ["/review", t("nav.review"), "repeat"],
        ["/favorites", t("nav.favorites"), "star"],
        ["/difficult", t("nav.difficult"), "puzzle"],
        ["/weak-words", t("library.weakWords"), "target"],
      ],
    },
    {
      key: "progress",
      items: [
        ["/stats", t("nav.stats"), "chart"],
        ["/leaderboard", t("leaderboard.title"), "trophy"],
        ["/achievements", t("nav.achievements"), "medal"],
      ],
    },
    {
      key: "other",
      items: [
        ["/premium", "Premium", "gem"],
        ["/feedback", t("nav.feedback"), "mail", unread.user],
        ["/settings", t("nav.settings"), "settings"],
        ["/future-updates", t("nav.futureUpdates"), "rocket"],
        ...(isAdmin ? [["/admin", t("admin.title"), "tool", unread.admin]] : []),
      ],
    },
  ];
  const primaryIcons = { "/": "home", "/courses": "book", "/topik": "topik", "/speaking": "mic", "/korea": "globe", "/search": "search" };

  const unreadTotal = unread.user + unread.admin;
  const badge = (count) =>
    count > 0 ? (
      <span className="ml-2 inline-grid min-w-5 place-items-center rounded-full bg-rose-500 px-1.5 text-[11px] font-black leading-5 text-white">
        {count > 99 ? "99+" : count}
      </span>
    ) : null;

  const prefersReducedMotion =
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false;


  useEffect(() => {
    if (i18n.language !== displayLang) {
      setIsChangingLanguage(true);

      const transitionDuration = prefersReducedMotion ? 200 : 500;
      setTimeout(() => {
        setDisplayLang(i18n.language);
        setIsChangingLanguage(false);
      }, transitionDuration);
    }
  }, [i18n.language, displayLang, prefersReducedMotion]);

  const transitionConfig = prefersReducedMotion
    ? { duration: 0.2, ease: "linear" }
    : {
        duration: 0.5,
        ease: [0.25, 0.1, 0.25, 1],
      };

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
        setUserMenuOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target)) {
        setMoreMenuOpen(false);
      }
    };

    if (userMenuOpen || moreMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [userMenuOpen, moreMenuOpen]);

  const handleSignOut = async () => {
    await signOut();
    setUserMenuOpen(false);
    navigate("/login");
  };

  return (
    <TopikExamProvider>
    <div className={theme === "dark" ? "dark" : ""}>
      <main className="min-h-screen overflow-x-clip bg-slate-50 text-slate-950 transition-colors dark:bg-slate-950 dark:text-white">
        <a href="#page-content" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[90] focus:rounded-xl focus:bg-brand-600 focus:px-4 focus:py-2 focus:font-black focus:text-white">
          {t("a11y.skipToContent")}
        </a>
        {!isOnline && (
          <div
            role="alert"
            className="relative z-50 flex flex-wrap items-center justify-center gap-3 bg-amber-100 px-4 py-2 text-center text-sm font-bold text-amber-950 dark:bg-amber-400/20 dark:text-amber-100"
          >
            <span>{t("network.offline")}</span>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="underline"
            >
              {t("network.retry")}
            </button>
          </div>
        )}
        {season && <SnowFall />}
        <AnnouncementBanner />
        <UserMessages />
        <PremiumExpiryBanner />

        <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/90">
          {season && <Garland />}
          <div className="mx-auto flex max-w-7xl items-center gap-2 px-3 py-2.5 sm:px-4">
            <NavLink to="/" className="group flex shrink-0 items-center gap-2">
              <motion.div
                whileHover={{ rotate: -8, scale: 1.04 }}
                className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-base font-black text-white"
              >
                K
              </motion.div>
              <div className="hidden sm:block lg:hidden xl:block">
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-500">
                  {t("header.brand")}
                </p>
                <span className="text-sm font-black tracking-tight">K-TALIM</span>
              </div>
            </NavLink>

            <nav ref={navRef} className="hidden lg:flex lg:min-w-0 lg:flex-1 lg:items-center lg:justify-center lg:gap-1 xl:gap-1.5 text-xs font-semibold xl:text-sm">
              <div aria-hidden="true" className="pointer-events-none invisible absolute left-0 top-0 h-0 w-0 overflow-hidden">
                <div ref={measureRef} className="flex w-max gap-1 xl:gap-1.5">
                  {primaryNavItems.map(([to, label]) => (
                    <span key={to} className="shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 xl:px-3 xl:py-2">{label}</span>
                  ))}
                  <span className="flex shrink-0 items-center gap-1 whitespace-nowrap rounded-full border px-2.5 py-1.5 lg:px-3 lg:py-2">{t("nav.more")} ● ▼</span>
                </div>
              </div>
              {primaryNavItems.slice(0, visibleCount).map(([to, label]) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) =>
                    `whitespace-nowrap rounded-full px-2.5 py-1.5 transition xl:px-3 xl:py-2 ${isActive ? "bg-slate-950 text-white shadow-md dark:bg-white dark:text-slate-950" : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"}`
                  }
                >
                  {label}
                </NavLink>
              ))}

              <div ref={moreMenuRef}>
                <button
                  type="button"
                  onClick={() => setMoreMenuOpen(!moreMenuOpen)}
                  aria-expanded={moreMenuOpen}
                  aria-haspopup="true"
                  className="flex items-center gap-1 rounded-full border border-slate-200 bg-white/60 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-white transition lg:px-3 lg:py-2 dark:border-white/10 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
                >
                  <span>{t("nav.more")}</span>
                  {unreadTotal > 0 && <span aria-hidden="true" className="h-2 w-2 rounded-full bg-rose-500" />}
                  <motion.span
                    animate={{ rotate: moreMenuOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-slate-500 dark:text-slate-400"
                  >
                    ▼
                  </motion.span>
                </button>

                <AnimatePresence>
                  {moreMenuOpen && (
                    <div className="pointer-events-none absolute inset-x-0 top-full z-50 flex justify-center px-4 pt-2">
                      <motion.div
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.18 }}
                        className="pointer-events-auto grid max-h-[calc(100vh-6rem)] w-full max-w-3xl grid-cols-3 gap-4 overflow-y-auto overscroll-contain rounded-3xl border border-slate-200/60 bg-white/95 p-4 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95"
                      >
                        {[
                          ...(overflowNavItems.length ? [{ key: "main", items: overflowNavItems.map(([to, label]) => [to, label, primaryIcons[to]]) }] : []),
                          ...navGroups,
                        ].map((group) => (
                          <div key={group.key}>
                            <p className="px-3 pb-1.5 text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{t(`nav.group.${group.key}`)}</p>
                            <div className="space-y-0.5">
                              {group.items.map(([to, label, icon, count]) => (
                                <NavLink
                                  key={to}
                                  to={to}
                                  state={to === "/feedback" ? { from: location.pathname } : undefined}
                                  onClick={() => setMoreMenuOpen(false)}
                                  className={({ isActive }) =>
                                    `flex items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                                      isActive
                                        ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                                        : "text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10"
                                    }`
                                  }
                                >
                                  <Icon name={icon} className="h-5 w-5 shrink-0 opacity-80" />
                                  <span className="min-w-0 flex-1 truncate">{label}</span>
                                  {badge(count)}
                                </NavLink>
                              ))}
                            </div>
                          </div>
                        ))}
                      </motion.div>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </nav>

            <div className="ml-auto flex shrink-0 items-center gap-1.5">
              {isAdmin ? <AdminBell /> : <UserBell />}
              {user && <span className="lg:hidden xl:block"><LevelChip /></span>}
              <LanguageSelector />
              <InstallAppButton className="hidden 2xl:block" />

              {!user ? (
                <NavLink
                  to="/login"
                  className="hidden rounded-full border border-slate-200 bg-white/70 px-3 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white sm:block lg:px-4 lg:py-2 lg:text-sm"
                >
                  {t("nav.login")}
                </NavLink>
              ) : (
                <div className="relative hidden sm:block" ref={userMenuRef}>
                  <button
                    type="button"
                    onClick={() => setUserMenuOpen(!userMenuOpen)}
                    className="flex min-w-0 max-w-[48vw] lg:max-w-[9rem] 2xl:max-w-[14rem] items-center gap-2 rounded-full border border-slate-200 bg-white/70 px-2.5 py-1.5 text-xs font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white sm:max-w-none sm:px-3 lg:px-4 lg:py-2 lg:text-sm"
                  >
                    <span className="min-w-0 truncate">
                      {premiumDate && <span aria-label="Premium" className="mr-1 inline-block align-[-3px] text-amber-500"><Icon name="gem" className="h-4 w-4" /></span>}
                      {t("nav.hi")},{" "}
                      {profile?.first_name || t("common.userFallback")}
                    </span>
                    <motion.span
                      animate={{ rotate: userMenuOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                      className="text-slate-500 dark:text-slate-400"
                    >
                      ▼
                    </motion.span>
                  </button>

                  <AnimatePresence>
                    {userMenuOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scale: 0.96 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.96 }}
                        transition={{ duration: 0.2 }}
                        className="absolute right-0 top-full mt-2 w-60 overflow-hidden rounded-2xl border border-slate-200/60 bg-white/95 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/95 z-50"
                      >
                        <Link
                          to="/premium"
                          onClick={() => setUserMenuOpen(false)}
                          className="block border-b border-slate-200/60 px-4 py-3 text-sm transition hover:bg-amber-50 dark:border-white/10 dark:hover:bg-amber-400/10"
                        >
                          {premiumDate ? (
                            <>
                              <span className="block font-black text-amber-600 dark:text-amber-300">Premium</span>
                              <span className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                                {t("premium.activeUntil", { date: formatDate(premiumDate, i18n.language) })}
                              </span>
                            </>
                          ) : (
                            <span className="font-black text-amber-600 dark:text-amber-300">{t("premium.get")}</span>
                          )}
                        </Link>
                        <Link
                          to="/settings"
                          onClick={() => setUserMenuOpen(false)}
                          className="block px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-white/10"
                        >
                          {t("nav.settings")}
                        </Link>
                        <button
                          type="button"
                          onClick={handleSignOut}
                          className="w-full px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-100/80 dark:text-slate-200 dark:hover:bg-white/10 transition"
                        >
                          {t("nav.logout")}
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              <button
                type="button"
                onClick={() => dispatch(setTheme(nextTheme))}
                className="relative hidden sm:flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/70 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10"
                aria-label={theme === "dark" ? t("nav.light") : t("nav.dark")}
                title={theme === "dark" ? t("nav.light") : t("nav.dark")}
              >
                <motion.div
                  initial={false}
                  animate={{
                    rotate: theme === "dark" ? 0 : 180,
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    rotate: { duration: 0.3, ease: "easeInOut" },
                    scale: { duration: 0.2 },
                  }}
                  className="text-lg"
                >
                  <Icon name={theme === "dark" ? "moon" : "sun"} />
                </motion.div>
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={
                  mobileMenuOpen ? t("nav.closeMenu") : t("nav.openMenu")
                }
                aria-expanded={mobileMenuOpen}
                className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-slate-200 bg-white/70 font-bold text-slate-700 shadow-sm transition hover:-translate-y-0.5 dark:border-white/10 dark:bg-white/10 dark:text-white lg:hidden"
              >
                {unreadTotal > 0 && <span aria-hidden="true" className="absolute right-1.5 top-1.5 h-2.5 w-2.5 rounded-full bg-rose-500 ring-2 ring-white dark:ring-slate-900" />}
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  {mobileMenuOpen ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2.5}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </header>


        <AnimatePresence mode="wait">
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-[66] bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
            >
              <motion.div
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="absolute right-0 top-0 h-full w-80 max-w-[85vw] overflow-y-auto overscroll-contain bg-white/95 shadow-2xl backdrop-blur-xl dark:bg-slate-900/95"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between p-4 border-b border-slate-200 dark:border-white/10">
                  <span className="text-lg font-black text-slate-900 dark:text-white">
                    {t("header.menu", { defaultValue: "Menu" })}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-full p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
                <nav className="space-y-4 p-4">
                  {[
                    { key: "main", items: primaryNavItems.map(([to, label]) => [to, label, primaryIcons[to]]) },
                    ...navGroups,
                  ].map((group) => (
                    <div key={group.key}>
                      <p className="px-1 pb-1.5 text-[11px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400">{t(`nav.group.${group.key}`)}</p>
                      <div className="grid grid-cols-2 gap-2">
                        {group.items.map(([to, label, icon, count]) => (
                          <NavLink
                            key={to}
                            to={to}
                            end={to === "/"}
                            state={to === "/feedback" ? { from: location.pathname } : undefined}
                            onClick={() => setMobileMenuOpen(false)}
                            className={({ isActive }) =>
                              `relative flex min-h-[3.25rem] items-center gap-2 rounded-2xl px-3 py-2.5 text-sm font-bold leading-tight transition ${
                                isActive
                                  ? "bg-slate-950 text-white dark:bg-white dark:text-slate-950"
                                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-white/10 dark:text-slate-200 dark:hover:bg-white/20"
                              }`
                            }
                          >
                            <Icon name={icon} className="h-5 w-5 shrink-0 opacity-80" />
                            <span className="min-w-0 flex-1">{label}</span>
                            {count > 0 && <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-rose-500" aria-label={String(count)} />}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  ))}

                  <div className="pt-4 border-t border-slate-200 dark:border-white/10 mt-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <LanguageSelector />
                      <button
                        type="button"
                        onClick={() => dispatch(setTheme(nextTheme))}
                        className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white/70 px-4 py-2.5 text-sm font-bold text-slate-700 shadow-sm transition hover:bg-slate-100 dark:border-white/10 dark:bg-white/10 dark:text-white"
                      >
                        <Icon name={theme === "dark" ? "moon" : "sun"} />
                        <span>{theme === "dark" ? t("nav.light") : t("nav.dark")}</span>
                      </button>
                    </div>
                    <InstallAppButton />
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-white/10 mt-4">
                    {!user ? (
                      <NavLink
                        to="/login"
                        onClick={() => setMobileMenuOpen(false)}
                        className="block rounded-2xl px-4 py-3 text-base font-bold bg-brand-500 text-white hover:bg-brand-600 transition"
                      >
                        {t("nav.login")}
                      </NavLink>
                    ) : (
                      <>
                        <div className="px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200">
                          {t("nav.hi")}, {profile?.first_name || t("common.userFallback")}
                          {premiumDate && (
                            <span className="mt-1 block text-xs font-black text-amber-600 dark:text-amber-300">
                              {t("premium.activeUntil", { date: formatDate(premiumDate, i18n.language) })}
                            </span>
                          )}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            handleSignOut();
                            setMobileMenuOpen(false);
                          }}
                          className="w-full text-left rounded-2xl px-4 py-3 text-base font-bold text-slate-700 hover:bg-slate-200 dark:text-slate-200 dark:hover:bg-white/20 transition"
                        >
                          {t("nav.logout")}
                        </button>
                      </>
                    )}
                  </div>
                </nav>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={displayLang}
              initial={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              animate={{
                opacity: isChangingLanguage ? 0.6 : 1,
                scale: isChangingLanguage ? 0.99 : 1,
                filter: isChangingLanguage ? "blur(2px)" : "blur(0px)",
              }}
              exit={{
                opacity: 0.6,
                scale: 0.99,
                filter: "blur(2px)",
              }}
              transition={transitionConfig}
              className="min-h-[100svh]"
              id="page-content"
              tabIndex={-1}
            >
              <Suspense fallback={<PageLoader />}>
                <Outlet />
              </Suspense>
            </motion.div>
          </AnimatePresence>
        </div>

        <footer className="relative z-10 mt-16 border-t pb-24 md:pb-8 border-slate-200/70 bg-white/60 px-4 pt-10 text-sm text-slate-600 backdrop-blur-xl dark:border-white/10 dark:bg-white/5 dark:text-slate-300">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
            <div className="col-span-2 lg:col-span-1">
              <Link to="/" className="inline-flex items-center gap-2">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand-500 text-base font-black text-white">K</span>
                <span className="text-base font-black tracking-tight text-slate-900 dark:text-white">K-TALIM</span>
              </Link>
              <p className="mt-3 max-w-sm leading-6">{t("footer.tagline")}</p>
            </div>
            <nav aria-label={t("footer.learnTitle")}>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white">{t("footer.learnTitle")}</p>
              <ul className="mt-3 space-y-2">
                <li><Link to="/courses" className="hover:text-slate-900 dark:hover:text-white">{t("nav.courses")}</Link></li>
                <li><Link to="/grammar" className="hover:text-slate-900 dark:hover:text-white">{t("nav.grammar")}</Link></li>
                <li><Link to="/topik" className="hover:text-slate-900 dark:hover:text-white">{t("nav.topik")}</Link></li>
                <li><Link to="/guides" className="hover:text-slate-900 dark:hover:text-white">{t("guides.title")}</Link></li>
                <li><Link to="/korea" className="hover:text-slate-900 dark:hover:text-white">{t("nav.korea")}</Link></li>
              </ul>
            </nav>
            <nav aria-label={t("footer.aboutTitle")}>
              <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white">{t("footer.aboutTitle")}</p>
              <ul className="mt-3 space-y-2">
                <li><Link to="/about" className="hover:text-slate-900 dark:hover:text-white">{t("footer.about")}</Link></li>
                <li><Link to="/premium" className="hover:text-slate-900 dark:hover:text-white">Premium</Link></li>
                <li><Link to="/privacy" className="hover:text-slate-900 dark:hover:text-white">{t("privacy.title")}</Link></li>
                <li><Link to="/terms" className="hover:text-slate-900 dark:hover:text-white">{t("terms.title")}</Link></li>
              </ul>
            </nav>
            <div className="col-span-2 lg:col-span-1">
              <p className="text-xs font-black uppercase tracking-[0.18em] text-slate-900 dark:text-white">{t("footer.contactTitle")}</p>
              <p className="mt-3 leading-6">{t("footer.contactHint")}</p>
              <ul className="mt-2 space-y-2">
                <li>
                  <a href="https://t.me/mukh4mmadov" target="_blank" rel="noopener noreferrer" className="font-semibold text-slate-900 hover:underline dark:text-white">
                    Telegram: @mukh4mmadov
                  </a>
                </li>
                <li>
                  <a href="mailto:omuhammadov467@gmail.com" className="font-semibold text-slate-900 hover:underline dark:text-white">
                    omuhammadov467@gmail.com
                  </a>
                </li>
                <li><Link to="/feedback" className="font-semibold text-slate-900 hover:underline dark:text-white">{t("nav.feedback")}</Link></li>
              </ul>
            </div>
          </div>
          <div className="mx-auto mt-8 max-w-7xl border-t border-slate-200/70 py-4 text-xs text-slate-500 dark:border-white/10 dark:text-slate-400">
            © {new Date().getFullYear()} K-TALIM · ktalim.uz
          </div>
        </footer>
      </main>
      <div id="overlay-root" />
      <VoiceNotice />
      <XpCelebrations />
      {!/^\/topik\/(?!result|words)[^/]+/.test(location.pathname) && (
        <BottomNav onMenu={() => setMobileMenuOpen(true)} badge={unreadTotal} />
      )}
      <AIChatWidget />
    </div>
    </TopikExamProvider>
  );
}
