
import { jsPDF } from 'jspdf';

const drawParagraph = (doc: jsPDF, text: string, x: number, y: number, maxWidth: number): number => {
   doc.setFont('helvetica', 'normal');
   doc.setFontSize(9);

   const lines = doc.splitTextToSize(
    text, 
    maxWidth
   )

   doc.text(lines, x, y)
   const lineHeight = 5.2
   return y + lines.length * lineHeight
}

export default drawParagraph 