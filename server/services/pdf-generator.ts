export async function generatePDF(htmlContent: string): Promise<Buffer> {
  const content = `<!DOCTYPE html><html><head><meta charset="UTF-8"></head><body>${htmlContent}</body></html>`;
  return Buffer.from(content, 'utf-8');
}
