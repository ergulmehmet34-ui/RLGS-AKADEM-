import { LabQuizItem } from '../components/LabShell';

export type UnitFamilyKey = 'mass' | 'length' | 'area' | 'volume' | 'liquid';

export interface UnitDefinition {
  symbol: string;
  name: string;
  /** Exponent of 10 relative to the smallest unit in this family (e.g., mg = 0, g = 3, kg = 6, t = 9). */
  exp10: number;
  /** Optional everyday or cross-system equivalent shown right on the staircase rung. */
  bridgeNote?: string;
}

export interface UnitPreset {
  label: string;
  value: string;
  from: string;
  to: string;
}

export interface UnitFamilyDef {
  key: UnitFamilyKey;
  label: string;
  shortLabel: string;
  stepBase: 10 | 100 | 1000;
  stepExp: 1 | 2 | 3;
  stepRule: string;
  accentHex: string;
  summary: string;
  pitfallTitle: string;
  pitfallText: string;
  defaultFrom: string;
  defaultTo: string;
  defaultValue: string;
  units: UnitDefinition[];
  presets: UnitPreset[];
}

export const UNIT_FAMILIES: UnitFamilyDef[] = [
  {
    key: 'mass',
    label: 'Kütle Birimleri (t → mg)',
    shortLabel: 'Kütle',
    stepBase: 10,
    stepExp: 1,
    stepRule: 'kg–mg arası her basamak ×10 / ÷10 · t–kg arası özel ×1000 / ÷1000',
    accentHex: '#0284c7',
    summary:
      'Kütle basamaklarında kilogramdan miligrama inerken her adımda 10 ile çarpar, çıkarken 10’a böleriz. Ton ile kilogram arasında ise doğrudan 1000 kat fark vardır.',
    pitfallTitle: 'Ton (t) ile kg ve kg ile mg arasındaki sıfır sayısı',
    pitfallText:
      '1 t = 1000 kg’dır (10 kg değil!). kg’dan g’ye 3 basamak (×1000), g’den mg’ye 3 basamak (×1000) daha vardır. Yani 1 kg = 1.000.000 mg eder.',
    defaultFrom: 'kg',
    defaultTo: 'mg',
    defaultValue: '1,5',
    units: [
      { symbol: 't', name: 'Ton', exp10: 9, bridgeNote: '1 t = 1.000 kg' },
      { symbol: 'kg', name: 'Kilogram', exp10: 6, bridgeNote: '1 kg = 1.000 g' },
      { symbol: 'hg', name: 'Hektogram', exp10: 5 },
      { symbol: 'dag', name: 'Dekagram', exp10: 4 },
      { symbol: 'g', name: 'Gram', exp10: 3, bridgeNote: '1 g = 1.000 mg' },
      { symbol: 'dg', name: 'Desigram', exp10: 2 },
      { symbol: 'cg', name: 'Santigram', exp10: 1 },
      { symbol: 'mg', name: 'Miligram', exp10: 0 },
    ],
    presets: [
      { label: '1,5 kg → mg', value: '1,5', from: 'kg', to: 'mg' },
      { label: '2,4 t → kg', value: '2,4', from: 't', to: 'kg' },
      { label: '450 mg → g', value: '450', from: 'mg', to: 'g' },
      { label: '0,08 kg → g', value: '0,08', from: 'kg', to: 'g' },
      { label: '3.200 g → kg', value: '3200', from: 'g', to: 'kg' },
    ],
  },
  {
    key: 'length',
    label: 'Uzunluk Birimleri (km → mm)',
    shortLabel: 'Uzunluk',
    stepBase: 10,
    stepExp: 1,
    stepRule: 'Her basamak inerken ×10 · çıkarken ÷10',
    accentHex: '#059669',
    summary:
      'Alan ve hacim birimlerini anlamanın temeli uzunluk merdivenidir. Bir boyutta her basamak 10 kat değişir.',
    pitfallTitle: 'Virgülü yanlış yöne kaydırmak',
    pitfallText:
      'Büyük birimden küçük birime (örneğin m → cm) geçerken sayı BÜYÜR, yani virgül sağa kayar veya sıfır eklenir. Küçükten büyüğe geçerken sayı KÜÇÜLÜR.',
    defaultFrom: 'm',
    defaultTo: 'cm',
    defaultValue: '3,4',
    units: [
      { symbol: 'km', name: 'Kilometre', exp10: 6, bridgeNote: '1 km = 1.000 m' },
      { symbol: 'hm', name: 'Hektometre', exp10: 5 },
      { symbol: 'dam', name: 'Dekametre', exp10: 4 },
      { symbol: 'm', name: 'Metre', exp10: 3, bridgeNote: '1 m = 100 cm' },
      { symbol: 'dm', name: 'Desimetre', exp10: 2 },
      { symbol: 'cm', name: 'Santimetre', exp10: 1, bridgeNote: '1 cm = 10 mm' },
      { symbol: 'mm', name: 'Milimetre', exp10: 0 },
    ],
    presets: [
      { label: '2,5 km → m', value: '2,5', from: 'km', to: 'm' },
      { label: '3,4 m → cm', value: '3,4', from: 'm', to: 'cm' },
      { label: '750 mm → cm', value: '750', from: 'mm', to: 'cm' },
      { label: '48 cm → m', value: '48', from: 'cm', to: 'm' },
    ],
  },
  {
    key: 'area',
    label: 'Alan Birimleri (km² → mm²)',
    shortLabel: 'Alan',
    stepBase: 100,
    stepExp: 2,
    stepRule: 'Her basamak inerken ×100 (2 sıfır) · çıkarken ÷100',
    accentHex: '#d97706',
    summary:
      'Alan iki boyutludur (en × boy). Bu yüzden her basamakta 10 × 10 = 100 ile çarpılır veya 100’e bölünür. Arazi ölçüleri de bu merdivene bağlanır.',
    pitfallTitle: 'Alan biriminde ×10 yerine ×100 kullanılır!',
    pitfallText:
      '1 m = 100 cm olduğu için 1 m² = 100 × 100 = 10.000 cm²’dir! Çoğu öğrenci m²’den cm²’ye geçerken 100 yazıp iki sıfırı unutur.',
    defaultFrom: 'm²',
    defaultTo: 'cm²',
    defaultValue: '2,5',
    units: [
      { symbol: 'km²', name: 'Kilometrekare', exp10: 12, bridgeNote: '1 km² = 100 ha' },
      { symbol: 'hm²', name: 'Hektometrekare', exp10: 10, bridgeNote: '= 1 hektar (ha)' },
      { symbol: 'dam²', name: 'Dekametrekare', exp10: 8, bridgeNote: '= 1 dekar (daa / dönüm)' },
      { symbol: 'm²', name: 'Metrekare', exp10: 6, bridgeNote: '1 a = 100 m²' },
      { symbol: 'dm²', name: 'Desimetrekare', exp10: 4 },
      { symbol: 'cm²', name: 'Santimetrekare', exp10: 2 },
      { symbol: 'mm²', name: 'Milimetrekare', exp10: 0 },
    ],
    presets: [
      { label: '2,5 m² → cm²', value: '2,5', from: 'm²', to: 'cm²' },
      { label: '1 hm² (ha) → m²', value: '1', from: 'hm²', to: 'm²' },
      { label: '450 cm² → dm²', value: '450', from: 'cm²', to: 'dm²' },
      { label: '0,04 km² → m²', value: '0,04', from: 'km²', to: 'm²' },
      { label: '3 dam² (dönüm) → m²', value: '3', from: 'dam²', to: 'm²' },
    ],
  },
  {
    key: 'volume',
    label: 'Hacim Birimleri (km³ → mm³)',
    shortLabel: 'Hacim',
    stepBase: 1000,
    stepExp: 3,
    stepRule: 'Her basamak inerken ×1000 (3 sıfır) · çıkarken ÷1000',
    accentHex: '#7c3aed',
    summary:
      'Hacim üç boyutludur (en × boy × yükseklik). Bu yüzden her basamak 10 × 10 × 10 = 1000 kat değişir ve sıvı ölçüleriyle doğrudan birleşir.',
    pitfallTitle: 'Hacimde her adım 10 veya 100 değil, 1000 kattır!',
    pitfallText:
      '1 m = 10 dm olduğu için 1 m³ = 10 × 10 × 10 = 1.000 dm³’tür. Ayrıca altın köprüyü unutma: 1 dm³ = 1 L ve 1 cm³ = 1 mL’dir.',
    defaultFrom: 'm³',
    defaultTo: 'dm³',
    defaultValue: '1,2',
    units: [
      { symbol: 'km³', name: 'Kilometreküp', exp10: 18 },
      { symbol: 'hm³', name: 'Hektometreküp', exp10: 15 },
      { symbol: 'dam³', name: 'Dekametreküp', exp10: 12 },
      { symbol: 'm³', name: 'Metreküp', exp10: 9, bridgeNote: '= 1.000 L (1 kL)' },
      { symbol: 'dm³', name: 'Desimetreküp', exp10: 6, bridgeNote: '= 1 L' },
      { symbol: 'cm³', name: 'Santimetreküp', exp10: 3, bridgeNote: '= 1 mL' },
      { symbol: 'mm³', name: 'Milimetreküp', exp10: 0 },
    ],
    presets: [
      { label: '1,2 m³ → dm³', value: '1,2', from: 'm³', to: 'dm³' },
      { label: '0,5 dm³ → cm³', value: '0,5', from: 'dm³', to: 'cm³' },
      { label: '25.000 cm³ → dm³', value: '25000', from: 'cm³', to: 'dm³' },
      { label: '2 m³ → cm³', value: '2', from: 'm³', to: 'cm³' },
    ],
  },
  {
    key: 'liquid',
    label: 'Sıvı Ölçüleri (kL → mL)',
    shortLabel: 'Sıvı',
    stepBase: 10,
    stepExp: 1,
    stepRule: 'Her basamak inerken ×10 · çıkarken ÷10',
    accentHex: '#0d9488',
    summary:
      'Sıvı ölçüleri kendi içinde 10’ar kat büyür ve küçülür. Litrenin en önemli dostu desimetreküptür: 1 L = 1 dm³.',
    pitfallTitle: 'Litreyi (L) cm³ ile karıştırmak',
    pitfallText:
      '1 L = 1.000 mL’dir. 1 mL = 1 cm³ olduğu için 1 L = 1.000 cm³ eder. Yani 1 L = 1 dm³ = 1.000 cm³ = 1.000 mL!',
    defaultFrom: 'L',
    defaultTo: 'mL',
    defaultValue: '2,5',
    units: [
      { symbol: 'kL', name: 'Kilolitre', exp10: 6, bridgeNote: '= 1 m³' },
      { symbol: 'hL', name: 'Hektolitre', exp10: 5 },
      { symbol: 'daL', name: 'Dekalitre', exp10: 4 },
      { symbol: 'L', name: 'Litre', exp10: 3, bridgeNote: '= 1 dm³' },
      { symbol: 'dL', name: 'Desilitre', exp10: 2 },
      { symbol: 'cL', name: 'Santilitre', exp10: 1 },
      { symbol: 'mL', name: 'Mililitre', exp10: 0, bridgeNote: '= 1 cm³' },
    ],
    presets: [
      { label: '2,5 L → mL', value: '2,5', from: 'L', to: 'mL' },
      { label: '350 mL → L', value: '350', from: 'mL', to: 'L' },
      { label: '4 L → cL', value: '4', from: 'L', to: 'cL' },
      { label: '0,75 kL → L', value: '0,75', from: 'kL', to: 'L' },
    ],
  },
];

