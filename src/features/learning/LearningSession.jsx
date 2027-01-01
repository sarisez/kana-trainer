import { useLearningSession } from "../../hooks/useLearningSession.js";
import { exportBackup, importBackup } from "../../utils/backup.js";

import { KanaLearningHeader } from "../../components/KanaLearningHeader/KanaLearningHeader.jsx";
import { SessionInterface } from "./SessionInterface.jsx";

export function LearningSession({
  mode,
  transliteration,
  textInputSettings,
  isStatsOpen,
  setIsStatsOpen
}) {
  const {
    userStats,
    currentSymbol,
    availableOptions,
    feedback,
    handleAnswer,
    importUserStats,
    resetProgress,
  } = useLearningSession(mode);

  async function handleImport() {
    const backup = await importBackup();

    if (!backup) return;

    if (backup.mode !== mode) {
      console.log("backup.mode !== mode");
      return;
    }

    importUserStats(backup.data);
  }

  return (
    <SessionInterface
      userStats={userStats}
      currentSymbol={currentSymbol}
      availableOptions={availableOptions}
      feedback={feedback}
      handleAnswer={handleAnswer}
      transliteration={transliteration}
      textInputSettings={textInputSettings}
      isStatsOpen={isStatsOpen}
      setIsStatsOpen={setIsStatsOpen}
    >
      <KanaLearningHeader
        mode={mode}
        level={userStats.level}
        userStats={userStats}
        onExport={() => exportBackup(mode, userStats)}
        onImport={handleImport}
        onReset={() => resetProgress()}
      />
    </SessionInterface>
  );
}