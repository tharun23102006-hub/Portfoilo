import { portfolioData } from '../data/portfolioData';

function escapePdfText(input: string): string {
  return input
    .replace(/[^\x20-\x7E]/g, (char) => {
      if (char === '\u2013' || char === '\u2014') return '-';
      if (char === '\u2018' || char === '\u2019') return "'";
      if (char === '\u201C' || char === '\u201D') return '"';
      return ' ';
    })
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let currentLine = '';

  for (const word of words) {
    if (!currentLine) {
      currentLine = word;
    } else if (currentLine.length + 1 + word.length <= maxChars) {
      currentLine += ` ${word}`;
    } else {
      lines.push(currentLine);
      currentLine = word;
    }
  }
  if (currentLine) lines.push(currentLine);
  return lines;
}

/**
 * Generates and downloads a valid single-page PDF 1.4 resume
 * populated directly from `portfolioData`.
 */
export function downloadResumePdf(): void {
  const { personal, technicalSkills, coreSkills, projects, certifications, education, areasOfInterest } =
    portfolioData;

  const commands: string[] = [];
  let y = 785;
  const left = 52;
  const pageWidth = 595;
  const right = pageWidth - 52;

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    font: 'F1' | 'F2',
    size: number,
    rgb: [number, number, number] = [0.1, 0.13, 0.2]
  ) => {
    commands.push(
      `BT /${font} ${size} Tf ${rgb[0]} ${rgb[1]} ${rgb[2]} rg 1 0 0 1 ${x} ${yPos} Tm (${escapePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (yPos: number, rgb: [number, number, number] = [0.82, 0.85, 0.9]) => {
    commands.push(`${rgb[0]} ${rgb[1]} ${rgb[2]} RG 0.75 w ${left} ${yPos} m ${right} ${yPos} l S`);
  };

  const drawSectionHeading = (title: string) => {
    y -= 14;
    drawText(title.toUpperCase(), left, y, 'F2', 10.5, [0.15, 0.39, 0.92]);
    y -= 5;
    drawRule(y, [0.85, 0.88, 0.94]);
    y -= 14;
  };

  // Header
  drawText(personal.name, left, y, 'F2', 22, [0.05, 0.08, 0.16]);
  y -= 18;
  drawText(personal.headline, left, y, 'F1', 10.5, [0.22, 0.31, 0.48]);
  y -= 15;
  drawText(
    `${personal.location}  |  ${personal.email}  |  ${personal.phoneDisplay}`,
    left,
    y,
    'F1',
    9.5,
    [0.32, 0.37, 0.45]
  );
  y -= 8;
  drawRule(y, [0.15, 0.39, 0.92]);
  y -= 8;

  // Professional Summary
  drawSectionHeading('Professional Summary');
  for (const line of wrapText(personal.summary, 92)) {
    drawText(line, left, y, 'F1', 9.8, [0.16, 0.2, 0.28]);
    y -= 13.5;
  }

  // Education
  drawSectionHeading('Education');
  for (const edu of education) {
    const titleLine = `${edu.degree} — ${edu.institution}${edu.location ? `, ${edu.location}` : ''}`;
    drawText(titleLine, left, y, 'F2', 10, [0.08, 0.11, 0.19]);
    drawText(`${edu.period}  |  ${edu.scoreLabel}: ${edu.scoreValue}`, left, y - 12.5, 'F1', 9.3, [
      0.32, 0.38, 0.48,
    ]);
    y -= 28;
  }

  // Technical Skills
  drawSectionHeading('Technical Skills');
  const techNames = technicalSkills.map((s) => s.name).join('   •   ');
  for (const line of wrapText(techNames, 90)) {
    drawText(line, left, y, 'F1', 9.8, [0.16, 0.2, 0.28]);
    y -= 13.5;
  }

  // Academic Project
  drawSectionHeading('Academic Project');
  for (const proj of projects) {
    drawText(proj.title, left, y, 'F2', 10.2, [0.08, 0.11, 0.19]);
    y -= 13.5;
    for (const line of wrapText(proj.description, 92)) {
      drawText(line, left, y, 'F1', 9.6, [0.16, 0.2, 0.28]);
      y -= 13.5;
    }
    drawText(`Technologies: ${proj.tags.join(', ')}`, left, y, 'F1', 9.2, [0.32, 0.38, 0.48]);
    y -= 15;
  }

  // Certification
  drawSectionHeading('Certifications');
  for (const cert of certifications) {
    drawText(`•  ${cert.title} (${cert.category})`, left, y, 'F1', 9.8, [0.16, 0.2, 0.28]);
    y -= 14;
  }

  // Core Skills
  drawSectionHeading('Core Skills');
  const coreNames = coreSkills.map((s) => s.name).join('   •   ');
  for (const line of wrapText(coreNames, 90)) {
    drawText(line, left, y, 'F1', 9.8, [0.16, 0.2, 0.28]);
    y -= 13.5;
  }

  // Areas of Interest
  drawSectionHeading('Areas of Interest');
  drawText(areasOfInterest.join('   •   '), left, y, 'F1', 9.8, [0.16, 0.2, 0.28]);

  const contentStream = commands.join('\n');
  const encoder = new TextEncoder();

  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${encoder.encode(contentStream).length} >>\nstream\n${contentStream}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj;
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Tharun_S_Resume.pdf';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
