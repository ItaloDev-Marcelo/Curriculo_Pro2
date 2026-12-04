
import { jsPDF } from 'jspdf';

const drawList = (doc:  jsPDF, items: string[], x: number, y: number): number => {
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(45,60,78);

  const itemSpacing = 6.3;

  items.forEach((item) => {
    doc.text('• '+ item, x,y);
    y += itemSpacing;
  })

  return y;
}


export default drawList