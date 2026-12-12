import { useTranslation } from "react-i18next";

// Shares the page link: the phone's share sheet when there is one, otherwise Telegram.
export default function ShareLink({ title, url = typeof window !== "undefined" ? window.location.href.split("#")[0] : "", className = "" }) {
  const { t } = useTranslation();
  const telegram = `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(title || "")}`;

  async function share(event) {
    if (!navigator.share) return;
    event.preventDefault();
    try {
      await navigator.share({ title, url });
    } catch (error) {
      if (error?.name !== "AbortError") window.open(telegram, "_blank", "noopener");
    }
  }

  return (
    <a
      href={telegram}
      target="_blank"
      rel="noreferrer"
      onClick={share}
      className={`inline-flex items-center gap-2 rounded-xl bg-sky-500 px-4 py-2 text-sm font-black text-white hover:bg-sky-600 ${className}`}
    >
      <span aria-hidden="true">✈</span> {t("guides.share")}
    </a>
  );
}
