import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

function NotFound() {
  const { t } = useTranslation();

  return (
    <div className="box">
      <h1>404 - {t("notFound")}</h1>
      <Link to="/">{t("home")}</Link>
    </div>
  );
}

export default NotFound;
