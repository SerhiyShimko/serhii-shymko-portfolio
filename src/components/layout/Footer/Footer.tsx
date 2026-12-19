import { useTranslation } from "react-i18next";

import { SOCIAL_LINKS } from "../../../data/socials";
import { Button } from "../../ui/Button";

import "./Footer.scss";

export const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer__panel">
        <nav aria-label={t("footer.socials")}>
          <ul className="footer__links">
            {SOCIAL_LINKS.map(({ id, label, href, external }) => (
              <li key={id}>
                <Button
                  variant="ghost"
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                >
                  {label}
                </Button>
              </li>
            ))}
          </ul>
        </nav>
        <p className="footer__copyright">
          {t("footer.copyright", { year: new Date().getFullYear() })}
        </p>
      </div>
    </footer>
  );
};
