"use client";

import React, { useState, useEffect } from "react";
import { 
  Dices, Lock, Unlock, Printer, Timer as TimerIcon, 
  Settings as SettingsIcon, Award, RefreshCw, FileText, CheckCircle
} from "lucide-react";
import DroneBackground from "@/components/DroneBackground";
import Timer from "@/components/Timer";
import ScoringSheet from "@/components/ScoringSheet";
import PrintLayout from "@/components/PrintLayout";

import { themes, Theme } from "@/data/themes";

export default function Home() {
  const [activeTab, setActiveTab] = useState<"randomizer" | "scoring">("randomizer");
  const [isSpinning, setIsSpinning] = useState(false);

  // Core generated parameters
  const [theme, setTheme] = useState<Theme>({ id: "", title: "", description: "", rubricTheme: "", rubricBeauty: "", rubricCreative: "" });
  const [droneCount, setDroneCount] = useState(500);
  const [durationSeconds, setDurationSeconds] = useState(30);
  const [fps, setFps] = useState(10);
  const [dimensions, setDimensions] = useState({ w: 100, h: 100, d: 80 });
  const [maxSpeed, setMaxSpeed] = useState(1.8);
  const [specialChallenge, setSpecialChallenge] = useState("");
  const [roundName, setRoundName] = useState("รอบที่ 1");
  const [timeLimit, setTimeLimit] = useState("09.30-10.30 น.");

  // Lock status state
  const [locks, setLocks] = useState({
    theme: false,
    droneCount: false,
    duration: false,
    fps: false,
    dimensions: false,
    maxSpeed: false,
    specialChallenge: false,
    roundName: false,
    timeLimit: false,
  });


  // Presets
  const droneCounts = [100, 200, 300, 400, 500, 600, 800];
  const durations = [30, 45, 60, 90, 120];
  const fpsOpts = [10, 12, 15, 20];
  const speedLimits = [1.2, 1.5, 1.8, 2.0, 2.2];
  const rounds = ["รอบที่ 1", "รอบที่ 2", "รอบชิงชนะเลิศ"];
  const timeLimits = [
    "09.30-10.30 น.",
    "11.30-13.30 น. (รับประทานอาหารกลางวันระหว่างการแข่งขัน)",
    "14.00-15.00 น.",
    "15.30-17.30 น."
  ];
  const dimensionsOpts = [
    { w: 80, h: 80, d: 60 },
    { w: 100, h: 100, d: 80 },
    { w: 120, h: 120, d: 100 },
    { w: 150, h: 150, d: 120 }
  ];
  const challenges = [
    "ต้องมีฉาก 3 มิติ (3D Object) ที่หมุนแกน Y 360 องศา",
    "ต้องแปรอักษรเป็นภาษาไทยและอังกฤษสลับกันอย่างน้อยคำละ 1 ครั้ง",
    "ต้องเปลี่ยนรูปร่าง (Morphing) ต่อเนื่องอย่างน้อย 4 ขบวนการโดยไม่มีจังหวะดับโดรน",
    "ต้องใช้เทคนิคคู่สีตรงข้าม (Complementary Colors) ในส่วนประกอบภาพหลัก",
    "ห้ามใช้ความเร็วในการเดินทางแปรขบวนสูงสุดเกิน 1.5 m/s (ระดับยากพิเศษ)",
    "ต้องสร้างเอฟเฟกต์พลุระเบิดกระจาย (Explosion Effect) ด้วยโดรนอย่างน้อย 1 ฉาก",
    "ต้องใช้วัสดุกึ่งโปร่งใสประกายมุก (Glassmorphic Glow Material) ในส่วนโมเดล 3D"
  ];

  // Initial draw
  useEffect(() => {
    // Check local storage for existing session
    const saved = localStorage.getItem("drone_active_prompt");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setTheme(parsed.theme);
        setDroneCount(parsed.droneCount);
        setDurationSeconds(parsed.durationSeconds);
        setFps(parsed.fps);
        setDimensions(parsed.dimensions);
        setMaxSpeed(parsed.maxSpeed);
        setSpecialChallenge(parsed.specialChallenge);
        setRoundName(parsed.roundName);
        setTimeLimit(parsed.timeLimit);
        return;
      } catch (e) {
        console.error(e);
      }
    }
    // Otherwise draw default
    drawRandom();
  }, []);

  const drawRandom = () => {
    setIsSpinning(true);

    let tick = 0;
    const interval = setInterval(() => {
      // Fast ticking animation values
      if (!locks.theme) setTheme(themes[Math.floor(Math.random() * themes.length)]);
      if (!locks.droneCount) setDroneCount(droneCounts[Math.floor(Math.random() * droneCounts.length)]);
      if (!locks.duration) setDurationSeconds(durations[Math.floor(Math.random() * durations.length)]);
      if (!locks.fps) setFps(fpsOpts[Math.floor(Math.random() * fpsOpts.length)]);
      if (!locks.dimensions) setDimensions(dimensionsOpts[Math.floor(Math.random() * dimensionsOpts.length)]);
      if (!locks.maxSpeed) setMaxSpeed(speedLimits[Math.floor(Math.random() * speedLimits.length)]);
      if (!locks.specialChallenge) setSpecialChallenge(challenges[Math.floor(Math.random() * challenges.length)]);
      if (!locks.roundName) setRoundName(rounds[Math.floor(Math.random() * rounds.length)]);
      if (!locks.timeLimit) setTimeLimit(timeLimits[Math.floor(Math.random() * timeLimits.length)]);
      
      tick++;
      if (tick > 10) {
        clearInterval(interval);
        setIsSpinning(false);
        // Persist final draw
        setTimeout(() => {
          persistPrompt();
        }, 100);
      }
    }, 80);
  };

  const persistPrompt = () => {
    // Use latest state values to save
    setTheme((latestTheme) => {
      setDroneCount((latestCount) => {
        setDurationSeconds((latestDuration) => {
          setFps((latestFps) => {
            setDimensions((latestDims) => {
              setMaxSpeed((latestSpeed) => {
                setSpecialChallenge((latestChallenge) => {
                  setRoundName((latestRound) => {
                    setTimeLimit((latestTime) => {
                      const promptObj = {
                        theme: latestTheme,
                        droneCount: latestCount,
                        durationSeconds: latestDuration,
                        fps: latestFps,
                        dimensions: latestDims,
                        maxSpeed: latestSpeed,
                        specialChallenge: latestChallenge,
                        roundName: latestRound,
                        timeLimit: latestTime
                      };
                      localStorage.setItem("drone_active_prompt", JSON.stringify(promptObj));
                      return latestTime;
                    });
                    return latestRound;
                  });
                  return latestChallenge;
                });
                return latestSpeed;
              });
              return latestDims;
            });
            return latestFps;
          });
          return latestDuration;
        });
        return latestCount;
      });
      return latestTheme;
    });
  };

  const toggleLock = (field: keyof typeof locks) => {
    setLocks((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={{ minHeight: "100vh", position: "relative" }}>
      <DroneBackground />

      {/* Screen view content */}
      <div className="no-print" style={pageContainerStyle}>
        
        {/* Navigation / Header */}
        <header style={headerStyle}>
          <div style={logoAreaStyle}>
            <div style={logoIconStyle}>DRONE</div>
            <div>
              <h1 style={{ fontSize: "18px", fontWeight: "bold", color: "#fff" }}>DRONE SHOW CONTEST</h1>
              <p style={{ fontSize: "11px", color: "var(--accent-cyan)" }}>ระบบจัดการแข่งขันโดรนแปรอักษร</p>
            </div>
          </div>
          
          <div style={navigationRowStyle}>
            <button
              onClick={() => setActiveTab("randomizer")}
              style={{
                ...navButtonStyle,
                background: activeTab === "randomizer" ? "rgba(0, 242, 254, 0.15)" : "none",
                borderColor: activeTab === "randomizer" ? "var(--accent-cyan)" : "transparent",
                color: activeTab === "randomizer" ? "#fff" : "var(--text-secondary)",
              }}
            >
              <Dices size={16} />
              ระบบสุ่มโจทย์การแข่ง
            </button>
            <button
              onClick={() => setActiveTab("scoring")}
              style={{
                ...navButtonStyle,
                background: activeTab === "scoring" ? "rgba(0, 242, 254, 0.15)" : "none",
                borderColor: activeTab === "scoring" ? "var(--accent-cyan)" : "transparent",
                color: activeTab === "scoring" ? "#fff" : "var(--text-secondary)",
              }}
            >
              <Award size={16} />
              คะแนนตัดสินของกรรมการ
            </button>
          </div>
        </header>

        {/* Core Layout Grid */}
        <div className="grid-layout">
          
          {/* Main Area (Prompt Card or Score Sheet) */}
          <main style={mainAreaStyle}>
            {activeTab === "randomizer" ? (
              <div className="glow-border" style={promptCardStyle}>
                
                {/* Prompt Card Header */}
                <div style={promptHeaderStyle}>
                  <div>
                    <span style={pillStyle}>{roundName}</span>
                    <h2 style={{ fontSize: "20px", fontWeight: 700, marginTop: "8px" }}>
                      รายละเอียดกติกาและข้อกำหนดภารกิจ
                    </h2>
                  </div>
                  <button 
                    onClick={handlePrint} 
                    style={printTriggerButtonStyle}
                    title="สั่งพิมพ์เอกสารโจทย์ขนาด A4"
                  >
                    <Printer size={16} />
                    พิมพ์โจทย์การแข่ง
                  </button>
                </div>

                {/* Dotted lines style matching the photos */}
                <div style={webDottedDividerStyle} />

                {/* Prompt Details grid */}
                <div style={promptDetailsGridStyle}>
                  <div style={promptDetailItemStyle}>
                    <span style={detailLabelStyle}>หัวข้อการประกวดออกแบบ (Theme)</span>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "20px", fontWeight: "bold", color: "var(--accent-cyan)" }}>
                        {theme.title}
                      </span>
                      <button onClick={() => toggleLock("theme")} style={lockButtonStyle}>
                        {locks.theme ? <Lock size={14} color="var(--accent-cyan)" /> : <Unlock size={14} color="var(--text-muted)" />}
                      </button>
                    </div>
                    <p style={detailDescStyle}>{theme.description}</p>
                  </div>

                  <div style={promptSubGridStyle}>
                    
                    <div style={promptDetailItemStyle}>
                      <span style={detailLabelStyle}>จำนวนโดรนที่กำหนด (Drones)</span>
                      <div style={itemValueRowStyle}>
                        <span style={detailValueStyle}>{droneCount} <span style={{ fontSize: "14px", fontWeight: "normal" }}>ลำ</span></span>
                        <button onClick={() => toggleLock("droneCount")} style={lockButtonStyle}>
                          {locks.droneCount ? <Lock size={14} color="var(--accent-cyan)" /> : <Unlock size={14} color="var(--text-muted)" />}
                        </button>
                      </div>
                    </div>

                    <div style={promptDetailItemStyle}>
                      <span style={detailLabelStyle}>ขนาดสนามการบิน (Dimensions)</span>
                      <div style={itemValueRowStyle}>
                        <span style={detailValueStyle}>
                          {dimensions.w}x{dimensions.h}x{dimensions.d} <span style={{ fontSize: "12px", fontWeight: "normal" }}>เมตร</span>
                        </span>
                        <button onClick={() => toggleLock("dimensions")} style={lockButtonStyle}>
                          {locks.dimensions ? <Lock size={14} color="var(--accent-cyan)" /> : <Unlock size={14} color="var(--text-muted)" />}
                        </button>
                      </div>
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>กว้าง x สูง x ลึก</span>
                    </div>

                    <div style={promptDetailItemStyle}>
                      <span style={detailLabelStyle}>ระยะเวลาบินแสดง (Show Time)</span>
                      <div style={itemValueRowStyle}>
                        <span style={detailValueStyle}>{durationSeconds} <span style={{ fontSize: "14px", fontWeight: "normal" }}>วินาที</span></span>
                        <button onClick={() => toggleLock("duration")} style={lockButtonStyle}>
                          {locks.duration ? <Lock size={14} color="var(--accent-cyan)" /> : <Unlock size={14} color="var(--text-muted)" />}
                        </button>
                      </div>
                      <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>ความถี่เฟรม {fps} fps</span>
                    </div>

                    <div style={promptDetailItemStyle}>
                      <span style={detailLabelStyle}>ความเร็วเคลื่อนที่สูงสุด</span>
                      <div style={itemValueRowStyle}>
                        <span style={detailValueStyle}>{maxSpeed} <span style={{ fontSize: "14px", fontWeight: "normal" }}>m/s</span></span>
                        <button onClick={() => toggleLock("maxSpeed")} style={lockButtonStyle}>
                          {locks.maxSpeed ? <Lock size={14} color="var(--accent-cyan)" /> : <Unlock size={14} color="var(--text-muted)" />}
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Special constraint block */}
                  <div style={{ ...promptDetailItemStyle, borderColor: "rgba(251, 191, 36, 0.25)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ ...detailLabelStyle, color: "var(--accent-gold)" }}>เงื่อนไขพิเศษ (Challenge บังคับ)</span>
                      <button onClick={() => toggleLock("specialChallenge")} style={lockButtonStyle}>
                        {locks.specialChallenge ? <Lock size={14} color="var(--accent-gold)" /> : <Unlock size={14} color="var(--text-muted)" />}
                      </button>
                    </div>
                    <span style={{ fontSize: "15px", fontWeight: 600, color: "#fff" }}>
                      {specialChallenge}
                    </span>
                  </div>

                  <div style={promptSubGridStyle}>
                    <div style={promptDetailItemStyle}>
                      <span style={detailLabelStyle}>รอบการแข่งขัน</span>
                      <div style={itemValueRowStyle}>
                        <span style={{ fontSize: "16px", fontWeight: "bold" }}>{roundName}</span>
                        <button onClick={() => toggleLock("roundName")} style={lockButtonStyle}>
                          {locks.roundName ? <Lock size={14} color="var(--accent-cyan)" /> : <Unlock size={14} color="var(--text-muted)" />}
                        </button>
                      </div>
                    </div>

                    <div style={promptDetailItemStyle}>
                      <span style={detailLabelStyle}>ระยะเวลาการแข่งขัน</span>
                      <div style={itemValueRowStyle}>
                        <span style={{ fontSize: "13px", fontWeight: "bold", color: "var(--accent-gold)" }}>{timeLimit}</span>
                        <button onClick={() => toggleLock("timeLimit")} style={lockButtonStyle}>
                          {locks.timeLimit ? <Lock size={14} color="var(--accent-gold)" /> : <Unlock size={14} color="var(--text-muted)" />}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Rubrics review info */}
                <div style={rubricInfoSectionStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
                    <CheckCircle size={16} color="var(--success)" />
                    <span style={{ fontSize: "13px", fontWeight: "bold" }}>สัดส่วนและเป้าหมายการให้คะแนน (เต็ม 100 คะแนน)</span>
                  </div>
                  <div style={pointsGridStyle}>
                    <div>กติกาบังคับ 1-6 (ขนาด, ระยะห่าง, จำนวนลำ, เวลา, Material, ความเร็ว): <strong>30 คะแนน</strong></div>
                    <div>มิติภาพและขบวนบิน 7-8 (ภาพ 3D, การเคลื่อนที่แปรแพลน): <strong>20 คะแนน</strong></div>
                    <div>การนำเสนอหัวข้อ 9 (สอดคล้องธีม): <strong>10 คะแนน</strong></div>
                    <div>ศิลปะและความสมบูรณ์ 10-11 (ความสวยงาม 20, ความคิดสร้างสรรค์ 20): <strong>40 คะแนน</strong></div>
                  </div>
                </div>
              </div>
            ) : (
              <ScoringSheet currentTheme={theme} />
            )}
          </main>

          {/* Sidebar Area (Controls, Timer, Quick Stats) */}
          <aside style={sidebarAreaStyle}>
            {/* Randomizer controls */}
            {activeTab === "randomizer" && (
              <div className="glow-border" style={controlsCardStyle}>
                <h3 style={sidebarTitleStyle}>สุ่มโจทย์ภารกิจ</h3>
                <p style={{ fontSize: "12px", color: "var(--text-secondary)", marginBottom: "15px" }}>
                  ระบบจะสุ่มกติกา ข้อกำหนด และเงื่อนไขหัวข้อ (สามารถกดล็อกไอคอนแม่กุญแจเพื่อตรึงข้อกำหนดที่ต้องการได้)
                </p>
                <button
                  onClick={drawRandom}
                  disabled={isSpinning}
                  className="neon-btn"
                  style={{
                    ...randomizeButtonStyle,
                    animation: isSpinning ? "spin-slow 2s linear infinite" : "none"
                  }}
                >
                  <RefreshCw size={18} />
                  {isSpinning ? "กำลังประมวลผล..." : "สุ่มโจทย์การแข่งขัน"}
                </button>
              </div>
            )}

            {/* Timer component */}
            <Timer defaultDurationMinutes={timeLimit.includes("2") || timeLimit.includes("13.30") ? 120 : 60} />
            
            {/* Legend/Info card */}
            <div className="glow-border" style={legendCardStyle}>
              <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "10px" }}>
                <FileText size={16} color="var(--accent-cyan)" />
                <span style={{ fontSize: "14px", fontWeight: "bold" }}>กติกามาตรฐานสมาคมฯ</span>
              </div>
              <ul style={legendListStyle}>
                <li>ระยะห่างความปลอดภัย (Safe Distance) อย่างน้อย 2 เมตรตลอดเที่ยวบิน</li>
                <li>ความเร็วปลอดภัยในการเคลื่อนที่แปรแนวขบวน 1.2 - 1.8 เมตรต่อวินาที</li>
                <li>เฟรมเรตขั้นต่ำสำหรับการเรนเดอร์ในคอมพิวเตอร์คือ 10 frames/sec</li>
                <li>ความจุการเคลื่อนที่ขนาดจำกัด {dimensions.w}x{dimensions.h}x{dimensions.d} เมตร</li>
              </ul>
            </div>
          </aside>

        </div>

        {/* Footer */}
        <footer style={footerStyle}>
          <p>© 2026 การประกวดแผนการบินโดรนแปรอักษรชิงถ้วยพระราชทาน. พัฒนาขึ้นสำหรับการแข่งขันออกแบบเพื่อส่งเสริมการเรียนรู้เทคโนโลยีปัญญาประดิษฐ์และซอฟต์แวร์.</p>
        </footer>

      </div>

      {/* Hidden Print Layout Component - triggered only in printing media */}
      <PrintLayout
        theme={theme}
        droneCount={droneCount}
        durationSeconds={durationSeconds}
        fps={fps}
        dimensions={dimensions}
        maxSpeed={maxSpeed}
        specialChallenge={specialChallenge}
        roundName={roundName}
        timeLimit={timeLimit}
      />
    </div>
  );
}

