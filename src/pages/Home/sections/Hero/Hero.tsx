import { Trans, useTranslation } from "react-i18next";
import { motion, type Variants } from "framer-motion";

import "./Hero.scss";
import { Section } from "../../../../components/ui/Section";
import { Button } from "../../../../components/ui/Button";
import { CV_URL } from "../../../../data/profile";
import { HeroAccent } from "./HeroAccent";

import "./Hero.scss";
import { HeroCard } from "./HeroCard";

const container: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export const Hero = () => {
  const { t } = useTranslation();

  return (
    <Section id="hero" className="hero">
      <div className="hero__inner">
        <motion.div
          className="hero__content"
          variants={container}
          initial="hidden"
          animate="visible"
        >
          <motion.p className="hero__status" variants={item}>
            <span className="hero__status-dot" aria-hidden="true" />
            {t("hero.status")}
          </motion.p>

          <motion.h1 className="hero__title" variants={item}>
            <Trans
              i18nKey="hero.title"
              components={{ accent: <HeroAccent /> }}
            />
          </motion.h1>

          <motion.p className="hero__description" variants={item}>
            {t("hero.description")}
          </motion.p>

          <motion.div className="hero__actions" variants={item}>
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
          </motion.div>
        </motion.div>
        <motion.div
          className="hero__visual"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
        >
          <HeroCard />
        </motion.div>
      </div>
    </Section>
  );
};
