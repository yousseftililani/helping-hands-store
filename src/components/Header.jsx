import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useEffect } from "react";
import { ShoppingCart, HandHeart } from "lucide-react";
import { useCart } from "../context/CartContext.jsx";

function Header() {
  const { t, i18n } = useTranslation();
  const { count } = useCart();

  // When the language changes, turn the page right-to-left for Arabic.
  useEffect(() => {
    document.documentElement.lang = i18n.language;
    document.documentElement.dir = i18n.language === "ar" ? "rtl" : "ltr";
  }, [i18n.language]);

  function changeLanguage() {
    if (i18n.language === "en") {
      i18n.changeLanguage("ar");
    } else {
      i18n.changeLanguage("en");
    }
  }

  // The active link gets a white background.
  function linkStyle({ isActive }) {
    if (isActive) {
      return "px-3 py-1 rounded bg-white text-[#1f2a5c] font-bold";
    }
    return "px-3 py-1 rounded text-white font-bold hover:bg-white/20";
  }

  return (
    <header className="bg-[#1f2a5c] text-white">
      <div className="w-11/12 max-w-5xl mx-auto py-3 flex flex-wrap items-center justify-between gap-3">
        <NavLink to="/" className="flex items-center gap-2 text-xl font-bold">
          <HandHeart size={28} />
          {t("shopName")}
        </NavLink>

        <nav className="flex flex-wrap items-center gap-1">
          <NavLink to="/" end className={linkStyle}>{t("home")}</NavLink>
          <NavLink to="/products" className={linkStyle}>{t("products")}</NavLink>
          <NavLink to="/contact" className={linkStyle}>{t("contact")}</NavLink>
          <NavLink to="/admin" className={linkStyle}>{t("admin")}</NavLink>
          <NavLink to="/cart" className={linkStyle}>
            <span className="flex items-center gap-1">
              <ShoppingCart size={18} />
              {t("cart")} ({count})
            </span>
          </NavLink>

          <button
            onClick={changeLanguage}
            className="ms-2 px-3 py-1 rounded border border-white"
          >
            {i18n.language === "en" ? "العربية" : "English"}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
