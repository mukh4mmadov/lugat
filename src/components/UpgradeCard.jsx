import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PREMIUM_PLANS, formatPrice, usePremiumPrices } from "../lib/premium";

const fromPerMonth = () => Math.min(...PREMIUM_PLANS.map((plan) => Math.round(plan.price / plan.months / 100) * 100));

export default function UpgradeCard({ feature, onNavigate, className = "" }) {
  const { t } = useTranslation();
  usePremiumPrices();
  return (
    <div className={`rounded-2xl border border-blue-200 bg-gradient-to-br from-blue-50 to-fuchsia-50 p-4 text-left dark:border-blue-400/30 dark:from-blue-500/10 dark:to-fuchsia-500/10 ${className}`}>
      <p className="text-sm font-black text-blue-900 dark:text-blue-100">⭐ {t(`upgrade.${feature}.title`)}</p>
      <p className="mt-1 text-xs leading-5 text-blue-800/90 dark:text-blue-100/80">{t(`upgrade.${feature}.text`)}</p>
      <Link to="/premium" onClick={onNavigate} className="mt-3 inline-flex rounded-xl bg-blue-600 px-4 py-2 text-xs font-black text-white shadow-lg shadow-blue-600/25">
        {t("upgrade.button", { price: formatPrice(fromPerMonth()) })}
      </Link>
    </div>
  );
}
