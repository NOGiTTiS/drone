"use client";

import React, { useState, useEffect, useRef } from "react";
import { Play, Pause, RotateCcw, Volume2, VolumeX, AlertTriangle, Clock } from "lucide-react";

interface TimerProps {
  defaultDurationMinutes?: number;
}

export default function Timer({ defaultDurationMinutes = 60 }: TimerProps) {
  const [initialMinutes, setInitialMinutes] = useState(defaultDurationMinutes);
  const [secondsLeft, setSecondsLeft] = useState(defaultDurationMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [customInput, setCustomInput] = useState(String(defaultDurationMinutes));
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Sync with default prop
  useEffect(() => {
    setSecondsLeft(defaultDurationMinutes * 60);
    setInitialMinutes(defaultDurationMinutes);
    setCustomInput(String(defaultDurationMinutes));
    setIsRunning(false);
  }, [defaultDurationMinutes]);

  // Native Web Audio Synthesizer Beeps (No static files needed!)
  const triggerAlarm = () => {
    if (!soundEnabled) return;
    try {
      const AudioCtxClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtxClass) return;
      const audioCtx = new AudioCtxClass();
      
      const playBeep = (time: number, duration: number, freq: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(freq, time);
        gain.gain.setValueAtTime(0, time);
        gain.gain.linearRampToValueAtTime(0.4, time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, time + duration);
        osc.start(time);
        osc.stop(time + duration);
      };

      const now = audioCtx.currentTime;
      // Play 3 high-pitch alert beeps
      playBeep(now, 0.2, 880);
      playBeep(now + 0.3, 0.2, 880);
      playBeep(now + 0.6, 0.5, 1200);
    } catch (error) {
      console.error("Synthesizer audio failed:", error);
    }
  };

  // Timer countdown implementation
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev <= 1) {
            setIsRunning(false);
            triggerAlarm();
            if (timerRef.current) clearInterval(timerRef.current);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, soundEnabled]);

  const toggleStart = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setSecondsLeft(initialMinutes * 60);
  };

  const applyCustomDuration = () => {
    const parsed = parseInt(customInput, 10);
    if (!isNaN(parsed) && parsed > 0 && parsed <= 600) {
      setInitialMinutes(parsed);
      setSecondsLeft(parsed * 60);
      setIsRunning(false);
    }
  };

  const setPreset = (mins: number) => {
    setCustomInput(String(mins));
    setInitialMinutes(mins);
    setSecondsLeft(mins * 60);
    setIsRunning(false);
  };

  // Format seconds to string HH:MM:SS or MM:SS
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    
    const mStr = String(m).padStart(2, "0");
    const sStr = String(s).padStart(2, "0");

    if (h > 0) {
      const hStr = String(h).padStart(2, "0");
      return `${hStr}:${mStr}:${sStr}`;
    }
    return `${mStr}:${sStr}`;
  };

  const totalSeconds = initialMinutes * 60;
  const progressPercent = totalSeconds > 0 ? (secondsLeft / totalSeconds) * 100 : 0;
  const isTimeCritical = secondsLeft <= 300; // Less than 5 minutes warning red/orange

  return (
    <div className="glow-border no-print" style={timerContainerStyle}>
      <div style={timerHeaderStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Clock size={18} color="var(--accent-cyan)" />
          <span style={{ fontWeight: 600, letterSpacing: "1px" }}>COUNTDOWN TIMER</span>
        </div>
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          style={soundToggleStyle}
          title={soundEnabled ? "Mute alarm" : "Unmute alarm"}
        >
          {soundEnabled ? (
            <Volume2 size={16} color="var(--accent-cyan)" />
          ) : (
            <VolumeX size={16} color="var(--text-muted)" />
          )}
        </button>
      </div>

      {/* Big Clock Display */}
      <div
        style={{
          ...clockDisplayStyle,
          color: isTimeCritical ? "var(--danger)" : "var(--text-primary)",
          textShadow: isTimeCritical ? "0 0 15px rgba(239, 68, 68, 0.4)" : "none",
        }}
      >
        {formatTime(secondsLeft)}
      </div>

      {/* Progress Bar */}
      <div style={progressBarTrackStyle}>
        <div
          style={{
            ...progressBarFillStyle,
            width: `${progressPercent}%`,
            background: isTimeCritical
              ? "linear-gradient(90deg, #ef4444, #f59e0b)"
              : "linear-gradient(90deg, var(--accent-cyan), var(--accent-violet))",
            boxShadow: isTimeCritical
              ? "0 0 10px rgba(239, 68, 68, 0.5)"
              : "0 0 10px rgba(0, 242, 254, 0.3)",
          }}
        />
      </div>

      {/* Timer Controls */}
      <div style={controlsRowStyle}>
        <button onClick={toggleStart} className="neon-btn" style={controlButtonStyle}>
          {isRunning ? <Pause size={16} /> : <Play size={16} />}
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset} style={resetButtonStyle}>
          <RotateCcw size={16} />
          Reset
        </button>
      </div>

      {/* Preset Pickers */}
      <div style={presetsContainerStyle}>
        <button onClick={() => setPreset(10)} style={presetButtonStyle}>10m</button>
        <button onClick={() => setPreset(30)} style={presetButtonStyle}>30m</button>
        <button onClick={() => setPreset(60)} style={presetButtonStyle}>60m</button>
        <button onClick={() => setPreset(120)} style={presetButtonStyle}>120m</button>
      </div>

      {/* Custom Duration Input */}
      <div style={customInputContainerStyle}>
        <input
          type="number"
          value={customInput}
          onChange={(e) => setCustomInput(e.target.value)}
          placeholder="Minutes"
          style={inputStyle}
          min={1}
          max={600}
        />
        <button onClick={applyCustomDuration} style={applyButtonStyle}>
          Apply
        </button>
      </div>

      {isTimeCritical && secondsLeft > 0 && (
        <div style={warningAlertStyle}>
          <AlertTriangle size={14} />
          <span>เวลาจะหมดในอีกไม่ช้า! เร่งมือด่วน</span>
        </div>
      )}
    </div>
  );
}