export function getUnitFamily(key: UnitFamilyKey): UnitFamilyDef {
  return UNIT_FAMILIES.find((f) => f.key === key) ?? UNIT_FAMILIES[0];
}

/**
 * Parses a Turkish or standard decimal string (e.g. "1,5", "1.5", "1.250,5", " 250 ")
 * into a canonical decimal string using '.' as separator, without floating-point errors.
 */
export function parseDecimalInput(raw: string): string | null {
  const cleaned = raw.trim().replace(/\s+/g, '');
  if (!cleaned) return null;

  let normalized = cleaned;
  // If both '.' and ',' exist, assume '.' is thousands separator and ',' is decimal (Turkish format).
  if (normalized.includes('.') && normalized.includes(',')) {
    normalized = normalized.replace(/\./g, '').replace(',', '.');
  } else if (normalized.includes(',')) {
    normalized = normalized.replace(',', '.');
  } else if (/^-?\d{1,3}(\.\d{3})+$/.test(normalized)) {
    // e.g. "1.250" or "2.500.000" — treat '.' as thousands separator
    normalized = normalized.replace(/\./g, '');
  }

  if (!/^[+-]?\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }

  // Remove leading '+'
  return normalized.replace(/^\+/, '');
}

/**
 * Shifts a canonical decimal string (e.g. "1.5") by 10^shift exactly using string manipulation.
 * Positive shift multiplies by 10^shift; negative shift divides by 10^|shift|.
 */
