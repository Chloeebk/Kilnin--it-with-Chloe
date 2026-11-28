import { describe, expect, it } from "vitest";
import { pieces } from "./pieces";
import { translations } from "./usePieces";

describe("piece translations", () => {
  for (const [lang, texts] of Object.entries(translations)) {
    it(`every piece has a ${lang} translation with the same shape`, () => {
      for (const p of pieces) {
        const t = texts[p.id];
        expect(t, `${p.id} is missing in pieces.${lang}.ts`).toBeDefined();
        expect(t.steps.length, `${p.id} steps in ${lang}`).toBe(p.steps.length);
        expect(t.materials.length, `${p.id} materials in ${lang}`).toBe(p.materials.length);
        expect(t.story.length, `${p.id} story in ${lang}`).toBe(p.story.length);
        t.steps.forEach((s, i) => expect(Boolean(s.note), `${p.id} step ${i + 1} note in ${lang}`).toBe(Boolean(p.steps[i].note)));
      }
    });
    it(`${lang} has no translations for pieces that don't exist`, () => {
      const ids = new Set(pieces.map((p) => p.id));
      expect(Object.keys(texts).filter((id) => !ids.has(id))).toEqual([]);
    });
  }
});
