export type PiiEntityType =
  | "NIK"
  | "NPWP"
  | "BANK_OR_CARD"
  | "EMAIL"
  | "PHONE_ID"
  | "IPV4"
  | "API_SECRET";

export type PiiMode = "auto_redact" | "hard_block" | "audit_only";

export interface DiffSegment {
  text: string;
  entity?: PiiEntityType;
  replacement?: string;
}

export interface UuPdpScanResult {
  original: string;
  sanitized: string;
  originalSegments: DiffSegment[];
  sanitizedSegments: DiffSegment[];
  counts: Record<PiiEntityType, number>;
  total: number;
  blocked: boolean;
  httpStatus: number;
}

export const ALL_PII_ENTITIES: PiiEntityType[] = [
  "NIK",
  "NPWP",
  "BANK_OR_CARD",
  "EMAIL",
  "PHONE_ID",
  "IPV4",
  "API_SECRET",
];

function isValidLuhn(digits: string): boolean {
  let sum = 0;
  let alt = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let n = Number(digits[i]);
    if (alt) {
      n *= 2;
      if (n > 9) n -= 9;
    }
    sum += n;
    alt = !alt;
  }
  return sum % 10 === 0;
}

function isValidNik(raw: string): boolean {
  if (!/^\d{16}$/.test(raw)) return false;
  const prov = Number(raw.slice(0, 2));
  const day = Number(raw.slice(6, 8));
  const month = Number(raw.slice(8, 10));
  const effectiveDay = day > 40 ? day - 40 : day;
  return prov >= 11 && prov <= 96 && effectiveDay >= 1 && effectiveDay <= 31 && month >= 1 && month <= 12;
}

function isValidIpv4(raw: string): boolean {
  const parts = raw.split(".");
  if (parts.length !== 4) return false;
  return parts.every((p) => {
    if (!/^\d{1,3}$/.test(p)) return false;
    if (p.length > 1 && p.startsWith("0")) return false;
    const n = Number(p);
    return n >= 0 && n <= 255;
  });
}

interface RawMatch {
  start: number;
  end: number;
  entity: PiiEntityType;
  value: string;
}

/**
 * Deterministic client-side UU PDP (Law No. 27/2022) 7-entity scanner & redactor.
 * Mirrors the exact overlap-safe rules shipped in Enterprise AI Gateway (guardrails.py).
 */