export function shiftDecimalByPowerOfTen(canonical: string, shift: number): string {
  const isNeg = canonical.startsWith('-');
  const unsigned = isNeg ? canonical.slice(1) : canonical;
  const [intPart = '0', fracPart = ''] = unsigned.split('.');

  let digits = intPart + fracPart;
  let decimalPos = intPart.length + shift;

  // Trim unnecessary leading zeros before positioning, preserving at least one zero
  if (digits.replace(/0/g, '') === '') {
    return '0';
  }

  if (decimalPos <= 0) {
    digits = '0'.repeat(1 - decimalPos) + digits;
    decimalPos = 1;
  } else if (decimalPos >= digits.length) {
    digits = digits + '0'.repeat(decimalPos - digits.length);
    decimalPos = digits.length;
  }

  let outInt = digits.slice(0, decimalPos).replace(/^0+(?=\d)/, '') || '0';
  const outFrac = digits.slice(decimalPos).replace(/0+$/, '');

  const sign = isNeg && (outInt !== '0' || outFrac !== '') ? '-' : '';
  return outFrac ? `${sign}${outInt}.${outFrac}` : `${sign}${outInt}`;
}

/**
 * Formats a canonical decimal string in clean Turkish style:
 * thousands separator '.' and decimal separator ','.
 */
export function formatCanonicalTr(canonical: string): string {
  const isNeg = canonical.startsWith('-');
  const unsigned = isNeg ? canonical.slice(1) : canonical;
  const [intPart = '0', fracPart = ''] = unsigned.split('.');

  const groupedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const groupedFrac = fracPart ? fracPart.replace(/(\d{3})(?=\d)/g, '$1 ') : '';

  const sign = isNeg && (intPart !== '0' || fracPart !== '') ? '-' : '';
  return fracPart ? `${sign}${groupedInt},${groupedFrac}` : `${sign}${groupedInt}`;
}

/** Formats a power of 10 cleanly with Unicode superscripts (e.g. 10⁶, 10⁻³). */
const SUPERSCRIPT_MAP: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

export function toSuperscript(n: number): string {
  return String(n)
    .split('')
    .map((ch) => SUPERSCRIPT_MAP[ch] ?? ch)
    .join('');
}

export function formatPowerOfTen(exp: number): string {
  if (exp === 0) return '1';
  return `10${toSuperscript(exp)}`;
}

