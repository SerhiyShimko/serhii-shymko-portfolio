import { useTranslation } from "react-i18next";

import heroPhoto from "../../../../../assets/images/hero-photo.jpg";

import "./HeroCard.scss";
import { HERO_STATS } from "../../../../../data/profile";

export const HeroCard = () => {
  const { t } = useTranslation();

  return (
    <div className="hero-card">
      <div className="hero-card__tilt">
        <div className="hero-card__backdrop" aria-hidden="true" />

        <div className="hero-card__frame">
          <img
            className="hero-card__photo"
            src={heroPhoto}
            alt={t("hero.photoAlt")}
            width={1000}
            height={1000}
            fetchPriority="high"
          />
        </div>

        <dl className="hero-card__stats">
          {HERO_STATS.map(({ id, value }) => (
            <div key={id} className="hero-card__stat">
              <dd>{value}</dd>
              <dt>{t(`hero.stats.${id}`)}</dt>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};