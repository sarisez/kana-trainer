import { useState } from "react";
import { useLanguage } from "../hooks/useLanguage";

import { transliterations } from "../data/transliteration";
import { AlphabetTable } from "../components/AlphabetTable/AlphabetTable";
import { AlphabetLevels } from "../components/AlphabetLevels/AlphabetLevels";

import styles from '../styles/pages/AlphabetPage.module.css';

export function AlphabetPage({ transliteration }) {

  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("levels");

  const translitTable =
    transliteration === "none"
      ? null
      : transliterations[transliteration];

  return (
    <div className={styles.container}>

      <div className={styles.tabs}>
        <button
          className={activeTab === "levels" ? styles.active : ""}
          onClick={() => setActiveTab("levels")}
        >
          {t("alphabet", "levels")}
        </button>

        <button
          className={activeTab === "table" ? styles.active : ""}
          onClick={() => setActiveTab("table")}
        >
          {t("alphabet", "table")}
        </button>
      </div>

      {activeTab === "levels" && (
        <AlphabetLevels translitTable={translitTable} />
      )}

      {activeTab === "table" && (
        <AlphabetTable translitTable={translitTable} />
      )}

    </div>
  );
}