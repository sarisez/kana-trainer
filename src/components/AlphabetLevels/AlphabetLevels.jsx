import clsx from "clsx";
import { LEARNING_CONFIG } from "../../config/learning";

import { getStats } from "../../utils/storage";

import { hiragana } from "../../data/hiragana";
import { katakana } from "../../data/katakana";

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

  return (
    <div className={styles.wrapper}>
      <div className={styles.container}>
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
              <p className={styles.level}>{level}</p>

              <div className={styles.items}>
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