// Inline Styles
const timerContainerStyle: React.CSSProperties = {
  backgroundColor: "var(--card-bg)",
  padding: "20px",
  borderRadius: "12px",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const timerHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const soundToggleStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "4px",
};

const clockDisplayStyle: React.CSSProperties = {
  fontFamily: "var(--font-orbitron), monospace",
  fontSize: "44px",
  fontWeight: "bold",
  textAlign: "center",
  letterSpacing: "2px",
  padding: "10px 0",
};

const progressBarTrackStyle: React.CSSProperties = {
  width: "100%",
  height: "6px",
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  borderRadius: "3px",
  overflow: "hidden",
};

const progressBarFillStyle: React.CSSProperties = {
  height: "100%",
  borderRadius: "3px",
  transition: "width 0.5s ease-out",
};

const controlsRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "10px",
};

const controlButtonStyle: React.CSSProperties = {
  flex: 2,
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  padding: "10px",
  borderRadius: "6px",
  fontSize: "14px",
};

const resetButtonStyle: React.CSSProperties = {
  flex: 1,
  background: "rgba(255,255,255,0.05)",
  border: "1px solid rgba(255,255,255,0.1)",
  color: "var(--text-secondary)",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "6px",
  borderRadius: "6px",
  fontSize: "14px",
  transition: "all 0.2s ease",
};

const presetsContainerStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(4, 1fr)",
  gap: "6px",
};

const presetButtonStyle: React.CSSProperties = {
  background: "rgba(255,255,255,0.03)",
  border: "1px solid rgba(255,255,255,0.08)",
  color: "var(--text-secondary)",
  cursor: "pointer",
  padding: "6px 0",
  borderRadius: "4px",
  fontSize: "12px",
  transition: "all 0.2s ease",
};

const customInputContainerStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
};

const inputStyle: React.CSSProperties = {
  flex: 1,
  backgroundColor: "rgba(0, 0, 0, 0.3)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  borderRadius: "6px",
  padding: "8px",
  color: "#fff",
  fontSize: "14px",
  outline: "none",
};

const applyButtonStyle: React.CSSProperties = {
  backgroundColor: "rgba(0, 242, 254, 0.1)",
  border: "1px solid rgba(0, 242, 254, 0.3)",
  color: "var(--accent-cyan)",
  cursor: "pointer",
  padding: "0 14px",
  borderRadius: "6px",
  fontSize: "13px",
  transition: "all 0.2s ease",
};

const warningAlertStyle: React.CSSProperties = {
  backgroundColor: "rgba(239, 68, 68, 0.15)",
  border: "1px solid rgba(239, 68, 68, 0.3)",
  color: "var(--danger)",
  borderRadius: "6px",
  padding: "10px",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  fontSize: "13px",
};
