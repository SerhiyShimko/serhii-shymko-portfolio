import { useTranslation } from "react-i18next";

export const Home = () => {
  const { t } = useTranslation();

  return (
    <div>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: 16 }}>
        <h1>{t("home.placeholder")}</h1>
        <h2>Heading 2</h2>
        <h3>Heading 3</h3>
        <h4>Heading 4</h4>
        <h5>Heading 5</h5>
        <p>
          Body text <a href="#">link</a>
        </p>
        <button type="button">Button</button>
      </div>
    </div>
  );
};