// Global inline styles to support modular single-file style adjustments
const pageContainerStyle: React.CSSProperties = {
  maxWidth: "1280px",
  margin: "0 auto",
  padding: "24px 16px",
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};

const headerStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  paddingBottom: "16px",
  flexWrap: "wrap",
  gap: "16px",
};

const logoAreaStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "12px",
};

const logoIconStyle: React.CSSProperties = {
  fontFamily: "var(--font-orbitron), sans-serif",
  fontSize: "20px",
  fontWeight: 900,
  background: "linear-gradient(135deg, var(--accent-cyan) 0%, var(--accent-violet) 100%)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
  border: "2px solid var(--accent-cyan)",
  padding: "4px 10px",
  borderRadius: "6px",
  letterSpacing: "1px",
};

const navigationRowStyle: React.CSSProperties = {
  display: "flex",
  gap: "8px",
};

const navButtonStyle: React.CSSProperties = {
  border: "1px solid transparent",
  borderRadius: "8px",
  padding: "10px 18px",
  fontWeight: 600,
  fontSize: "14px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  transition: "all 0.3s ease",
};



const mainAreaStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};

const sidebarAreaStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "24px",
};

const promptCardStyle: React.CSSProperties = {
  backgroundColor: "var(--card-bg)",
  borderRadius: "12px",
  padding: "24px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const promptHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "flex-start",
  flexWrap: "wrap",
  gap: "12px",
};

