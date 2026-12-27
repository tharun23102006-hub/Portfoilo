import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ExtractedCertificateData {
  title: string;
  organization: string;
  date: string;
  previewBlob: Blob;
  fileKind: 'pdf' | 'image';
}

export function formatTitleFromFileName(name: string): string {
  return name
    .replace(/\.[^/.]+$/, '')
    .replace(/[_-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanLine(line: string): string {
  return line.replace(/[|_~]+/g, ' ').replace(/\s+/g, ' ').trim();
}

function extractDateFromText(text: string): string {
  const monthNames =
    '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';

  const patterns: RegExp[] = [
    new RegExp(
      `\\b\\d{1,2}(?:st|nd|rd|th)?\\s*[-–—]?\\s*(?:\\d{1,2}(?:st|nd|rd|th)?\\s+)?${monthNames}\\s+20\\d{2}\\b`,
      'i'
    ),
    new RegExp(`\\b${monthNames}\\s+\\d{1,2}(?:st|nd|rd|th)?,?\\s+20\\d{2}\\b`, 'i'),
    /\b\d{1,2}[./-]\d{1,2}[./-]20\d{2}\s*(?:to|-|–)\s*\d{1,2}[./-]\d{1,2}[./-]20\d{2}\b/i,
    /\b\d{1,2}[./-]\d{1,2}[./-](?:19|20)\d{2}\b/,
    /\b20\d{2}\s*[-–]\s*20\d{2}\b/,
  ];

  for (const regex of patterns) {
    const match = text.match(regex);
    if (match?.[0]) {
      return match[0].replace(/\s+/g, ' ').trim();
    }
  }
  return '';
}

function extractOrganizationFromLines(lines: string[]): string {
  const orgKeywords =
    /\b(college|university|institute|academy|police|department|techserv|association|international|jci|foundation|council|microsoft|simplilearn|coursera|nptel|ieee|google|government|edii|face\s*prep)\b/i;
  const ignoreNoise =
    /^(approved by|affiliated to|re-accredited|ranked|no\.?\s*\d|teacher'?s colony|certified institution|tn govt|skat regd|this is to certify|certificate of)/i;

  const candidates = lines.filter(
    (line) =>
      line.length >= 6 &&
      line.length <= 95 &&
      orgKeywords.test(line) &&
      !ignoreNoise.test(line)
  );

  if (candidates.length > 0) {
    return candidates[0];
  }

  const headerLine = lines.find(
    (line) =>
      line.length >= 6 &&
      line.length <= 80 &&
      !/certificate|certify|participation|achievement|merit|appreciation/i.test(line) &&
      !ignoreNoise.test(line)
  );
  return headerLine ?? '';
}

function extractTitleFromLines(lines: string[], fileName: string): string {
  const fullText = lines.join('\n');

  const eventPhrasePatterns: RegExp[] = [
    /(?:participated in|completed|awarded for|won [^.\n]* in(?: the)?)\s+([A-Za-z0-9 &×x–—\-.,'()]{5,90})/i,
    /\b((?:data analytics|hackathon|workshop|symposium|marathon|mini marathon|relay|games|sports|conference|bootcamp|competition)[^\n]{0,70})/i,
  ];

  for (const pattern of eventPhrasePatterns) {
    const match = fullText.match(pattern);
    if (match?.[1]) {
      const candidate = cleanLine(
        match[1].replace(/\s+(?:held|organized|conducted|from|on|at)\b.*$/i, '')
      );
      if (candidate.length >= 5 && candidate.length <= 90) {
        return candidate;
      }
    }
  }

  const titleKeywords =
    /\b(hackathon|bootcamp|symposium|workshop|marathon|relay|cricket|games|sports|award|prize|winner|runner|merit|fellowship|internship|conference)\b/i;
  const keywordLine = lines.find(
    (line) =>
      line.length >= 6 &&
      line.length <= 90 &&
      titleKeywords.test(line) &&
      !/this is to certify|approved by/i.test(line)
  );
  if (keywordLine) return keywordLine;

  return formatTitleFromFileName(fileName);
}

export function parseCertificateMetadata(
  rawText: string,
  fileName: string
): { title: string; organization: string; date: string } {
  const lines = rawText
    .split(/\r?\n/)
    .map(cleanLine)
    .filter((line) => line.length >= 3);

  const date = extractDateFromText(rawText);
  const organization = extractOrganizationFromLines(lines);
  const title = extractTitleFromLines(lines, fileName);

  return {
    title: title || formatTitleFromFileName(fileName),
    organization,
    date,
  };
}

async function runOcrOnBlob(source: Blob): Promise<string> {
  try {
    const { createWorker } = await import('tesseract.js');
    const ocrPromise = (async () => {
      const worker = await createWorker('eng');
      try {
        const result = await worker.recognize(source);
        return result.data?.text ?? '';
      } finally {
        await worker.terminate();
      }
    })();

    const timeoutPromise = new Promise<string>((resolve) => {
      window.setTimeout(() => resolve(''), 12000);
    });

    return await Promise.race([ocrPromise, timeoutPromise]);
  } catch {
    return '';
  }
}

async function renderPdfPageAndText(
  file: File
): Promise<{ previewBlob: Blob; text: string }> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;

  try {
    const page = await pdf.getPage(1);
    const textContent = await page.getTextContent();

    const lineBuckets = new Map<number, string[]>();
    for (const item of textContent.items) {
      if (!('str' in item) || !item.str.trim()) continue;
      const y = Math.round((item.transform?.[5] ?? 0) / 8) * 8;
      const existing = lineBuckets.get(y) ?? [];
      existing.push(item.str);
      lineBuckets.set(y, existing);
    }

    const sortedLines = [...lineBuckets.entries()]
      .sort((a, b) => b[0] - a[0])
      .map(([, parts]) => parts.join(' ').trim())
      .filter(Boolean);

    const extractedText = sortedLines.join('\n');

    const baseViewport = page.getViewport({ scale: 1 });
    const targetWidth = 1200;
    const scale = Math.min(2, Math.max(1, targetWidth / Math.max(1, baseViewport.width)));
    const viewport = page.getViewport({ scale });

    const canvas = document.createElement('canvas');
    canvas.width = Math.round(viewport.width);
    canvas.height = Math.round(viewport.height);

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }

    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    await page.render({ canvas, canvasContext: ctx, viewport }).promise;

    const previewBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error('Failed to render PDF preview'));
        },
        'image/png',
        0.92
      );
    });

    return { previewBlob, text: extractedText };
  } finally {
    await loadingTask.destroy();
  }
}

export async function processCertificateFile(
  file: File,
  fileKind: 'pdf' | 'image'
): Promise<ExtractedCertificateData> {
  if (fileKind === 'pdf') {
    const { previewBlob, text: pdfText } = await renderPdfPageAndText(file);
    let combinedText = pdfText;

    if (combinedText.trim().length < 25) {
      const ocrText = await runOcrOnBlob(previewBlob);
      if (ocrText.trim().length > combinedText.trim().length) {
        combinedText = ocrText;
      }
    }

    const metadata = parseCertificateMetadata(combinedText, file.name);
    return {
      ...metadata,
      previewBlob,
      fileKind,
    };
  }

  const ocrText = await runOcrOnBlob(file);
  const metadata = parseCertificateMetadata(ocrText, file.name);
  return {
    ...metadata,
    previewBlob: file,
    fileKind,
  };
}
