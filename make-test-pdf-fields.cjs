const { PDFDocument, StandardFonts, rgb, PdfVersion } = require('pdf-lib');
const fs = require('fs');

async function main() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]);
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const form = doc.getForm();

  page.drawRectangle({ x: 50, y: 650, width: 512, height: 80, color: rgb(0.9, 0.93, 0.96), borderColor: rgb(0.2, 0.4, 0.7), borderWidth: 2 });
  page.drawText('CARTAO DE TERRITORIO - TESTE', { x: 70, y: 695, size: 18, font, color: rgb(0.1, 0.2, 0.5) });
  page.drawText('Congregacao: Teste Central', { x: 70, y: 672, size: 11, font, color: rgb(0.3, 0.3, 0.3) });

  page.drawText('Nome:', { x: 60, y: 615, size: 12, font });
  const nameField = form.createTextField('nome');
  nameField.addToPage(page, { x: 110, y: 605, width: 250, height: 20 });

  page.drawText('Territorio No:', { x: 60, y: 580, size: 12, font });
  const terrField = form.createTextField('territorio');
  terrField.addToPage(page, { x: 170, y: 570, width: 100, height: 20 });

  page.drawText('Data:', { x: 320, y: 580, size: 12, font });
  const dateField = form.createTextField('data');
  dateField.addToPage(page, { x: 360, y: 570, width: 120, height: 20 });

  page.drawText('Observacoes:', { x: 60, y: 540, size: 12, font });
  const obsField = form.createTextField('observacoes');
  obsField.addToPage(page, { x: 60, y: 480, width: 450, height: 50 });

  page.drawText('Rua Principal: _____________________________', { x: 60, y: 440, size: 11, font });
  page.drawText('Rua Secundaria: ____________________________', { x: 60, y: 420, size: 11, font });

  const bytes = await doc.save();
  fs.writeFileSync('D:\\territorio2\\test.pdf', bytes);
  console.log('Test PDF with form fields created:', bytes.length, 'bytes');
}

main().catch(console.error);
