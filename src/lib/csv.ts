import * as Papa from 'papaparse';
import type { ParseResult } from 'papaparse';
import type { ExoplanetRow, Label } from './types';
import { isFiniteNumber, parseNumber } from './format';

/**
 * Infer the classification label based on flags and score
 * @param row The current row data from CSV
 * @param score Optional score value for inference
 */
function inferLabel(row: Record<string, unknown>, score?: number): Label {
  // Check for false positive flags
  const fp = ['koi_fpflag_ss', 'koi_fpflag_co', 'koi_fpflag_nt', 'koi_fpflag_ec'].some(k => {
    const v = row[k];
    const s = String(v ?? '').toLowerCase();
    return v === 1 || s === '1' || s === 'true' || s === 'yes';
  });

  if (fp) return 'Falso positivo';

  // Use score to determine classification
  if (isFiniteNumber(score)) {
    if (score > 1) score = score / 100;
    if (score >= 0.8) return 'Confirmado';
    if (score >= 0.5) return 'Candidato';
  }

  // Fallback classification based on disposition
  const disp = String(row.koi_disposition ?? row.disposition ?? '').toLowerCase();
  if (disp.includes('confirm')) return 'Confirmado';
  if (disp.includes('candidate')) return 'Candidato';
  if (disp.includes('false')) return 'Falso positivo';

  return 'Candidato'; // Default to 'Candidato' if no condition met
}

/**
 * Parse a CSV file and return a list of ExoplanetRow objects
 * @param file The CSV file to parse
 */
export async function parseCSV(file: File): Promise<ExoplanetRow[]> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, unknown>>(file, {
      header: true,
      skipEmptyLines: 'greedy',
      worker: true,
      dynamicTyping: false,
      delimitersToGuess: [',', ';', '\t', '|'],
      transformHeader: h => h.trim(),
      error(err: Error) {
        reject(err);
      },
      complete(results: ParseResult<Record<string, unknown>>) {
        // Map CSV rows to ExoplanetRow format
        const out = results.data.map((row, i) => {
          const id = (
            (row.kepoi_name as string) ||
            (row.kepler_name as string) ||
            (row.koi_name as string) ||
            (row.id as string) ||
            `OBJ-${i + 1}`
          ).toString().trim();

          // Safely parse numerical values
          const period = parseNumber(row.koi_period ?? row.period);
          const radius = parseNumber(row.koi_prad ?? row.radius);
          const snr = parseNumber(row.koi_model_snr ?? row.snr);
          const kepmag = parseNumber(row.koi_kepmag ?? row.kmag);
          let score = parseNumber(row.koi_score ?? row.score);

          // Normalize score if necessary
          if (isFiniteNumber(score) && score > 1) {
            score = score / 100;
          }

          const teq = parseNumber(row.koi_teq ?? row.teq);

          // Infer classification
          const classification = inferLabel(row, score);

          // Return formatted row
          return {
            id,
            period,
            radius,
            score,
            classification,
            koi_period: period,
            koi_prad: radius,
            koi_model_snr: snr,
            koi_kepmag: kepmag,
            koi_teq: teq,
            koi_score: score
          };
        });

        // Filter out any rows without valid 'id'
        resolve(out.filter(r => r.id));
      },
    });
  });
}