export function scanUuPdp(
  input: string,
  mode: PiiMode = "auto_redact",
  enabledEntities: PiiEntityType[] = ALL_PII_ENTITIES
): UuPdpScanResult {
  const enabled = new Set(enabledEntities);
  const candidates: RawMatch[] = [];

  const push = (
    re: RegExp,
    entity: PiiEntityType,
    validate?: (m: RegExpExecArray) => boolean,
    groupIndex = 0
  ) => {
    if (!enabled.has(entity)) return;
    const flags = re.flags.includes("g") ? re.flags : `${re.flags}g`;
    const g = new RegExp(re.source, flags);
    let m: RegExpExecArray | null;
    while ((m = g.exec(input)) !== null) {
      if (validate && !validate(m)) continue;
      const val = m[groupIndex] ?? m[0];
      if (!val) continue;
      const offset = groupIndex === 0 ? 0 : m[0].indexOf(val);
      const start = m.index + Math.max(0, offset);
      candidates.push({ start, end: start + val.length, entity, value: val });
      if (m.index === g.lastIndex) g.lastIndex++;
    }
  };

  // 1. API Secrets
  push(
    /\b(?:sk-(?:proj-|live-|ant-)?[A-Za-z0-9_-]{14,}|AIza[0-9A-Za-z_-]{20,}|egw_(?:live|demo)_[A-Za-z0-9_-]{10,}|ghp_[A-Za-z0-9]{16,})\b/,
    "API_SECRET"
  );

  // 2. Email
  push(/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/, "EMAIL");

  // 3. NPWP (15/16 formatted)
  push(/\b\d{2}\.\d{3}\.\d{3}\.\d-\d{3}\.\d{3}\b/, "NPWP");

  // 4. NIK (16-digit Indonesian national ID heuristic)
  push(/(?<!\d)(\d{16})(?!\d)/, "NIK", (m) => isValidNik(m[1]), 1);

  // 5. Indonesian bank account numbers with bank context
  push(
    /\b(?:BCA|Mandiri|BRI|BNI|BSI|CIMB|Permata|Danamon|Rekening|Rek\.?)\s*(?:no\.?|nomor|:)?\s*(\d{8,16})\b/i,
    "BANK_OR_CARD",
    undefined,
    1
  );

  // 6. Luhn-validated payment cards (13-19 digits)
  push(/(?<!\d)((?:\d[ -]?){13,19})(?!\d)/, "BANK_OR_CARD", (m) => {
    const d = m[1].replace(/[^\d]/g, "");
    return d.length >= 13 && d.length <= 19 && isValidLuhn(d);
  }, 1);

  // 7. Indonesian phone numbers (+62 / 08)
  push(/(?<![\d+])(?:\+62|62|0)8\d{1,3}(?:[\s-]?\d{3,4}){2,3}(?!\d)/, "PHONE_ID");

  // 8. IPv4 including trailing sentence punctuation (e.g., "10.24.8.15.")
  push(/(?<![\d.])(?:\d{1,3}\.){3}\d{1,3}(?!\d|\.\d)/, "IPV4", (m) => isValidIpv4(m[0]));

  // Resolve overlaps: prioritize earliest start, then longer match
  const priorityOrder: Record<PiiEntityType, number> = {
    API_SECRET: 1,
    EMAIL: 2,
    NPWP: 3,
    NIK: 4,
    BANK_OR_CARD: 5,
    PHONE_ID: 6,
    IPV4: 7,
  };
  candidates.sort((a, b) => a.start - b.start || priorityOrder[a.entity] - priorityOrder[b.entity] || b.end - a.end);

  const resolved: RawMatch[] = [];
  for (const c of candidates) {
    const prev = resolved[resolved.length - 1];
    if (prev && c.start < prev.end) continue;
    resolved.push(c);
  }

  const counts: Record<PiiEntityType, number> = {
    NIK: 0,
    NPWP: 0,
    BANK_OR_CARD: 0,
    EMAIL: 0,
    PHONE_ID: 0,
    IPV4: 0,
    API_SECRET: 0,
  };

  const originalSegments: DiffSegment[] = [];
  const sanitizedSegments: DiffSegment[] = [];
  let cursor = 0;
  let sanitized = "";

  for (const m of resolved) {
    if (m.start > cursor) {
      const plain = input.slice(cursor, m.start);
      originalSegments.push({ text: plain });
      sanitizedSegments.push({ text: plain });
      sanitized += plain;
    }
    counts[m.entity] += 1;
    const token = `[REDACTED_${m.entity}_${counts[m.entity]}]`;
    originalSegments.push({ text: m.value, entity: m.entity, replacement: token });
    if (mode === "auto_redact") {
      sanitizedSegments.push({ text: token, entity: m.entity });
      sanitized += token;
    } else if (mode === "hard_block") {
      sanitizedSegments.push({ text: m.value, entity: m.entity });
      sanitized += m.value;
    } else {
      sanitizedSegments.push({ text: m.value, entity: m.entity });
      sanitized += m.value;
    }
    cursor = m.end;
  }

  if (cursor < input.length) {
    const tail = input.slice(cursor);
    originalSegments.push({ text: tail });
    sanitizedSegments.push({ text: tail });
    sanitized += tail;
  }

  const total = resolved.length;
  const blocked = mode === "hard_block" && total > 0;
  const httpStatus = blocked ? 403 : 200;

  return {
    original: input,
    sanitized: mode === "auto_redact" ? sanitized : blocked ? "" : input,
    originalSegments,
    sanitizedSegments,
    counts,
    total,
    blocked,
    httpStatus,
  };
}