const pillStyle: React.CSSProperties = {
  backgroundColor: "rgba(138, 43, 226, 0.25)",
  border: "1px solid var(--accent-violet)",
  color: "#d8b4fe",
  fontSize: "12px",
  fontWeight: "bold",
  padding: "4px 10px",
  borderRadius: "50px",
  letterSpacing: "1px",
};

const printTriggerButtonStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.05)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  color: "#fff",
  borderRadius: "6px",
  padding: "10px 16px",
  fontSize: "13px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "8px",
  transition: "all 0.2s ease",
};

const webDottedDividerStyle: React.CSSProperties = {
  borderTop: "2px dotted rgba(255, 255, 255, 0.15)",
  height: 0,
  margin: "4px 0",
};

const promptDetailsGridStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const promptDetailItemStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.02)",
  border: "1px solid rgba(255, 255, 255, 0.06)",
  borderRadius: "8px",
  padding: "16px",
  display: "flex",
  flexDirection: "column",
  gap: "6px",
};

const detailLabelStyle: React.CSSProperties = {
  fontSize: "12px",
  color: "var(--text-secondary)",
  fontWeight: 500,
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const detailDescStyle: React.CSSProperties = {
  fontSize: "14px",
  color: "var(--text-secondary)",
  lineHeight: 1.5,
  marginTop: "4px",
};

const promptSubGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
  gap: "14px",
};

const itemValueRowStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const detailValueStyle: React.CSSProperties = {
  fontFamily: "var(--font-orbitron), sans-serif",
  fontSize: "20px",
  fontWeight: "bold",
  color: "#fff",
};

const lockButtonStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  padding: "6px",
  borderRadius: "4px",
  transition: "all 0.2s ease",
};

const rubricInfoSectionStyle: React.CSSProperties = {
  backgroundColor: "rgba(16, 185, 129, 0.03)",
  border: "1px solid rgba(16, 185, 129, 0.15)",
  borderRadius: "8px",
  padding: "16px",
};

const pointsGridStyle: React.CSSProperties = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
  gap: "8px 16px",
  fontSize: "12px",
  color: "var(--text-secondary)",
  marginTop: "6px",
};

/* Sidebar component styling */
const controlsCardStyle: React.CSSProperties = {
  backgroundColor: "var(--card-bg)",
  borderRadius: "12px",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "10px",
};

const sidebarTitleStyle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: "bold",
  color: "var(--accent-cyan)",
  letterSpacing: "0.5px",
};

const randomizeButtonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "10px",
  padding: "14px",
  borderRadius: "8px",
  width: "100%",
  marginTop: "10px",
};

const legendCardStyle: React.CSSProperties = {
  backgroundColor: "var(--card-bg)",
  borderRadius: "12px",
  padding: "20px",
};

const legendListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
  fontSize: "12px",
  color: "var(--text-secondary)",
  paddingLeft: "16px",
};

const footerStyle: React.CSSProperties = {
  textAlign: "center",
  padding: "20px 0",
  fontSize: "11px",
  color: "var(--text-muted)",
  borderTop: "1px solid rgba(255, 255, 255, 0.05)",
  marginTop: "20px",
};
