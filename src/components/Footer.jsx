import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-[#1f2a5c] text-white text-center p-4 mt-8">
      <p>{t("footer")}</p>
    </footer>
  );
}

export default Footer;