/** Formats a canonical number as Turkish scientific notation (a × 10ⁿ) when helpful. */
export function formatScientificTr(canonical: string): string {
  const isNeg = canonical.startsWith('-');
  const unsigned = isNeg ? canonical.slice(1) : canonical;
  const [rawInt = '0', rawFrac = ''] = unsigned.split('.');
  const combined = rawInt + rawFrac;
  const firstNonZeroIdx = combined.search(/[1-9]/);
  if (firstNonZeroIdx === -1) return '0';

  const exponent = rawInt.length - 1 - firstNonZeroIdx;
  const sigDigits = combined.slice(firstNonZeroIdx).replace(/0+$/, '');
  const mantissa =
    sigDigits.length > 1 ? `${sigDigits[0]},${sigDigits.slice(1)}` : sigDigits[0];

  const sign = isNeg ? '-' : '';
  return `${sign}${mantissa} × 10${toSuperscript(exponent)}`;
}

export interface StepSegment {
  fromSymbol: string;
  toSymbol: string;
  factorLabel: string;
  zerosCount: number;
  runningCanonical: string;
}

export interface ConversionResult {
  inputCanonical: string;
  outputCanonical: string;
  expDiff: number; // from.exp10 - to.exp10 (positive means multiplying / going down)
  direction: 'down' | 'up' | 'same';
  rungJumpCount: number;
  factorLabel: string;
  steps: StepSegment[];
  hasSpecialTonJump: boolean;
  areaOrVolumeWarning: string | null;
}

export function computeConversion(
  family: UnitFamilyDef,
  rawValue: string,
  fromSymbol: string,
  toSymbol: string
): ConversionResult | null {
  const canonical = parseDecimalInput(rawValue);
  if (canonical === null) return null;

  const fromIdx = family.units.findIndex((u) => u.symbol === fromSymbol);
  const toIdx = family.units.findIndex((u) => u.symbol === toSymbol);
  if (fromIdx === -1 || toIdx === -1) return null;

  const fromUnit = family.units[fromIdx];
  const toUnit = family.units[toIdx];
  const expDiff = fromUnit.exp10 - toUnit.exp10;
  const outputCanonical = shiftDecimalByPowerOfTen(canonical, expDiff);
  const direction: 'down' | 'up' | 'same' =
    expDiff > 0 ? 'down' : expDiff < 0 ? 'up' : 'same';

  const steps: StepSegment[] = [];
  let running = canonical;

  if (fromIdx !== toIdx) {
    const dir = toIdx > fromIdx ? 1 : -1;
    for (let i = fromIdx; i !== toIdx; i += dir) {
      const a = family.units[i];
      const b = family.units[i + dir];
      const stepExp = a.exp10 - b.exp10;
      const absExp = Math.abs(stepExp);
      const factorNumber = Math.pow(10, absExp).toLocaleString('tr-TR');
      running = shiftDecimalByPowerOfTen(running, stepExp);
      steps.push({
        fromSymbol: a.symbol,
        toSymbol: b.symbol,
        factorLabel: stepExp > 0 ? `×${factorNumber}` : `÷${factorNumber}`,
        zerosCount: absExp,
        runningCanonical: running,
      });
    }
  }

  const hasSpecialTonJump =
    family.key === 'mass' &&
    ((fromSymbol === 't' && toSymbol !== 't') || (fromSymbol !== 't' && toSymbol === 't'));

  let areaOrVolumeWarning: string | null = null;
  if (family.key === 'area' && fromIdx !== toIdx) {
    areaOrVolumeWarning = `Alan biriminde her basamak 10 değil 100 kat değişir (${Math.abs(
      fromIdx - toIdx
    )} basamak → ${formatPowerOfTen(Math.abs(expDiff))}).`;
  } else if (family.key === 'volume' && fromIdx !== toIdx) {
    areaOrVolumeWarning = `Hacim biriminde her basamak 100 değil 1.000 kat değişir (${Math.abs(
      fromIdx - toIdx
    )} basamak → ${formatPowerOfTen(Math.abs(expDiff))}).`;
  } else if (hasSpecialTonJump) {
    areaOrVolumeWarning =
      'Ton (t) ile kilogram (kg) arasında 1 basamak görünse de 10 değil 1.000 kat (3 sıfır) fark vardır!';
  } else if (
    family.key === 'mass' &&
    ((fromSymbol === 'kg' && toSymbol === 'mg') || (fromSymbol === 'mg' && toSymbol === 'kg'))
  ) {
    areaOrVolumeWarning =
      'Dikkat! kg → mg arası 6 basamaktır (10⁶ = 1.000.000). Sadece 1.000 yazarsan gramda durmuş olursun.';
  }

  const absDiff = Math.abs(expDiff);
  const factorStr =
    absDiff === 0
      ? '×1'
      : absDiff <= 9
      ? `${direction === 'down' ? '×' : '÷'}${Math.pow(10, absDiff).toLocaleString('tr-TR')}`
      : `${direction === 'down' ? '×' : '÷'}${formatPowerOfTen(absDiff)}`;

  return {
    inputCanonical: canonical,
    outputCanonical,
    expDiff,
    direction,
    rungJumpCount: Math.abs(fromIdx - toIdx),
    factorLabel: factorStr,
    steps,
    hasSpecialTonJump,
    areaOrVolumeWarning,
  };
}

// ---------------------------------------------------------------------------
// Practice Question Bank & Mistake Diagnosis
// ---------------------------------------------------------------------------

