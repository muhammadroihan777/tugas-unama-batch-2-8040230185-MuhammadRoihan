import { useEffect, useState } from "react";
import CustomButton from "./CustomButton.jsx";

function formatDuration(totalSeconds) {
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  return `${mins}:${secs}`;
}

function SessionTimer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  // Pasang interval hanya ketika aktif dan bersihkan saat dijeda atau komponen dilepas
  useEffect(() => {
    if (!isRunning) return undefined;

    const intervalId = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [isRunning]);

  const handleStart = () => {
    if (!isRunning) {
      setIsRunning(true);
    }
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div className="timer-box" data-testid="session-timer">
      <p className="timer-label">Waktu Sesi</p>
      <p className="timer-display" aria-live="off">
        {formatDuration(seconds)}
      </p>
      <p className="timer-status">
        Status: <strong>{isRunning ? "Berjalan" : "Berhenti"}</strong> ({seconds} detik)
      </p>

      <div className="timer-controls">
        <CustomButton variant="primary" onClick={handleStart} disabled={isRunning}>
          Mulai
        </CustomButton>
        <CustomButton variant="warning" onClick={handlePause} disabled={!isRunning}>
          Jeda
        </CustomButton>
        <CustomButton variant="danger" onClick={handleReset} disabled={seconds === 0 && !isRunning}>
          Reset
        </CustomButton>
      </div>
    </div>
  );
}

export default SessionTimer;
