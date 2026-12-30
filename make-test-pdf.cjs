const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');

async function main() {
  const doc = await PDFDocument.create();
  const page = doc.addPage([612, 792]); // Letter size
  const font = await doc.embedFont(StandardFonts.Helvetica);

  page.drawRectangle({ x: 50, y: 650, width: 512, height: 80, color: rgb(0.9, 0.93, 0.96), borderColor: rgb(0.2, 0.4, 0.7), borderWidth: 2 });
  page.drawText('CARTÃO DE TERRITÓRIO - TESTE', { x: 70, y: 695, size: 18, font, color: rgb(0.1, 0.2, 0.5) });
  page.drawText('Congregação: Teste Central', { x: 70, y: 672, size: 11, font, color: rgb(0.3, 0.3, 0.3) });

  page.drawText('Nome: ______________________________', { x: 60, y: 610, size: 12, font });
  page.drawText('Território Nº: ______', { x: 60, y: 580, size: 12, font });
  page.drawText('Data: ____/____/____', { x: 300, y: 580, size: 12, font });

  // Grid
  for (let y = 100; y < 540; y += 30) {
    page.drawLine({ start: { x: 60, y }, end: { x: 550, y }, thickness: 0.5, color: rgb(0.85, 0.85, 0.85) });
  }
  for (let x = 60; x <= 550; x += 30) {
    page.drawLine({ start: { x, y: 100 }, end: { x, y: 530 }, thickness: 0.5, color: rgb(0.85, 0.85, 0.85) });
  }

  const bytes = await doc.save();
  require('fs').writeFileSync('D:\\territorio2\\test.pdf', bytes);
  console.log('Test PDF created:', bytes.length, 'bytes');
}

main().catch(console.error);
