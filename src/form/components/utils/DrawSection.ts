import { jsPDF } from 'jspdf';

const drawSectionTitle =  (doc: jsPDF, title: string, y: number): number => {
  const left= 19;
  const right = 191;

  doc.setFont("helvetica", 'bold');
  doc.setFontSize(11);
  doc.setTextColor(31,55,82)

  doc.text(title.toUpperCase(), left, y)

  // linha divisoria
  doc.setDrawColor(220, 229, 236);
  doc.setLineWidth(0.25);

  doc.line(left, y + 3, right, y + 3);
  
  return y + 11
}

export default  drawSectionTitle 