"use client";

import React from "react";

interface PrintLayoutProps {
  theme: {
    id: string;
    title: string;
    description: string;
    rubricTheme: string;
    rubricBeauty: string;
    rubricCreative: string;
  };
  droneCount: number;
  durationSeconds: number;
  fps: number;
  dimensions: { w: number; h: number; d: number };
  maxSpeed: number;
  specialChallenge: string;
  roundName: string;
  timeLimit: string;
}

export default function PrintLayout({
  theme,
  droneCount,
  durationSeconds,
  fps,
  dimensions,
  maxSpeed,
  specialChallenge,
  roundName,
  timeLimit,
}: PrintLayoutProps) {
  return (
    <div className="print-only print-page" style={printPageContainerStyle}>
      {/* PAGE 1: Competition Prompts & Constraints */}
      <div style={pageContentStyle}>
        {/* Header logos placeholder */}
        <div style={logosHeaderStyle}>
          <div style={logoPlaceholderStyle}>
            <span style={{ fontSize: "10px", fontWeight: "bold" }}>วช.</span>
            <span style={{ fontSize: "7px" }}>NRCT</span>
          </div>
          <div style={logoPlaceholderStyle}>
            <span style={{ fontSize: "10px", fontWeight: "bold" }}>สมาคมกีฬาฯ</span>
            <span style={{ fontSize: "7px" }}>RASAT</span>
          </div>
          <div style={logoPlaceholderStyle}>
            <span style={{ fontSize: "10px", fontWeight: "bold" }}>Thai PBS</span>
          </div>
        </div>

        {/* Title */}
        <h2 style={printTitleStyle}>รายละเอียดกติกาการแข่งขันออกแบบแผนการบินโดรนแปรอักษร ชิงถ้วยพระราชทาน</h2>
        <h3 style={printSubtitleStyle}>(สนามคัดเลือก สนามที่ 4)</h3>
        <h3 style={printSubtitleStyle}>{roundName}</h3>

        {/* Dotted Line Divider */}
        <div style={dottedDividerStyle}>
          .........................................................................................................................................
        </div>

        {/* Core parameters */}
        <p style={{ ...boldParagraphStyle, marginTop: "15px" }}>
          จำนวนโดรนที่ใช้ในการออกแบบ {droneCount} ลำ
        </p>
        <p style={boldParagraphStyle}>
          ระยะเวลาในการแสดง {durationSeconds} วินาที (ตั้งค่า fps {fps})
        </p>

        <p style={{ ...normalParagraphStyle, marginTop: "15px", fontWeight: "bold" }}>
          เกณฑ์การให้คะแนนการประกวดผลงาน
        </p>

        {/* 12 Grading items */}
        <ol style={olStyle}>
          <li>ขนาดของแพลนไม่เกินที่กำหนด: กว้าง {dimensions.w} x สูง {dimensions.h} x ลึก {dimensions.d} เมตร (5 คะแนน)</li>
          <li>ระยะห่างระหว่างโดรนไม่ต่ำกว่า 2 เมตร (5 คะแนน)</li>
          <li>จำนวนโดรน {droneCount} ลำ (5 คะแนน)</li>
          <li>ระยะเวลาในการแสดง {durationSeconds} วินาที ตั้งค่า fps {fps} (5 คะแนน)</li>
          <li>ความถูกต้องของ Material properties (5 คะแนน)</li>
          <li>ความเร็วในการเคลื่อนที่ไม่เกิน {maxSpeed} m/s (5 คะแนน)</li>
          <li>มีส่วนประกอบภาพ 3 มิติ (10 คะแนน)</li>
          <li>มีการเคลื่อนไหวของแพลน (10 คะแนน)</li>
          <li style={{ fontWeight: "bold" }}>
            หัวข้อการออกแบบ: "{theme.title}" ({theme.description}) (10 คะแนน)
          </li>
          <li>ความสวยงาม (20 คะแนน)</li>
          <li>ความคิดสร้างสรรค์ (20 คะแนน)</li>
          <li style={{ fontWeight: "bold", color: "#d97706" }}>
            เงื่อนไขพิเศษ (Challenge บังคับ): {specialChallenge}
          </li>
          <li>ระยะเวลาการแข่งขัน {timeLimit} น.</li>
        </ol>
      </div>

      {/* Page break divider for printer */}
      <div style={{ pageBreakBefore: "always" }} />

      {/* PAGE 2: Grading Rubrics */}
      <div style={pageContentStyle}>
        <h2 style={{ ...printTitleStyle, fontSize: "16px" }}>
          หลักเกณฑ์การให้คะแนนด้านความสวยงาม และความคิดสร้างสรรค์
        </h2>
        <h3 style={{ ...printSubtitleStyle, fontSize: "14px", marginBottom: "20px" }}>
          หัวข้อ "{theme.title}" | {roundName}
        </h3>

        {/* Rubric Table 1: Theme & Communication */}
        <div style={tableContainerStyle}>
          <h4 style={tableTitleStyle}>1. ตรงตามหัวข้อและการสื่อสารเชิงรณรงค์ (10 คะแนน)</h4>
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={{ ...thStyle, width: "100px" }}>ระดับคะแนน</th>
                <th style={thStyle}>คำอธิบายเกณฑ์การให้คะแนน</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdScoreStyle}>9-10</td>
                <td style={tdDescStyle}>{theme.rubricTheme}</td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>7-8</td>
                <td style={tdDescStyle}>
                  ผลงานสื่อถึงหัวข้อ "{theme.title}" ได้ดี มีความคิดสร้างสรรค์ แต่การเชื่อมโยงเนื้อหาหรือการเล่าเรื่องยังไม่ต่อเนื่องหรือยังไม่เด่นชัด
                </td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>5-6</td>
                <td style={tdDescStyle}>
                  มีการอ้างอิงถึงประเด็นหัวข้อโจทย์ แต่ยังไม่สามารถสื่อสารเนื้อหาได้อย่างชัดเจน รูปแบบค่อนข้างธรรมดา
                </td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>1-4</td>
                <td style={tdDescStyle}>
                  ผลงานไม่สามารถสื่อถึงหัวข้อ หรือไม่สอดคล้องกับแนวคิดหลักที่โจทย์กำหนด
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Rubric Table 2: Beauty */}
        <div style={tableContainerStyle}>
          <h4 style={tableTitleStyle}>2. ความสวยงาม (20 คะแนน)</h4>
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={{ ...thStyle, width: "100px" }}>ระดับคะแนน</th>
                <th style={thStyle}>คำอธิบายเกณฑ์การให้คะแนน</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdScoreStyle}>17-20</td>
                <td style={tdDescStyle}>{theme.rubricBeauty}</td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>13-16</td>
                <td style={tdDescStyle}>
                  การจัดวางองค์ประกอบมีความสมดุล แสงและสีเหมาะสม การเปลี่ยนรูปทรงและทิศทางมีความต่อเนื่อง แต่ขาดจุดเด่นที่น่าประทับใจไปบางประการ
                </td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>9-12</td>
                <td style={tdDescStyle}>
                  การออกแบบอยู่ในระดับปานกลาง สีหรือองค์ประกอบยังไม่ดึงดูดสายตา การเคลื่อนไหวของฝูงบินโดรนมีบางช่วงที่ไม่สม่ำเสมอหรือไม่ลื่นไหล
                </td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>1-8</td>
                <td style={tdDescStyle}>
                  องค์ประกอบภาพไม่สมดุล การใช้แสงและสีไม่เหมาะสม การเคลื่อนไหวแปรขบวนขัดข้องหรือเกิดปัญหา และภาพรวมไม่สวยงาม
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Rubric Table 3: Creativity */}
        <div style={tableContainerStyle}>
          <h4 style={tableTitleStyle}>3. ความความคิดสร้างสรรค์ (20 คะแนน)</h4>
          <table style={tableStyle}>
            <thead>
              <tr style={tableHeaderRowStyle}>
                <th style={{ ...thStyle, width: "100px" }}>ระดับคะแนน</th>
                <th style={thStyle}>คำอธิบายเกณฑ์การให้คะแนน</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style={tdScoreStyle}>17-20</td>
                <td style={tdDescStyle}>{theme.rubricCreative}</td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>13-16</td>
                <td style={tdDescStyle}>
                  มีแนวคิดนำเสนอที่น่าสนใจ สื่อสารประเด็นสร้างสรรค์ได้ดี แต่ยังขาดจุดเด่นที่ดูแปลกใหม่ หรือการเล่าเรื่องบางจุดยังไม่สมบูรณ์
                </td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>9-12</td>
                <td style={tdDescStyle}>
                  แนวคิดเป็นไปตามโจทย์ในระดับพื้นฐานทั่วไป มีการแปรขบวนแปรอักษรเบื้องต้น แต่ไม่มีการต่อยอดพัฒนาลูกเล่นเพิ่มเติมที่สร้างความแตกต่าง
                </td>
              </tr>
              <tr>
                <td style={tdScoreStyle}>1-8</td>
                <td style={tdDescStyle}>
                  ขาดความคิดสร้างสรรค์ หรือผลงานแสดงเพียงการบินลอยตัวธรรมดา ไม่สะท้อนเรื่องราวหรือการขับเคลื่อนแนวคิดการออกแบบแผนการบิน
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Print Specific Styles
const printPageContainerStyle: React.CSSProperties = {
  fontFamily: "'Sarabun', sans-serif",
  color: "#000000",
  backgroundColor: "#ffffff",
  lineHeight: 1.5,
};

const pageContentStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px",
  boxSizing: "border-box",
};

const logosHeaderStyle: React.CSSProperties = {
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  gap: "30px",
  marginBottom: "15px",
};

const logoPlaceholderStyle: React.CSSProperties = {
  border: "1px solid #444",
  borderRadius: "5px",
  padding: "4px 8px",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
  minWidth: "60px",
  height: "35px",
};

const printTitleStyle: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: "bold",
  textAlign: "center",
  margin: "4px 0",
};

const printSubtitleStyle: React.CSSProperties = {
  fontSize: "13px",
  textAlign: "center",
  margin: "2px 0",
  fontWeight: "normal",
};

const dottedDividerStyle: React.CSSProperties = {
  textAlign: "center",
  fontSize: "12px",
  fontWeight: "bold",
  margin: "8px 0",
  letterSpacing: "1px",
};

const boldParagraphStyle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: "bold",
  margin: "4px 0",
};

const normalParagraphStyle: React.CSSProperties = {
  fontSize: "13px",
  margin: "4px 0",
};

const olStyle: React.CSSProperties = {
  paddingLeft: "24px",
  fontSize: "13px",
  display: "flex",
  flexDirection: "column",
  gap: "4px",
  marginTop: "10px",
};

const tableContainerStyle: React.CSSProperties = {
  marginBottom: "20px",
};

const tableTitleStyle: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "bold",
  marginBottom: "6px",
};

const tableStyle: React.CSSProperties = {
  width: "100%",
  borderCollapse: "collapse",
  fontSize: "11px",
};

const tableHeaderRowStyle: React.CSSProperties = {
  border: "1px solid #000000",
  backgroundColor: "#f2f2f2",
};

const thStyle: React.CSSProperties = {
  border: "1px solid #000000",
  padding: "6px",
  textAlign: "center",
  fontWeight: "bold",
};

const tdScoreStyle: React.CSSProperties = {
  border: "1px solid #000000",
  padding: "6px",
  textAlign: "center",
  fontWeight: "bold",
};

const tdDescStyle: React.CSSProperties = {
  border: "1px solid #000000",
  padding: "6px",
  textAlign: "left",
  lineHeight: 1.4,
};
