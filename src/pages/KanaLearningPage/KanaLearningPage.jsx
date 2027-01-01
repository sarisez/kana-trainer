import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { LearningSession } from "../../features/learning/LearningSession";

export function KanaLearningPage({
  mode,
  setMode,
  transliteration,
  textInputSettings
}) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const searchMode = searchParams.get("mode");

  const [isStatsOpen, setIsStatsOpen] = useState(false);

  useEffect(() => {
    if (searchMode !== null && searchMode !== mode) {
      setMode(searchMode);
    }

    if (searchMode === null) {
      navigate(`/kana-learning?mode=${mode}`, { replace: true });
    }
  }, [searchMode, mode, setMode, navigate]);

  return (
    <LearningSession
      key={mode}
      mode={mode}
      transliteration={transliteration}
      textInputSettings={textInputSettings}
      isStatsOpen={isStatsOpen}
      setIsStatsOpen={setIsStatsOpen}
    />
  );
}