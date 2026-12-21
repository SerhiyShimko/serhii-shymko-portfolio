import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router-dom";

import { NAV_ITEMS } from "../../../data/navigation";
import { cn } from "../../../utils/cn";
import { Button } from "../../ui/Button";
import { LanguageSwitcher } from "../../ui/LanguageSwitcher";

import "./Header.scss";
import { BurgerMenu } from "../../ui/Icons";

import LogoMark from '../../../assets/images/logo.jpg'

export const Header = () => {
  const { t } = useTranslation();
  const [menuOpen, setMenuOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!menuOpen) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        burgerRef.current?.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="header">
      <div className="header__bar">
        <Link
          to="/"
          className="header__logo"
          aria-label={t("header.homeLabel")}
        >
          <img className="header__logo-mark" src={LogoMark} aria-hidden="true" alt="logo-mark" />
          <span className="header__logo-text">Shymko</span>
        </Link>

        <button
          ref={burgerRef}
          type="button"
          className="header__burger"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          aria-label={t(menuOpen ? "nav.closeMenu" : "nav.openMenu")}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <BurgerMenu />
        </button>

        <div
          id="site-menu"
          className={cn("header__menu", menuOpen && "header__menu--open")}
          onClick={(event) => {
            if ((event.target as HTMLElement).closest("a")) setMenuOpen(false);
          }}
        >
          <nav aria-label={t("nav.main")}>
            <ul className="header__nav">
              {NAV_ITEMS.map(({ id, labelKey }) => (
                <li key={id}>
                  <Link
                    className="header__link"
                    to={{ pathname: "/", hash: `#${id}` }}
                  >
                    {t(labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="header__actions">
            <Button href="/#contact">{t("header.cta")}</Button>
            <LanguageSwitcher className="header__language-switcher" />
          </div>
        </div>
      </div>
    </header>
  );
};
