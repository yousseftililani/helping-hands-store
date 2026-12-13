import { useContext, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { ShoppingCart, HandHeart } from "lucide-react";
import { CartContext } from "../context/CartContext.jsx";

function Header() {
  const { t, i18n } = useTranslation();
  const { count } = useContext(CartContext);

  function changeLanguage() {
    if (i18n.language === "en") {
      i18n.changeLanguage("ar");
    } else {
      i18n.changeLanguage("en");
    }
  }

  // When the language changes, Arabic goes from right to left.
  useEffect(() => {
    if (i18n.language === "ar") {
      document.documentElement.dir = "rtl";
    } else {
      document.documentElement.dir = "ltr";
    }
  }, [i18n.language]);

  return (
    <header>
      <NavLink to="/" className="logo">
        <HandHeart size={24} /> {t("shopName")}
      </NavLink>

      <nav>
        <NavLink to="/">{t("home")}</NavLink>
        <NavLink to="/products">{t("products")}</NavLink>
        <NavLink to="/contact">{t("contact")}</NavLink>
        <NavLink to="/admin">{t("admin")}</NavLink>
        <NavLink to="/cart">
          <ShoppingCart size={16} /> {t("cart")} ({count})
        </NavLink>

        <button className="language-button" onClick={changeLanguage}>
          {t("otherLanguage")}
        </button>
      </nav>
    </header>
  );
}

export default Header;
