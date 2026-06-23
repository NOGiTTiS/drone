"use client";

import React, { useState, useEffect } from "react";
import { PlusCircle, Award, Trash2, Download, Check, HelpCircle, Save } from "lucide-react";

interface ScoringSheetProps {
  currentTheme: {
    id: string;
    title: string;
    description: string;
    rubricTheme: string;
    rubricBeauty: string;
    rubricCreative: string;
  };
}

interface TeamScore {
  id: string;
  teamName: string;
  themeTitle: string;
  scores: { [key: number]: number };
  totalScore: number;
  timestamp: string;
}

export default function ScoringSheet({ currentTheme }: ScoringSheetProps) {
  const [teamName, setTeamName] = useState("");
  const [scores, setScores] = useState<{ [key: number]: number }>({
    1: 5, // ขนาด
    2: 5, // ระยะห่าง
    3: 5, // จำนวนโดรน
    4: 5, // ระยะเวลา/fps
    5: 5, // Material
    6: 5, // ความเร็ว
    7: 10, // 3D
    8: 10, // เคลื่อนไหว
    9: 10, // หัวข้อ
    10: 20, // ความสวยงาม
    11: 20, // ความคิดสร้างสรรค์
  });
  const [savedScores, setSavedScores] = useState<TeamScore[]>([]);
  const [activeTab, setActiveTab] = useState<"input" | "leaderboard">("input");
  const [showTooltip, setShowTooltip] = useState<number | null>(null);

  // Criteria definition
  const criteria = [
    { id: 1, name: "1. ขนาดของแพลนไม่เกินกำหนด (กว้าง 100 x สูง 100 x ลึก 80 เมตร)", max: 5, desc: "ตรวจสอบว่าสัดส่วนของฝูงบินโดรนอยู่ภายใต้พื้นที่ที่กำหนดอย่างถูกต้อง" },
    { id: 2, name: "2. ระยะห่างระหว่างโดรนไม่ต่ำกว่า 2 เมตร", max: 5, desc: "ตรวจสอบระยะปลอดภัยทางวิศวกรรมการบินเพื่อป้องกันการชนกัน" },
    { id: 3, name: "3. จำนวนโดรนที่ใช้ในการออกแบบถูกต้องครบถ้วน", max: 5, desc: "จำนวนลำตรงตามที่โจทย์กำหนด (เช่น 500 ลำ)" },
    { id: 4, name: "4. ระยะเวลาการแสดงและค่า fps ถูกต้องตามเงื่อนไข", max: 5, desc: "ระยะเวลาแสดง 30 วินาที (หรือตามที่ระบุ) และตั้งค่า 10 fps" },
    { id: 5, name: "5. ความถูกต้องของ Material properties", max: 5, desc: "การกำหนดคุณสมบัติของสี แสง และวัสดุโมเดลได้อย่างถูกต้อง" },
    { id: 6, name: "6. ความเร็วในการเคลื่อนที่ไม่เกินเกณฑ์กำหนด", max: 5, desc: "ความเร็วเฉลี่ย/สูงสุดในการเคลื่อนที่ต้องไม่เกิน 1.8 m/s" },
    { id: 7, name: "7. มีส่วนประกอบของภาพ 3 มิติ (3D)", max: 10, desc: "มีมิติ ความลึก ความนูน การสร้างรูปร่าง 3 มิติที่สมบูรณ์" },
    { id: 8, name: "8. มีการเคลื่อนไหวแปรแผ่นรูปร่างของแพลน", max: 10, desc: "ความลื่นไหลของการเคลื่อนไหว และจังหวะในการ morphing สวยงาม" },
    { id: 9, name: `9. ตรงตามหัวข้อการออกแบบและการสื่อสารเชิงรณรงค์ (${currentTheme.title})`, max: 10, desc: "การถ่ายทอดแนวคิดและเนื้อหาตรงตามประเด็นโจทย์และสามารถสื่อความหมายได้ชัดเจน" },
    { id: 10, name: "10. ความสวยงามและการจัดองค์ประกอบ", max: 20, desc: "ความสวยงามทางศิลปะ การใช้สี แสง ความสมดุลของภาพและฉากแสดง" },
    { id: 11, name: "11. ความคิดสร้างสรรค์และนวัตกรรมภาพ", max: 20, desc: "ความแปลกใหม่ในการแปรขบวน วิธีเล่าเรื่องที่เป็นเอกลักษณ์และสร้างสรรค์" },
  ];

  // Load scores from localStorage on mount
  useEffect(() => {
    const data = localStorage.getItem("drone_scores");
    if (data) {
      try {
        setSavedScores(JSON.parse(data));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleScoreChange = (id: number, val: number) => {
    const max = criteria.find((c) => c.id === id)?.max || 0;
    const clamped = Math.max(0, Math.min(max, val));
    setScores((prev) => ({ ...prev, [id]: clamped }));
  };

  const calculateTotal = (scoreObj = scores) => {
    return Object.values(scoreObj).reduce((sum, val) => sum + val, 0);
  };

  const saveScore = () => {
    if (!teamName.trim()) {
      alert("กรุณากรอกชื่อทีมหรือหมายเลขผู้เข้าแข่งขัน");
      return;
    }

    const total = calculateTotal();
    const newRecord: TeamScore = {
      id: Date.now().toString(),
      teamName: teamName.trim(),
      themeTitle: currentTheme.title,
      scores: { ...scores },
      totalScore: total,
      timestamp: new Date().toLocaleString("th-TH"),
    };

    const updated = [newRecord, ...savedScores].sort((a, b) => b.totalScore - a.totalScore);
    setSavedScores(updated);
    localStorage.setItem("drone_scores", JSON.stringify(updated));
    setTeamName("");
    // Reset inputs
    setScores({
      1: 5, 2: 5, 3: 5, 4: 5, 5: 5, 6: 5, 7: 10, 8: 10, 9: 10, 10: 20, 11: 20
    });
    alert(`บันทึกคะแนนของทีม ${newRecord.teamName} สำเร็จ!`);
    setActiveTab("leaderboard");
  };

  const deleteScore = (id: string) => {
    if (confirm("คุณแน่ใจว่าต้องการลบคะแนนนี้?")) {
      const updated = savedScores.filter((item) => item.id !== id);
      setSavedScores(updated);
      localStorage.setItem("drone_scores", JSON.stringify(updated));
    }
  };

  const clearAllScores = () => {
    if (confirm("คำเตือน: คุณต้องการลบคะแนนทั้งหมดใช่หรือไม่? (ไม่สามารถกู้คืนได้)")) {
      setSavedScores([]);
      localStorage.removeItem("drone_scores");
    }
  };

  const exportCSV = () => {
    if (savedScores.length === 0) {
      alert("ไม่มีคะแนนให้ส่งออก");
      return;
    }

    let csvContent = "\uFEFF"; // BOM for UTF-8 in Excel
    csvContent += "อันดับ,ชื่อทีม,หัวข้อโจทย์,คะแนนรวม (เต็ม 100),วัน-เวลาบันทึก\n";
    
    savedScores.forEach((item, index) => {
      csvContent += `${index + 1},"${item.teamName.replace(/"/g, '""')}","${item.themeTitle.replace(/"/g, '""')}",${item.totalScore},"${item.timestamp}"\n`;
    });

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `drone_competition_scores_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="glow-border" style={containerStyle}>
      {/* Tabs */}
      <div style={tabContainerStyle}>
        <button
          onClick={() => setActiveTab("input")}
          style={{
            ...tabButtonStyle,
            borderBottom: activeTab === "input" ? "2px solid var(--accent-cyan)" : "2px solid transparent",
            color: activeTab === "input" ? "var(--accent-cyan)" : "var(--text-secondary)",
          }}
        >
          <Award size={16} />
          กรอกคะแนนกรรมการ
        </button>
        <button
          onClick={() => setActiveTab("leaderboard")}
          style={{
            ...tabButtonStyle,
            borderBottom: activeTab === "leaderboard" ? "2px solid var(--accent-cyan)" : "2px solid transparent",
            color: activeTab === "leaderboard" ? "var(--accent-cyan)" : "var(--text-secondary)",
          }}
        >
          <Award size={16} />
          ตารางคะแนนรวม ({savedScores.length})
        </button>
      </div>

      {activeTab === "input" ? (
        <div style={formContainerStyle}>
          {/* Team Name Input */}
          <div style={inputGroupStyle}>
            <label style={labelStyle}>ชื่อทีม / รหัสทีมผู้เข้าแข่งขัน:</label>
            <input
              type="text"
              value={teamName}
              onChange={(e) => setTeamName(e.target.value)}
              placeholder="ตัวอย่าง: ทีมโดรนมหาวิทยาลัย A"
              style={textInputStyle}
            />
          </div>

          <div style={infoBannerStyle}>
            <span>เกณฑ์การให้คะแนนอิงตามหัวข้อโจทย์ปัจจุบัน: <strong>{currentTheme.title}</strong></span>
          </div>

          {/* Criteria Grid */}
          <div style={criteriaListStyle}>
            {criteria.map((c) => (
              <div key={c.id} style={criteriaCardStyle}>
                <div style={criteriaInfoStyle}>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ fontWeight: 600, fontSize: "14px" }}>{c.name}</span>
                    <button
                      onClick={() => setShowTooltip(showTooltip === c.id ? null : c.id)}
                      style={helpButtonStyle}
                      title="คลิกเพื่อดูรายละเอียดเกณฑ์"
                    >
                      <HelpCircle size={14} />
                    </button>
                  </div>
                  <span style={{ fontSize: "12px", color: "var(--text-secondary)" }}>{c.desc}</span>
                  
                  {/* Rubric Expandable Description */}
                  {showTooltip === c.id && (
                    <div style={rubricBoxStyle}>
                      {c.id === 9 && (
                        <div style={{ whiteSpace: "pre-line" }}>
                          <strong>เกณฑ์คะแนนตรงตามหัวข้อ (10 คะแนน):</strong>{"\n"}
                          {currentTheme.rubricTheme}
                        </div>
                      )}
                      {c.id === 10 && (
                        <div style={{ whiteSpace: "pre-line" }}>
                          <strong>เกณฑ์คะแนนความสวยงาม (20 คะแนน):</strong>{"\n"}
                          {currentTheme.rubricBeauty}
                        </div>
                      )}
                      {c.id === 11 && (
                        <div style={{ whiteSpace: "pre-line" }}>
                          <strong>เกณฑ์คะแนนความคิดสร้างสรรค์ (20 คะแนน):</strong>{"\n"}
                          {currentTheme.rubricCreative}
                        </div>
                      )}
                      {c.id < 9 && (
                        <div>
                          <strong>เกณฑ์คะแนนทั่วไป (เต็ม {c.max} คะแนน):</strong>{"\n"}
                          - {c.max} คะแนน: ทำได้สมบูรณ์และถูกต้อง 100% ตามข้อกำหนด{"\n"}
                          - {c.max - 1} ถึง {Math.ceil(c.max/2)} คะแนน: มีข้อผิดพลาดเล็กน้อยทางเทคนิค{"\n"}
                          - ต่ำกว่า {Math.ceil(c.max/2)} คะแนน: ไม่สามารถทำตามข้อกำหนดบังคับได้อย่างสมบูรณ์
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div style={scoreInputAreaStyle}>
                  <input
                    type="range"
                    min={0}
                    max={c.max}
                    step={c.max > 5 ? 1 : 0.5}
                    value={scores[c.id] || 0}
                    onChange={(e) => handleScoreChange(c.id, parseFloat(e.target.value))}
                    style={sliderStyle}
                  />
                  <div style={scoreDisplayBoxStyle}>
                    <input
                      type="number"
                      min={0}
                      max={c.max}
                      step={c.max > 5 ? 1 : 0.5}
                      value={scores[c.id] || 0}
                      onChange={(e) => handleScoreChange(c.id, parseFloat(e.target.value))}
                      style={numInputStyle}
                    />
                    <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>/ {c.max}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Summary Bar */}
          <div style={summaryBarStyle}>
            <div style={totalScoreWrapperStyle}>
              <span style={{ fontSize: "14px", color: "var(--text-secondary)", fontWeight: 500 }}>คะแนนรวมทั้งหมด:</span>
              <span style={totalScoreTextStyle}>{calculateTotal()}</span>
              <span style={{ fontSize: "18px", color: "var(--text-muted)", fontFamily: "var(--font-orbitron)" }}>/ 100 คะแนน</span>
            </div>
            <button onClick={saveScore} className="neon-btn" style={saveButtonStyle}>
              <Save size={16} />
              บันทึกคะแนน
            </button>
          </div>
        </div>
      ) : (
        /* Leaderboard Tab */
        <div style={leaderboardContainerStyle}>
          <div style={leaderboardHeaderStyle}>
            <h3 style={{ fontSize: "16px", color: "var(--accent-cyan)" }}>อันดับคะแนนรวมผู้เข้าแข่งขัน</h3>
            <div style={{ display: "flex", gap: "10px" }}>
              <button onClick={exportCSV} style={headerActionButtonStyle}>
                <Download size={14} /> Export CSV
              </button>
              <button onClick={clearAllScores} style={{ ...headerActionButtonStyle, color: "var(--danger)" }}>
                <Trash2 size={14} /> ล้างข้อมูลทั้งหมด
              </button>
            </div>
          </div>

          {savedScores.length === 0 ? (
            <div style={emptyLeaderboardStyle}>
              <span>ยังไม่มีข้อมูลคะแนนทีมผู้เข้าแข่งขัน</span>
            </div>
          ) : (
            <div style={tableWrapperStyle}>
              <table style={tableStyle}>
                <thead>
                  <tr style={tableHeaderRowStyle}>
                    <th style={{ ...thStyle, width: "70px", textAlign: "center" }}>อันดับ</th>
                    <th style={thStyle}>ชื่อทีม / รหัสผู้เข้าแข่งขัน</th>
                    <th style={thStyle}>หัวข้อโจทย์</th>
                    <th style={{ ...thStyle, width: "120px", textAlign: "center" }}>คะแนน (100)</th>
                    <th style={{ ...thStyle, width: "150px" }}>บันทึกเมื่อ</th>
                    <th style={{ ...thStyle, width: "70px", textAlign: "center" }}>จัดการ</th>
                  </tr>
                </thead>
                <tbody>
                  {savedScores.map((item, index) => (
                    <tr key={item.id} style={tableRowStyle}>
                      <td style={{ ...tdStyle, textAlign: "center", fontWeight: "bold", color: index === 0 ? "var(--accent-gold)" : index === 1 ? "#e2e8f0" : index === 2 ? "#cd7f32" : "var(--text-secondary)" }}>
                        {index + 1}
                      </td>
                      <td style={{ ...tdStyle, fontWeight: 600 }}>{item.teamName}</td>
                      <td style={tdStyle}>{item.themeTitle}</td>
                      <td style={{ ...tdStyle, textAlign: "center", fontWeight: "bold", color: "var(--accent-cyan)" }}>
                        {item.totalScore}
                      </td>
                      <td style={{ ...tdStyle, fontSize: "12px", color: "var(--text-muted)" }}>{item.timestamp}</td>
                      <td style={{ ...tdStyle, textAlign: "center" }}>
                        <button
                          onClick={() => deleteScore(item.id)}
                          style={deleteRowButtonStyle}
                          title="ลบคะแนน"
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// Inline Styles
const containerStyle: React.CSSProperties = {
  backgroundColor: "var(--card-bg)",
  borderRadius: "12px",
  overflow: "hidden",
  display: "flex",
  flexDirection: "column",
};

const tabContainerStyle: React.CSSProperties = {
  display: "flex",
  borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
  backgroundColor: "rgba(0, 0, 0, 0.2)",
};

const tabButtonStyle: React.CSSProperties = {
  flex: 1,
  padding: "14px",
  background: "none",
  border: "none",
  cursor: "pointer",
  fontWeight: 600,
  fontSize: "14px",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  gap: "8px",
  transition: "all 0.2s ease",
};

const formContainerStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "20px",
};

const inputGroupStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "8px",
};

const labelStyle: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: 500,
  color: "var(--text-secondary)",
};

const textInputStyle: React.CSSProperties = {
  backgroundColor: "rgba(0, 0, 0, 0.3)",
  border: "1px solid rgba(255, 255, 255, 0.1)",
  borderRadius: "6px",
  padding: "12px",
  color: "#fff",
  fontSize: "14px",
  outline: "none",
};

const infoBannerStyle: React.CSSProperties = {
  backgroundColor: "rgba(0, 242, 254, 0.05)",
  border: "1px solid rgba(0, 242, 254, 0.15)",
  color: "var(--text-primary)",
  padding: "10px 14px",
  borderRadius: "6px",
  fontSize: "13px",
};

const criteriaListStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "14px",
  maxHeight: "450px",
  overflowY: "auto",
  paddingRight: "6px",
};

const criteriaCardStyle: React.CSSProperties = {
  backgroundColor: "rgba(255, 255, 255, 0.02)",
  border: "1px solid rgba(255, 255, 255, 0.05)",
  borderRadius: "8px",
  padding: "14px",
  display: "flex",
  flexDirection: "column",
  gap: "12px",
};

const criteriaInfoStyle: React.CSSProperties = {
  display: "flex",
  flexDirection: "column",
  gap: "4px",
};

const helpButtonStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  cursor: "pointer",
  color: "var(--text-muted)",
  display: "inline-flex",
  alignItems: "center",
  padding: "2px",
  borderRadius: "50%",
  transition: "color 0.2s ease",
};

const rubricBoxStyle: React.CSSProperties = {
  backgroundColor: "rgba(0, 0, 0, 0.4)",
  border: "1px solid rgba(0, 242, 254, 0.15)",
  borderRadius: "6px",
  padding: "12px",
  marginTop: "8px",
  fontSize: "12px",
  color: "var(--text-secondary)",
  lineHeight: "1.6",
};

const scoreInputAreaStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "16px",
  justifyContent: "space-between",
};

const sliderStyle: React.CSSProperties = {
  flex: 1,
  cursor: "pointer",
  accentColor: "var(--accent-cyan)",
};

const scoreDisplayBoxStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "6px",
  backgroundColor: "rgba(0, 0, 0, 0.3)",
  border: "1px solid rgba(255, 255, 255, 0.15)",
  padding: "6px 10px",
  borderRadius: "6px",
  minWidth: "90px",
  justifyContent: "center",
};

const numInputStyle: React.CSSProperties = {
  width: "40px",
  background: "none",
  border: "none",
  color: "var(--accent-cyan)",
  fontWeight: "bold",
  fontSize: "16px",
  textAlign: "center",
  outline: "none",
};

const summaryBarStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  borderTop: "1px solid rgba(255, 255, 255, 0.08)",
  paddingTop: "16px",
};

const totalScoreWrapperStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "baseline",
  gap: "8px",
};

const totalScoreTextStyle: React.CSSProperties = {
  fontFamily: "var(--font-orbitron), monospace",
  fontSize: "36px",
  fontWeight: "bold",
  color: "var(--accent-cyan)",
  textShadow: "var(--glow-cyan)",
};

const saveButtonStyle: React.CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: "8px",
  padding: "12px 24px",
  borderRadius: "6px",
  fontSize: "14px",
};

/* Leaderboard Styles */
const leaderboardContainerStyle: React.CSSProperties = {
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "16px",
};

const leaderboardHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
};

const headerActionButtonStyle: React.CSSProperties = {
  background: "rgba(255, 255, 255, 0.04)",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  color: "var(--text-secondary)",
  borderRadius: "6px",
  padding: "8px 12px",
  fontSize: "12px",
  cursor: "pointer",
  display: "flex",
  alignItems: "center",
  gap: "6px",
  transition: "all 0.2s ease",
};

const emptyLeaderboardStyle: React.CSSProperties = {
  backgroundColor: "rgba(0, 0, 0, 0.2)",
  border: "1px dashed rgba(255, 255, 255, 0.1)",
  borderRadius: "8px",
  padding: "40px",
  textAlign: "center",
  color: "var(--text-muted)",
};

const tableWrapperStyle: React.CSSProperties = {
  overflowX: "auto",
  border: "1px solid rgba(255, 255, 255, 0.08)",
  borderRadius: "8px",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "14px",
  textAlign: "left",
};

const tableHeaderRowStyle: React.CSSProperties = {
  backgroundColor: "rgba(0,0,0,0.4)",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
};

const thStyle: React.CSSProperties = {
  padding: "12px 16px",
  fontWeight: 600,
  color: "var(--text-secondary)",
  fontSize: "13px",
};

const tableRowStyle: React.CSSProperties = {
  borderBottom: "1px solid rgba(255,255,255,0.04)",
  backgroundColor: "rgba(255, 255, 255, 0.01)",
};

const tdStyle: React.CSSProperties = {
  padding: "12px 16px",
  color: "var(--text-primary)",
};

const deleteRowButtonStyle: React.CSSProperties = {
  background: "none",
  border: "none",
  color: "rgba(239, 68, 68, 0.6)",
  cursor: "pointer",
  padding: "4px",
  borderRadius: "4px",
  transition: "color 0.2s ease",
};