export type PracticeDifficulty = 'kolay' | 'orta' | 'zor';
export type PracticeCategory = 'mixed' | 'mass' | 'length' | 'area' | 'volume-liquid';

export interface PracticeQuestion {
  id: string;
  category: Exclude<PracticeCategory, 'mixed'>;
  categoryLabel: string;
  difficulty: PracticeDifficulty;
  prompt: string;
  inputValue: string;
  fromUnit: string;
  toUnit: string;
  /** Canonical decimal string ('.' separator) for exact comparison. */
  answerCanonical: string;
  hint: string;
  explanation: string;
  /** Short misconception note for this specific conversion. */
  commonTrap: string;
}

export const PRACTICE_QUESTIONS: PracticeQuestion[] = [
  // KÜTLE — Kolay
  {
    id: 'm-1',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'kolay',
    prompt: '3 kg kaç gramdır (g)?',
    inputValue: '3',
    fromUnit: 'kg',
    toUnit: 'g',
    answerCanonical: '3000',
    hint: 'kg → hg → dag → g: 3 basamak aşağı in, yani 1.000 ile çarp.',
    explanation: '3 × 1.000 = 3.000 g.',
    commonTrap: 'kg ile g arasında 100 değil 1.000 kat fark vardır.',
  },
  {
    id: 'm-2',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'kolay',
    prompt: '2 g kaç miligramdır (mg)?',
    inputValue: '2',
    fromUnit: 'g',
    toUnit: 'mg',
    answerCanonical: '2000',
    hint: 'g → dg → cg → mg: 3 basamak aşağı in (×1.000).',
    explanation: '2 × 1.000 = 2.000 mg.',
    commonTrap: 'g’den mg’ye inerken dg ve cg basamaklarını atlama.',
  },
  {
    id: 'm-3',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'kolay',
    prompt: '4 ton (t) kaç kilogramdır (kg)?',
    inputValue: '4',
    fromUnit: 't',
    toUnit: 'kg',
    answerCanonical: '4000',
    hint: 'Ton ile kg arasında özel 3 sıfırlık sıçrama vardır: 1 t = 1.000 kg.',
    explanation: '4 × 1.000 = 4.000 kg.',
    commonTrap: '1 t = 100 kg sanma! 1 t = 1.000 kg’dır.',
  },
  // KÜTLE — Orta
  {
    id: 'm-4',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'orta',
    prompt: '1,5 kg kaç miligramdır (mg)?',
    inputValue: '1,5',
    fromUnit: 'kg',
    toUnit: 'mg',
    answerCanonical: '1500000',
    hint: 'Önce g’ye çevir (×1.000), sonra mg’ye çevir (bir daha ×1.000).',
    explanation: '1,5 kg = 1.500 g = 1.500.000 mg (6 sıfır kaydır).',
    commonTrap: '1.500 yazarsan gramda durmuş olursun; mg için 1.000 ile daha çarp.',
  },
  {
    id: 'm-5',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'orta',
    prompt: '750 mg kaç gramdır (g)?',
    inputValue: '750',
    fromUnit: 'mg',
    toUnit: 'g',
    answerCanonical: '0.75',
    hint: 'mg’den g’ye 3 basamak yukarı çık, yani virgülü 3 basamak sola kaydır.',
    explanation: '750 ÷ 1.000 = 0,75 g.',
    commonTrap: 'Yukarı çıkarken çarpmak yerine bölmelisin.',
  },
  {
    id: 'm-6',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'orta',
    prompt: '2.450 g kaç kilogramdır (kg)?',
    inputValue: '2.450',
    fromUnit: 'g',
    toUnit: 'kg',
    answerCanonical: '2.45',
    hint: '3 basamak yukarı çık: 2.450 ÷ 1.000.',
    explanation: '2.450 ÷ 1.000 = 2,45 kg.',
    commonTrap: 'Virgülü 2 değil 3 basamak sola kaydırmalısın.',
  },
  // KÜTLE — Zor
  {
    id: 'm-7',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'zor',
    prompt: '0,04 kg kaç miligramdır (mg)?',
    inputValue: '0,04',
    fromUnit: 'kg',
    toUnit: 'mg',
    answerCanonical: '40000',
    hint: 'Virgülü sağa 6 basamak kaydır: ilk 2 adımda 4 olur, kalan 4 adımda 4 sıfır ekle.',
    explanation: '0,04 kg = 40 g = 40.000 mg.',
    commonTrap: 'Ondalıkta ilk iki basamak virgülü kurtarır, sıfır sayarken bunları unutma.',
  },
  {
    id: 'm-8',
    category: 'mass',
    categoryLabel: 'Kütle',
    difficulty: 'zor',
    prompt: '0,25 t kaç gramdır (g)?',
    inputValue: '0,25',
    fromUnit: 't',
    toUnit: 'g',
    answerCanonical: '250000',
    hint: 'Önce kg’ye çevir (0,25 × 1.000 = 250 kg), sonra g’ye çevir (×1.000).',
    explanation: '0,25 t = 250 kg = 250.000 g.',
    commonTrap: 'Ton → g arası toplam 10⁶ (6 sıfır) kat fark vardır.',
  },

  // UZUNLUK — Kolay / Orta / Zor
  {
    id: 'l-1',
    category: 'length',
    categoryLabel: 'Uzunluk',
    difficulty: 'kolay',
    prompt: '5 m kaç santimetredir (cm)?',
    inputValue: '5',
    fromUnit: 'm',
    toUnit: 'cm',
    answerCanonical: '500',
    hint: 'm → dm → cm: 2 basamak aşağı in (×100).',
    explanation: '5 × 100 = 500 cm.',
    commonTrap: 'm ile cm arasında dm basamağı olduğu için 10 değil 100 kat vardır.',
  },
  {
    id: 'l-2',
    category: 'length',
    categoryLabel: 'Uzunluk',
    difficulty: 'kolay',
    prompt: '3,2 km kaç metredir (m)?',
    inputValue: '3,2',
    fromUnit: 'km',
    toUnit: 'm',
    answerCanonical: '3200',
    hint: 'km → hm → dam → m: 3 basamak aşağı in (×1.000).',
    explanation: '3,2 × 1.000 = 3.200 m.',
    commonTrap: 'Virgülü 1 basamak sağa kaydırıp 32 yaptıktan sonra 2 sıfır daha ekle.',
  },
  {
    id: 'l-3',
    category: 'length',
    categoryLabel: 'Uzunluk',
    difficulty: 'orta',
    prompt: '45 mm kaç metredir (m)?',
    inputValue: '45',
    fromUnit: 'mm',
    toUnit: 'm',
    answerCanonical: '0.045',
    hint: 'mm → cm → dm → m: 3 basamak yukarı çık (÷1.000).',
    explanation: '45 ÷ 1.000 = 0,045 m.',
    commonTrap: '45 sayısında 3 basamak sola giderken başa bir sıfır daha gerekir (0,045).',
  },
  {
    id: 'l-4',
    category: 'length',
    categoryLabel: 'Uzunluk',
    difficulty: 'zor',
    prompt: '0,06 km kaç santimetredir (cm)?',
    inputValue: '0,06',
    fromUnit: 'km',
    toUnit: 'cm',
    answerCanonical: '6000',
    hint: 'km → m (×1.000 = 60 m), sonra m → cm (×100 = 6.000 cm).',
    explanation: '0,06 × 10⁵ = 6.000 cm.',
    commonTrap: 'km ile cm arasında 5 basamak (10⁵) vardır.',
  },

  // ALAN — Kolay / Orta / Zor
  {
    id: 'a-1',
    category: 'area',
    categoryLabel: 'Alan',
    difficulty: 'kolay',
    prompt: '3 m² kaç desimetrekaredir (dm²)?',
    inputValue: '3',
    fromUnit: 'm²',
    toUnit: 'dm²',
    answerCanonical: '300',
    hint: 'Alan biriminde 1 basamak aşağı inerken 10 değil 100 ile çarparız!',
    explanation: '3 × 100 = 300 dm².',
    commonTrap: 'Uzunluk gibi 10 ile çarpma! Alan iki boyutlu olduğu için ×100.',
  },
  {
    id: 'a-2',
    category: 'area',
    categoryLabel: 'Alan',
    difficulty: 'kolay',
    prompt: '2 hektar (ha = hm²) kaç metrekaredir (m²)?',
    inputValue: '2',
    fromUnit: 'hm²',
    toUnit: 'm²',
    answerCanonical: '20000',
    hint: '1 ha = 1 hm² = 10.000 m²’dir (2 alan basamağı = 4 sıfır).',
    explanation: '2 × 10.000 = 20.000 m².',
    commonTrap: '1 hektar 1.000 m² değil (o dekar/dönümdür), 10.000 m²’dir.',
  },
  {
    id: 'a-3',
    category: 'area',
    categoryLabel: 'Alan',
    difficulty: 'orta',
    prompt: '4 m² kaç santimetrekaredir (cm²)?',
    inputValue: '4',
    fromUnit: 'm²',
    toUnit: 'cm²',
    answerCanonical: '40000',
    hint: 'm² → dm² (×100) → cm² (bir daha ×100). Toplam 4 sıfır ekle!',
    explanation: '4 × 10.000 = 40.000 cm².',
    commonTrap: 'En sık yapılan hata 400 cm² demektir. 1 m² = 10.000 cm²’dir!',
  },
  {
    id: 'a-4',
    category: 'area',
    categoryLabel: 'Alan',
    difficulty: 'orta',
    prompt: '650 cm² kaç desimetrekaredir (dm²)?',
    inputValue: '650',
    fromUnit: 'cm²',
    toUnit: 'dm²',
    answerCanonical: '6.5',
    hint: '1 basamak yukarı çıkarken 100’e böl (virgül 2 basamak sola).',
    explanation: '650 ÷ 100 = 6,5 dm².',
    commonTrap: '10’a bölüp 65 yazma! Alanda her basamak 2 sıfırdır.',
  },
  {
    id: 'a-5',
    category: 'area',
    categoryLabel: 'Alan',
    difficulty: 'zor',
    prompt: '0,05 km² kaç metrekaredir (m²)?',
    inputValue: '0,05',
    fromUnit: 'km²',
    toUnit: 'm²',
    answerCanonical: '50000',
    hint: 'km² → hm² → dam² → m²: 3 alan basamağı = 6 sıfır (×1.000.000).',
    explanation: '0,05 × 1.000.000 = 50.000 m².',
    commonTrap: '3 alan basamağında 3 değil 6 sıfır kaydırılır.',
  },
  {
    id: 'a-6',
    category: 'area',
    categoryLabel: 'Alan',
    difficulty: 'zor',
    prompt: '3,5 dönüm (daa = dam²) kaç metrekaredir (m²)?',
    inputValue: '3,5',
    fromUnit: 'dam²',
    toUnit: 'm²',
    answerCanonical: '3500',
    hint: '1 dönüm (dekar) = 1.000 m²’dir.',
    explanation: '3,5 × 1.000 = 3.500 m².',
    commonTrap: '1 dönüm (daa) = 1.000 m²; 1 hektar (ha) = 10.000 m².',
  },

  // HACİM & SIVI — Kolay / Orta / Zor
  {
    id: 'v-1',
    category: 'volume-liquid',
    categoryLabel: 'Hacim ve Sıvı',
    difficulty: 'kolay',
    prompt: '2 m³ kaç desimetreküptür (dm³)?',
    inputValue: '2',
    fromUnit: 'm³',
    toUnit: 'dm³',
    answerCanonical: '2000',
    hint: 'Hacimde her basamak 1.000 kat değişir (3 sıfır).',
    explanation: '2 × 1.000 = 2.000 dm³ (aynı zamanda 2.000 L).',
    commonTrap: 'Hacim üç boyutlu olduğu için 100 değil 1.000 ile çarpılır.',
  },
  {
    id: 'v-2',
    category: 'volume-liquid',
    categoryLabel: 'Hacim ve Sıvı',
    difficulty: 'kolay',
    prompt: '4,5 dm³ kaç litredir (L)?',
    inputValue: '4,5',
    fromUnit: 'dm³',
    toUnit: 'L',
    answerCanonical: '4.5',
    hint: 'Altın köprüyü hatırla: 1 dm³ tam olarak 1 litreye eşittir!',
    explanation: '1 dm³ = 1 L olduğundan 4,5 dm³ = 4,5 L’dir.',
    commonTrap: 'Burada çarpma veya bölme yapılmaz; dm³ ile L birebir aynı hacimdir.',
  },
  {
    id: 'v-3',
    category: 'volume-liquid',
    categoryLabel: 'Hacim ve Sıvı',
    difficulty: 'orta',
    prompt: '1,5 L kaç santimetreküptür (cm³)?',
    inputValue: '1,5',
    fromUnit: 'L',
    toUnit: 'cm³',
    answerCanonical: '1500',
    hint: '1 L = 1.000 mL ve 1 mL = 1 cm³ olduğu için 1.000 ile çarp.',
    explanation: '1,5 L = 1.500 mL = 1.500 cm³.',
    commonTrap: 'Litreyi dm³ yerine cm³ ile eşit sanma; 1 L = 1.000 cm³’tür.',
  },
  {
    id: 'v-4',
    category: 'volume-liquid',
    categoryLabel: 'Hacim ve Sıvı',
    difficulty: 'orta',
    prompt: '3.400 cm³ kaç litredir (L)?',
    inputValue: '3.400',
    fromUnit: 'cm³',
    toUnit: 'L',
    answerCanonical: '3.4',
    hint: '3.400 cm³ = 3.400 mL. Litreye çıkmak için 1.000’e böl.',
    explanation: '3.400 cm³ = 3,4 dm³ = 3,4 L.',
    commonTrap: 'cm³’ten L’ye çıkarken 100’e değil 1.000’e bölünür.',
  },
  {
    id: 'v-5',
    category: 'volume-liquid',
    categoryLabel: 'Hacim ve Sıvı',
    difficulty: 'zor',
    prompt: '0,4 m³ kaç litredir (L)?',
    inputValue: '0,4',
    fromUnit: 'm³',
    toUnit: 'L',
    answerCanonical: '400',
    hint: '1 m³ = 1.000 dm³ = 1.000 L olduğu için virgülü 3 basamak sağa kaydır.',
    explanation: '0,4 × 1.000 = 400 dm³ = 400 L.',
    commonTrap: '1 m³ = 1.000 L eşitliğini unutma.',
  },
  {
    id: 'v-6',
    category: 'volume-liquid',
    categoryLabel: 'Hacim ve Sıvı',
    difficulty: 'zor',
    prompt: '0,02 m³ kaç santimetreküptür (cm³)?',
    inputValue: '0,02',
    fromUnit: 'm³',
    toUnit: 'cm³',
    answerCanonical: '20000',
    hint: 'm³ → dm³ (×1.000 = 20 dm³) → cm³ (×1.000 = 20.000 cm³).',
    explanation: '0,02 × 10⁶ = 20.000 cm³.',
    commonTrap: 'm³’ten cm³’e 2 hacim basamağı vardır → toplam 6 sıfır (10⁶).',
  },
];

