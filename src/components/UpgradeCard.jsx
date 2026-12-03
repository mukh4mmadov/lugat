import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { PREMIUM_PLANS, formatPrice, usePremiumPrices } from "../lib/premium";
import Icon from "./Icon";

const fromPerMonth = () => Math.min(...PREMIUM_PLANS.map((plan) => Math.round(plan.price / plan.months / 100) * 100));

export default function UpgradeCard({ feature, onNavigate, className = "" }) {
  const { t } = useTranslation();
  usePremiumPrices();
  return (
    <div className={`rounded-2xl border border-amber-200 bg-amber-50 p-4 text-left dark:border-amber-400/25 dark:bg-amber-400/10 ${className}`}>
      <p className="flex items-center gap-1.5 text-sm font-black text-amber-900 dark:text-amber-100"><Icon name="gem" className="h-4 w-4" />{t(`upgrade.${feature}.title`)}</p>
      <p className="mt-1 text-xs leading-5 text-amber-900/80 dark:text-amber-100/80">{t(`upgrade.${feature}.text`)}</p>
      <Link to="/premium" onClick={onNavigate} className="mt-3 inline-flex min-h-[2.5rem] items-center rounded-xl bg-brand-500 px-4 text-xs font-black text-white hover:bg-brand-600">
        {t("upgrade.button", { price: formatPrice(fromPerMonth()) })}
      </Link>
    </div>
  );
}
