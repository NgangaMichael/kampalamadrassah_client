import * as XLSX from "xlsx";

export const exportToExcel = (data, fileName) => {
  if (!data || data.length === 0) return;

  // Convert objects → worksheet
  const worksheet = XLSX.utils.json_to_sheet(data);

  // Create workbook
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Report");

  // Download file
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};
