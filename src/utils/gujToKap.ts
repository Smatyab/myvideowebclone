/**
 * Converts Gujarati Unicode text → KAP024 legacy encoding.
 * This is the reverse of the kapToGujMap in kap-to-uni.ts.
 *
 * Used so that when a user picks a suggestion (Gujarati Unicode from Google Input Tools),
 * the inserted word is encoded in KAP format — matching the existing layer.value encoding.
 */

/**
 * Multi-char Gujarati sequences → KAP024.
 * Order matters: longer/more-specific sequences must come FIRST.
 */
const multiCharSequences: [string, string][] = [
  // 4-char conjuncts
  ['ન્દ્ર', 'g2'],
  ['સ્ત્ર', ':áF'],
  // 3-char conjuncts / special vowels
  ['ક્ષ', '1'],
  ['જ્ઞ', '7'],
  ['ત્ર', 'áF'],
  ['ઔ', 'VF{'],   // multi-char vowel — must precede 'આ'
  ['ઓ', 'VM'],
  ['ઐ', 'V{'],
  ['એ', 'V['],
  ['આ', 'VF'],
  // 2-char conjuncts (ક્ + ...)
  ['ક્ક', '‚'],
  ['ક્ખ', 'SB'],
  ['ક્ગ', 'SU'],
  ['ક્ઘ', 'S3'],
  ['ક્ઙ', 'Så'],
  ['ક્ચ', 'SR'],
  ['ક્છ', 'SK'],
  ['ક્જ', 'SH'],
  ['ક્ઝ', 'Sh'],
  ['ક્ટ', 'S8'],
  ['ક્ઠ', 'S9'],
  ['ક્ડ', 'S0'],
  ['ક્ઢ', 'S-'],
  ['ક્ણ', 'S6'],
  ['ક્ત', 'ST'],
  ['ક્થ', 'SY'],
  ['ક્દ', 'SN'],
  ['ક્ધ', 'SW'],
  ['ક્ન', 'SG'],
  ['ક્પ', 'S5'],
  ['ક્ફ', 'SO'],
  ['ક્બ', 'SA'],
  ['ક્ભ', 'SE'],
  ['ક્મ', 'SD'],
  ['ક્ય', 'SÕ'],
  ['ક્ર', '@'],
  ['ક્લ', 'S,'],
  ['ક્ળ', 'S/'],
  ['ક્વ', 'SJ'],
  ['ક્શ', 'SX'],
  ['ક્સ', 'S;'],
  ['ક્હ', 'SC'],
  ['ક્ષ', 'SQ'],
  // ખ્
  ['ખ્ક', 'bS'],
  ['ખ્ખ', 'bB'],
  // ગ્
  ['ગ્ક', 'uS'],
  ['ગ્ન', 'À'],
  // ન્
  ['ન્ન', 'Å'],
  // દ
  ['દ્ર', '2'],
  // multi-char matras
  ['ૌ', 'F{'],
  ['ૉ', 'F¬'],
  // compound vowels with anusvara
  ['ઇં', 'ó'],
  ['ઈં', 'ô'],
  ['ઉં', 'õ'],
  ['ઊં', 'ö'],
  ['અં', 'V\\'],
];

/**
 * Single Gujarati Unicode char → KAP024 char.
 * Applied AFTER multiCharSequences pass.
 */
const simpleGujToKap: Record<string, string> = {
  // Independent vowels
  'અ': 'V',
  'આ': 'VF',
  'ઇ': '.',
  'ઈ': '>',
  'ઉ': 'p',
  'ઊ': '÷',
  'ઋ': 'k',
  'ૠ': 'Ä',
  'ઑ': 'VF¬',
  'ૐ': 'ø',
  // Consonants
  'ક': 'S',
  'ખ': 'B',
  'ગ': 'U',
  'ઘ': '3',
  'ઙ': 'å',
  'ચ': 'R',
  'છ': 'K',
  'જ': 'H',
  'ઝ': 'h',
  'ઞ': '…',
  'ટ': '8',
  'ઠ': '9',
  'ડ': '0',
  'ઢ': '-',
  'ણ': '6',
  'ત': 'T',
  'થ': 'Y',
  'દ': 'N',
  'ધ': 'W',
  'ન': 'G',
  'પ': '%',
  'ફ': 'O',
  'બ': 'A',
  'ભ': 'E',
  'મ': 'D',
  'ય': 'I',
  'ર': 'Z',
  'લ': 'ÿ',
  'ળ': 'â',
  'વ': 'J',
  'શ': 'X',
  'ષ': 'Q',
  'સ': ':',
  'હ': 'C',
  // Matras (vowel signs)
  'ા': 'F',
  'િ': 'l',
  'ી': 'L',
  'ુ': ']',
  'ૂ': '}',
  'ૃ': 'Þ',
  'ે': '[',
  'ૈ': '{',
  'ો': 'M',
  'ૅ': '¬',
  'ઁ': '«',
  'ં': '\\',
  'ઃ': 'ÿ',
  '઼': '',
  '્': '®',
  // Gujarati digits
  '૦': ')',
  '૧': '!',
  '૨': 'Z',
  '૩': '#',
  '૪': '$',
  '૫': '5',
  '૬': '^',
  '૭': '&',
  '૮': '*',
  '૯': '(',
};

/**
 * Convert a Gujarati Unicode string to KAP024 encoding.
 * First replaces multi-char conjuncts/sequences, then maps remaining single chars.
 */
export function convertGujToKap(gujText: string): string {
  if (!gujText) return '';

  let text = gujText;

  // Step 1: Replace multi-char sequences (order: longest/most specific first)
  for (const [guj, kap] of multiCharSequences) {
    text = text.split(guj).join(kap);
  }

  // Step 2: Map remaining single Gujarati chars
  let result = '';
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    result += simpleGujToKap[ch] !== undefined ? simpleGujToKap[ch] : ch;
  }

  return result;
}

/**
 * Returns true if the string contains any Gujarati Unicode character (U+0A80–U+0AFF).
 */
export function hasGujaratiUnicode(text: string): boolean {
  return /[\u0A80-\u0AFF]/.test(text);
}
