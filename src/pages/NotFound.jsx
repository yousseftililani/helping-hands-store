import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="text-center py-16">
      <h1 className="text-3xl font-bold text-[#1f2a5c] mb-4">404 - {t("notFound")}</h1>
      <Link to="/" className="underline">{t("home")}</Link>
    </div>
  );
}

export default NotFound;
