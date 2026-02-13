import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

/**
 * Generate a PDF report card with scores and attendance
 * @param {Object} student - The student object (with scoreData, clasData, etc.)
 * @param {Array} scores - Array of score objects for the term/class
 * @param {String} term - Term name
 * @param {String} clas - Class name
 * @param {Array} attendanceRecords - Array of attendance records for the student in the term
 */
export default function generateReportCard(student, scores, term, clas, attendanceRecords = [], year) {
  const doc = new jsPDF();

  // ===== HEADER =====
  doc.setFontSize(16);
  doc.setFont("helvetica", "bold");
  doc.text("HAYDARI MADRASAH NAIROBI", 105, 15, { align: "center" });

  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  doc.text("P.O Box 12345 - Nairobi, Kenya", 105, 22, { align: "center" });
  doc.text("Tel: +254 700 000000 | Email: hmn@saaj.co.ke", 105, 28, { align: "center" });

  doc.setLineWidth(0.5);
  doc.line(20, 32, 190, 32);

  // ===== TITLE =====
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(0, 0, 150);
  doc.text("REPORT CARD", 105, 42, { align: "center" });

  doc.setFontSize(10);
  doc.setTextColor(0, 0, 0);
  doc.text(`Date: ${new Date().toLocaleDateString()}`, 190, 42, { align: "right" });

  // ===== STUDENT INFO =====
  autoTable(doc, {
    startY: 50,
    theme: "grid",
    styles: { fontSize: 10 },
    headStyles: { fillColor: [0, 0, 150], textColor: 255, halign: "left" },
    body: [
      ["Student Name", student.scoreData?.name || student.name],
      ["Class", student.clasData?.clas || clas],
      ["Band", student.gradeData?.gradename || ""],
      ["Term", term],
      ["Year", year],
    ],
  });

  // ===== CALCULATE ATTENDANCE SCORE =====
  const ATTENDANCE_WEIGHTS = {
    'present': 1.0,
    'excused': 1.0,
    'late, present': 0.9, 
    'present, late': 0.9, 
    'late': 0.7,          
    'absent': 0.0
  };

  const TOTAL_SESSIONS_PER_TERM = 24; // 8 days * 3 months

  let attendanceScore = 0;

  if (attendanceRecords && attendanceRecords.length > 0) {
    const earnedPoints = attendanceRecords.reduce((sum, rec) => {
      const status = rec.attendance?.toLowerCase().trim();
      
      // Check for exact match in weights
      if (ATTENDANCE_WEIGHTS[status] !== undefined) {
        return sum + ATTENDANCE_WEIGHTS[status];
      }
      
      // Fallback variations
      if (status.includes('present') || status.includes('excused')) return sum + 1.0;
      if (status.includes('late')) return sum + 0.7;
      
      return sum;
    }, 0);

    // Calculate percentage out of 24 sessions
    const percentage = (earnedPoints / TOTAL_SESSIONS_PER_TERM) * 100;
    attendanceScore = Math.min(Math.round(percentage), 100); 
  }
  // ===== SCORES TABLE =====
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "grid",
    styles: { fontSize: 10, halign: "center" },
    head: [["Subject", "Marks", "Band", "Remarks"]],
    body: [
      ...scores.map((s) => [
        s.subjectData?.subjectname || s.subject,
        `${s.marks}%`, // Added % sign for consistency
        s.gradeData?.gradename || s.grade,
        s.remarks || "",
      ]),
      // Updated Attendance Row
      [
        "Attendance Score", 
        `${attendanceScore}%`, 
        attendanceScore >= 80 ? "Excellent" : "Regular", 
        "Based on 24 sessions/term"
      ]
    ],
    headStyles: { fillColor: [0, 100, 0], textColor: 255 },
  });

  // ===== CALCULATIONS =====
  const totalMarks = scores.reduce((sum, s) => sum + Number(s.marks || 0), 0) + attendanceScore;
  const totalSubjects = scores.length + 1; 
  const meanMarks = totalSubjects ? (totalMarks / totalSubjects).toFixed(2) : 0;

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "plain",
    styles: { fontSize: 11, halign: "left", fontStyle: "bold" },
    body: [
      ["Total Marks", totalMarks],
      ["Mean Marks", `${meanMarks}%`], // Added % sign
      ["Subjects Taken", totalSubjects],
    ],
  });

  // ===== TEACHER’S REMARKS =====
  const remarksText = `Teacher's Remarks: ${
    meanMarks >= 80
      ? "Excellent performance!"
      : meanMarks >= 60
      ? "Good progress, keep it up."
      : meanMarks >= 40
      ? "Average performance, more effort needed."
      : "Poor performance, needs serious improvement."
  }`;

  doc.setFontSize(11);
  doc.setFont("helvetica", "italic");
  doc.text(remarksText, 20, doc.lastAutoTable.finalY + 20);

  // ===== FOOTER =====
  doc.setFontSize(9);
  doc.setFont("helvetica", "italic");
  doc.setTextColor(0, 0, 0);
  doc.text("This is a system-generated report card. Contact admin for corrections.", 105, 280, {
    align: "center",
    maxWidth: 180,
  });

  doc.save(`Report_Card_${student.scoreData?.name || student.name}_${term}.pdf`);
}