/**
 * Diagnoses the exact mistake a student likely made based on ratio of their answer to the correct one.
 */
export function diagnoseMistake(
  userCanonical: string,
  correctCanonical: string,
  question: PracticeQuestion
): string {
  const u = Number(userCanonical);
  const c = Number(correctCanonical);
  if (!Number.isFinite(u) || !Number.isFinite(c) || u === 0 || c === 0) {
    return question.commonTrap;
  }

  const ratio = u / c;
  // Detect exact power-of-10 shift error
  const log10 = Math.log10(Math.abs(ratio));
  const rounded = Math.round(log10);

  if (u * c > 0 && Math.abs(log10 - rounded) < 0.001 && rounded !== 0) {
    const absPow = Math.abs(rounded);
    if (question.category === 'area' && absPow === 1) {
      return rounded < 0
        ? '1 sıfır eksik! Alan birimlerinde her basamak 10 değil 100 katıdır.'
        : '1 sıfır fazla! Alan basamağını doğru yöne ama 1 sıfır fazla kaydırdın.';
    }
    if (question.category === 'volume-liquid' && (absPow === 1 || absPow === 2)) {
      return `Tam ${absPow} sıfır ${
        rounded < 0 ? 'eksik' : 'fazla'
      }! Hacim birimlerinde her basamak 1.000 (3 sıfır) katıdır.`;
    }
    return rounded < 0
      ? `Sayıyı tam ${absPow} sıfır (${formatPowerOfTen(absPow)} kat) küçük buldun. ${question.commonTrap}`
      : `Sayıyı tam ${absPow} sıfır (${formatPowerOfTen(absPow)} kat) büyük buldun. ${question.commonTrap}`;
  }

  // Inverse direction error (e.g., divided instead of multiplied)
  if (Math.abs(u - 1 / c) < 0.0001) {
    return 'Çarpma yerine bölme (veya tam tersi) yapmışsın. Büyük birimden küçüğe inerken sayı büyür!';
  }

  return question.commonTrap;
}

