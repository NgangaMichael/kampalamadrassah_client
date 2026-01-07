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
export default function generateReportCard(student, scores, term, clas, attendanceRecords = []) {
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
      ["Year", new Date().getFullYear()],
    ],
  });

  // ===== CALCULATE ATTENDANCE SCORE =====
  let attendanceScore = 100; // default full marks

  if (attendanceRecords.length > 0) {
    const totalDays = attendanceRecords.length;
    const presentDays = attendanceRecords.filter(
      (a) => a.attendance?.toLowerCase().includes("present")
    ).length;

    // Each day counts proportionally
    attendanceScore = Math.round((presentDays / totalDays) * 100);
  }

  // Convert attendance score to grade
  let attendanceGrade = "";
  if (attendanceScore >= 80) attendanceGrade = "A";
  else if (attendanceScore >= 60) attendanceGrade = "B";
  else if (attendanceScore >= 40) attendanceGrade = "C";
  else attendanceGrade = "D";

  // ===== SCORES TABLE =====
  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "grid",
    styles: { fontSize: 10, halign: "center" },
    head: [["Subject", "Marks", "Grade", "Remarks"]],
    body: [
      ...scores.map((s) => [
        s.subjectData?.subjectname || s.subject,
        s.marks,
        s.gradeData?.gradename || s.grade,
        s.remarks || "",
      ]),
      // ["Attendance", attendanceScore, attendanceGrade, ""],
      ["Attendance", attendanceScore, student.gradeData?.gradename || "", ""]
    ],
    headStyles: { fillColor: [0, 100, 0], textColor: 255 },
  });

  // ===== CALCULATIONS =====
  const totalMarks = scores.reduce((sum, s) => sum + Number(s.marks || 0), 0) + attendanceScore;
  const totalSubjects = scores.length + 1; // include attendance
  const meanMarks = totalSubjects ? (totalMarks / totalSubjects).toFixed(2) : 0;

  autoTable(doc, {
    startY: doc.lastAutoTable.finalY + 10,
    theme: "plain",
    styles: { fontSize: 11, halign: "left" },
    body: [
      ["Total Marks", totalMarks],
      ["Mean Marks", meanMarks],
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
