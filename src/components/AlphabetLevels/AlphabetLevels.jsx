import clsx from "clsx";
import { LEARNING_CONFIG } from "../../config/learning";

import { useState, useEffect, useRef } from "react";

import { getStats } from "../../utils/storage";

import { hiragana } from "../../data/hiragana";
import { katakana } from "../../data/katakana";

import Repeat from "../../assets/icons/Repeat";

import styles from './AlphabetLevels.module.css';

function renderAlphabet(filterFn, translitTable, stats) {
  return hiragana
    .filter(filterFn)
    .map((hiraganaItem) => {
      const katakanaItem = katakana.find(
        item =>
          item.romaji === hiraganaItem.romaji &&
          item.level === hiraganaItem.level
      );

      const isHiraganaActive =
        hiraganaItem.level <= Math.max(
          stats.hiragana.level,
          stats.both.level
        );

      const isKatakanaActive =
        hiraganaItem.level <= Math.max(
          stats.katakana.level,
          stats.both.level
        );

      return (
        <div className={styles.item} key={hiraganaItem.symbol}>
          <p>
            <span className={isHiraganaActive ? styles.active : styles.inactive}>
              {hiraganaItem.symbol}
            </span>
            {" / "}
            <span className={isKatakanaActive ? styles.active : styles.inactive}>
              {katakanaItem?.symbol}
            </span>
          </p>

          <p>
            {hiraganaItem.romaji}
            {translitTable?.[hiraganaItem.romaji] && (
              <> / {translitTable[hiraganaItem.romaji]}</>
            )}
          </p>
        </div>
      );
    });
}

export function AlphabetLevels({ translitTable }) {
  const stats = {
    hiragana: getStats("hiragana"),
    katakana: getStats("katakana"),
    both: getStats("both"),
  };

  const maxLevel = Math.min(
    Math.max(
      stats.hiragana.level,
      stats.katakana.level,
      stats.both.level
    ),
    LEARNING_CONFIG.maxLevel - 1
  );

  const [selectedLevel, setSelectedLevel] = useState(null);
  const containerRef = useRef(null);

  const handleLevelClick = level => {
    setSelectedLevel(prev => prev === level ? null : level);
  };

  useEffect(() => {
    const handleClickOutside = event => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target)
      ) {
        setSelectedLevel(null);
      }
    };

    document.addEventListener("pointerdown", handleClickOutside);

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, []);

  return (
    <div className={styles.wrapper}>
      <div className={styles.container} ref={containerRef}>
        {Array.from({ length: maxLevel }, (_, index) => {
          const level = index + 1;

          return (
            <div
              key={level}
              className={clsx(styles.row, {
                [styles.itemMagenta]: level >= 11 && level <= 15,
                [styles.itemCyan]: level > 15,
                [styles.rowLevel24]: level === 24,
              })}
            >
              <button
                className={styles.level}
                onClick={() => handleLevelClick(level)}
              >
                {level}
              </button>

              {selectedLevel === level && (
                <button className={styles.repeat}>
                  Повторити
                  <Repeat
                    title="Repeat"
                    titleId="repeat-icon"
                    width={24}
                    height={24}
                  />
                </button>
              )}

              <div
                className={styles.items}
                onClick={() => setSelectedLevel(null)}
              >
                {renderAlphabet(
                  item => item.level === level,
                  translitTable,
                  stats
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}