// ---------------------------------------------------------------------------
// Quick Quiz Items (LabQuizPanel)
// ---------------------------------------------------------------------------

export const UNIT_CONVERSION_QUIZ: LabQuizItem[] = [
  {
    id: 'uc-1',
    question: 'Bir ilacın kutusunda 0,5 g etken madde yazıyor. Bu miktar kaç miligramdır (mg)?',
    options: ['50 mg', '500 mg', '5.000 mg', '5 mg'],
    correctIndex: 1,
    explanation: 'Gramdan miligrama 3 basamak inilir (×1.000). 0,5 × 1.000 = 500 mg.',
  },
  {
    id: 'uc-2',
    question: '2,4 kilogramlık bir paket pirinç toplam kaç miligramdır (mg)?',
    options: ['2.400 mg', '24.000 mg', '240.000 mg', '2.400.000 mg'],
    correctIndex: 3,
    explanation: 'kg → g (×1.000 = 2.400 g), g → mg (×1.000 = 2.400.000 mg). Toplam 6 basamak!',
  },
  {
    id: 'uc-3',
    question: 'Alanı 3 m² olan bir sınıf panosu kaç santimetrekaredir (cm²)?',
    options: ['300 cm²', '3.000 cm²', '30.000 cm²', '300.000 cm²'],
    correctIndex: 2,
    explanation: 'Alanda her basamak ×100’dür. 3 m² = 300 dm² = 30.000 cm².',
  },
  {
    id: 'uc-4',
    question: 'Bir çiftçinin 1,5 hektar (ha) tarlası vardır. Bu tarla kaç metrekaredir (m²)?',
    options: ['1.500 m²', '15.000 m²', '150.000 m²', '150 m²'],
    correctIndex: 1,
    explanation: '1 ha = 1 hm² = 10.000 m² olduğundan 1,5 × 10.000 = 15.000 m².',
  },
  {
    id: 'uc-5',
    question: 'Hacmi 1,2 m³ olan bir su deposu en fazla kaç litre (L) su alır?',
    options: ['12 L', '120 L', '1.200 L', '12.000 L'],
    correctIndex: 2,
    explanation: '1 m³ = 1.000 dm³ ve 1 dm³ = 1 L olduğu için 1,2 × 1.000 = 1.200 L.',
  },
  {
    id: 'uc-6',
    question: 'Aşağıdaki hacim–sıvı eşitliklerinden hangisi YANLIŞTIR?',
    options: ['1 dm³ = 1 L', '1 cm³ = 1 mL', '1 m³ = 1.000 L', '1 L = 1 cm³'],
    correctIndex: 3,
    explanation: '1 L = 1 dm³ = 1.000 cm³ = 1.000 mL’dir. 1 cm³ yalnızca 1 mL’ye eşittir.',
  },
  {
    id: 'uc-7',
    question: 'Bir şişede 750 cm³ meyve suyu vardır. Bu şişede kaç litre (L) meyve suyu bulunur?',
    options: ['0,075 L', '0,75 L', '7,5 L', '75 L'],
    correctIndex: 1,
    explanation: '750 cm³ = 750 mL’dir. Litreye çevirmek için 1.000’e böleriz: 750 ÷ 1.000 = 0,75 L.',
  },
  {
    id: 'uc-8',
    question: 'Kamyonun taşıdığı 3,05 tonluk yükün kütlesi kaç kilogramdır (kg)?',
    options: ['305 kg', '3.050 kg', '30.500 kg', '3.500 kg'],
    correctIndex: 1,
    explanation: '1 t = 1.000 kg olduğundan 3,05 × 1.000 = 3.050 kg.',
  },
];
