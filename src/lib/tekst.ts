/** Jednoliterowe słowa (a, i, o, u, w, z) nie zostają na końcu wiersza. */
export const bezSierot = (t: string) => t.replace(/(?<=^|[\s(])([aiouwz])\s+/giu, '$1\u00A0');
