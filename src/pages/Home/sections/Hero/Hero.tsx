import { Trans, useTranslation } from "react-i18next";


import "./Hero.scss";
import { Section } from "../../../../components/ui/Section";
import { Button } from "../../../../components/ui/Button";
import { CV_URL } from "../../../../data/profile";
import { HeroAccent } from "./HeroAccent";

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <Section id="hero" className="hero">
      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__status">
            <span className="hero__status-dot" aria-hidden="true" />
            {t("hero.status")}
          </p>

          <h1 className="hero__title">
            <Trans
              i18nKey="hero.title"
              components={{ accent: <HeroAccent /> }}
            />
          </h1>

          <p className="hero__description">{t("hero.description")}</p>

          <div className="hero__actions">
            <Button size="large" href="/#projects">
              {t("hero.viewProjects")}
            </Button>
            <Button
              size="large"
              variant="outlined"
              href={CV_URL}
              download="Serhii-Shymko-CV.pdf"
            >
              {t("hero.downloadCv")}
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
};