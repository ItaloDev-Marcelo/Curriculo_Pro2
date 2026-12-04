
import { jsPDF } from 'jspdf';
import drawSectionTitle from './utils/DrawSection';
import drawParagraph from './utils/DrawParagraph';
import drawList from './utils/DrawList';


const pageWidth = 210;
const pageHeight = 297;

const marginLeft = 20;
const marginRight = 20;

const contentWidth = pageWidth - marginLeft - marginRight;



const PDF = () => {
    // Cria uma nova instância (padrão: retrato, milímetros, A4)
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });



    doc.setFont('helvetica', 'bold');
    doc.setFontSize(19);
    doc.setTextColor(31,55,82);

     doc.text("Marco Rocha Dias", 21, 27)

     doc.setFont('helvetica', 'normal');
     doc.setFontSize(11);
     doc.setTextColor(55,130, 190);

    doc.text("Desenvolvedor Frontend Júnior", 21, 35)

    doc.setFontSize(8.5)
    doc.setTextColor(90, 105, 120);

    doc.text('Itabuna, BA •  (71) 999876501 •  marcos.dias22@hotmail.com', 21, 42)
    doc.text('linkedin.com/in/marcos-dias-demo', 21, 48)
   
  
    let y = 58;

    // sobre mim

    y = drawSectionTitle(doc, 'Sobre mim', y)

    y = drawParagraph(doc, "Desenvolvedor Frontend em formação, com conhecimentos em desenvolvimento de interfaces responsivas, JavaScript e React. Busco aprimorar minhas habilidades técnicas e contribuir com projetos colaborativos.",
       21, y, contentWidth
     );

     y += 5

    //  experiencia 

    y  = drawSectionTitle(doc, 'Experiência profissional', y)

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5)
    doc.setTextColor(45,60,78)

    doc.text('Desenvolvedor Frontend Junior', 21, y)
    y += 5

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5)
    doc.setTextColor(90,105,120)

    doc.text('Tech Solutions | 2024 - 2025', 21, y)

    y += 7

    y = drawParagraph(doc,"Desenvolvimento de interfaces responsivas com React e TypeScript, integração com APIs REST, manutenção de componentes reutilizáveis e utilização de Git para controle de versão.",
      21,
      y,
      contentWidth
    )

    y += 5

    // "Formação acadêmica"

    y = drawSectionTitle(doc, "Formação acadêmica", y);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5)
    doc.setTextColor(45, 60, 78);

    doc.text("Análise e Desenvolvimento de Sistemas",21, y)

    y += 5

    doc.setFont('helvetica', 'normal')
    doc.setFontSize(8.5)
    doc.setTextColor(90, 105, 120);

    doc.text('Universidade Federal da Bahia | 2022 - 20225',
      21,
      y
    )

    y += 8


    // Habilidades técnicas

    y = drawSectionTitle(doc, "Habilidades técnicas", y)

    y = drawList(doc, 
       [
    "HTML5",
    "JavaScript",
    "TypeScript",
    "React",
    "Git",
    "GitHub",
  ],
  22,
  y
    )


  y += 2

  y = drawSectionTitle(doc, "Competências comportamentais", y)

  y = drawList(doc,
     [
    "Resolução de problemas",
    "Comunicação",
    "Aprendizado contínuo",
  ],
  22, 
  y
  )


  y += 2;

  y = drawSectionTitle(doc, 'Idiomas', y)

  y = drawList(doc, ["Português", "Espanhol"], 22, y)

  y += 7

  doc.setDrawColor(220, 229, 236);
  doc.setLineWidth(0.25);

  doc.line(15,285,191, 285);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(7);
  doc.setTextColor(100, 110, 125);

  doc.text('Currículo-Pro • PDF ', 191, 289, {align: 'right'})

    if (y > pageHeight - 20) {
    doc.addPage();
    y = 20;
  }

   // Salva e inicia o download do arquivo no navegador
    doc.save('curriculo.pdf');

  
};

export default PDF;