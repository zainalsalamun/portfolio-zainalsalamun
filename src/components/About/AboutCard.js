import React from "react";
import { FiActivity, FiBookOpen, FiCompass } from "react-icons/fi";
import { useLanguage } from "../../context/LanguageContext";

export default function AboutCard() {
  const { t, language } = useLanguage();
  return (
    <section className="profile-notes">
      <div>
        <h2>{language === "id" ? "Sejak 2016" : "Since 2016"}</h2>
        <p>{t("about.experience")}</p>
        <p>{t("about.architecture")}</p>
      </div>
      <aside>
        <p>{t("about.education")}</p>
        <strong>{t("about.activities")}</strong>
        <ul>
          <li><FiActivity /> {t("about.sports")}</li>
          <li><FiBookOpen /> {t("about.reading")}</li>
          <li><FiCompass /> {t("about.travel")}</li>
        </ul>
      </aside>
    </section>
  );
}
