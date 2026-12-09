/*
 * Render-time filters on a write-up body. The markdown file on disk is never
 * changed; these run on the string just before it is rendered.
 */

const HEX32 = /\b[0-9a-f]{32}\b/gi;
// A line or a nearby line has to name a flag for a 32-hex value to count as one.
const FLAG_LABEL = /\bflag\b|flag\{|\b(user|root|proof|local)\.txt\b|\b(user|root) flag\b|\bflag[s]?:/i;
// Never mask hashes: lines that talk about hashes or carry hash syntax.
const HASH_HINT = /hash|ntlm|\bnt:|md4|md5|sha1|aes\d|:::|-H\s|krb5|secretsdump|\$/i;
const LOOKBACK = 3;

export const FLAG_MASK = "[flag redacted]";

/** Replace HTB/THM flag values (32 hex characters, labelled as a flag) with FLAG_MASK. */
export function maskFlags(body: string): { body: string; masked: number } {
  let masked = 0;
  const lines = body.split("\n");
  const recent: string[] = []; // last few non-empty lines
  const out = lines.map((line) => {
    let result = line;
    if (HEX32.test(line) && !HASH_HINT.test(line)) {
      const labelled = FLAG_LABEL.test(line) || recent.some((l) => FLAG_LABEL.test(l) && !HASH_HINT.test(l));
      if (labelled) {
        result = line
          .replace(/(?:flag|thm|htb)\{[0-9a-f]{32}\}/gi, () => {
            masked++;
            return FLAG_MASK;
          })
          .replace(HEX32, () => {
            masked++;
            return FLAG_MASK;
          });
      }
    }
    HEX32.lastIndex = 0;
    if (line.trim()) {
      recent.push(line);
      if (recent.length > LOOKBACK) recent.shift();
    }
    return result;
  });
  return { body: out.join("\n"), masked };
}

// HTB challenge flags, e.g. HTB{s0me_text}. "HTB{}" (empty, used in code
// comparisons) is left alone; "HTB{...}" placeholders are masked too, harmlessly.
const HTB_FLAG = /HTB\{[^}\s]+\}/g;

/** Replace HTB{...} challenge flags with FLAG_MASK. Render-time only. */
export function maskHtbFlags(body: string): { body: string; masked: number } {
  let masked = 0;
  const out = body.replace(HTB_FLAG, () => {
    masked++;
    return FLAG_MASK;
  });
  return { body: out, masked };
}

/** Drop a body "**Date:** <importDate>" line: that date was the import date, not when the post was written. */
export function hideImportDate(body: string, importDate?: string): string {
  if (!importDate) return body;
  const esc = importDate.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return body.replace(new RegExp(`^\\*\\*Date:\\*\\*\\s*${esc}\\s*\\r?\\n`, "m"), "");
}
