
import { jsPDF } from 'jspdf';
import { Tonic } from '../types';

export const generateTonicPDF = (tonic: Tonic) => {
  const doc = new jsPDF();
  const primaryColor = '#E63946';

  // Header Title
  doc.setFontSize(22);
  doc.setTextColor(0, 0, 0);
  doc.text(tonic.name, 20, 30);
  
  // Category Badge
  doc.setFontSize(10);
  doc.setTextColor(150, 150, 150);
  doc.text(tonic.type === 'main' ? 'Protocolo Diário' : 'Tônico Extra', 20, 38);

  // Serve section
  doc.setFontSize(14);
  doc.setTextColor(primaryColor);
  doc.text('Para que serve:', 20, 52);
  
  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);
  const serveLines = doc.splitTextToSize(tonic.serve, 170);
  doc.text(serveLines, 20, 60);

  // Ingredients
  let currentY = 60 + (serveLines.length * 6) + 10;
  doc.setFontSize(14);
  doc.setTextColor(primaryColor);
  doc.text('Ingredientes:', 20, currentY);
  
  currentY += 8;
  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);
  tonic.ingredients.forEach((ing) => {
    doc.text(`• ${ing.name}: ${ing.qty}`, 25, currentY);
    currentY += 7;
  });

  // Instructions
  currentY += 10;
  doc.setFontSize(14);
  doc.setTextColor(primaryColor);
  doc.text('Modo de Preparo:', 20, currentY);
  
  currentY += 8;
  doc.setFontSize(11);
  doc.setTextColor(50, 50, 50);
  tonic.instructions.forEach((step, index) => {
    const stepText = `${index + 1}. ${step}`;
    const stepLines = doc.splitTextToSize(stepText, 160);
    
    // Check if we need a new page
    if (currentY + (stepLines.length * 6) > 280) {
      doc.addPage();
      currentY = 20;
    }
    
    doc.text(stepLines, 25, currentY);
    currentY += (stepLines.length * 6) + 2;
  });

  // Timing
  currentY += 10;
  if (currentY > 260) {
    doc.addPage();
    currentY = 20;
  }
  doc.setFontSize(12);
  doc.setTextColor(0, 0, 0);
  doc.text(`Melhor horário para consumo: ${tonic.timing}`, 20, currentY);

  // Footer
  doc.setFontSize(9);
  doc.setTextColor(150, 150, 150);
  doc.text('Protocolo Força Natural - Guia de Alta Performance Masculina', 20, 285);

  doc.save(`${tonic.name.toLowerCase().replace(/\s+/g, '_')}.pdf`);
};
