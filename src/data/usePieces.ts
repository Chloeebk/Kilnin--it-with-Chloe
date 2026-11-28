import { useMemo } from "react";
import { useLang, type Lang } from "@/i18n";
import { pieces, type Piece, type PieceText } from "./pieces";
import { piecesEs } from "./pieces.es";
import { piecesCa } from "./pieces.ca";

export const translations: Record<Exclude<Lang, "en">, Record<string, PieceText>> = { es: piecesEs, ca: piecesCa };

/** A piece in the given language; falls back to English if it hasn't been translated yet. */
export function localizePiece(piece: Piece, lang: Lang): Piece {
  if (lang === "en") return piece;
  const text = translations[lang][piece.id];
  return text ? { ...piece, ...text } : piece;
}

/** All portfolio pieces in the visitor's language. */
export function usePieces(): Piece[] {
  const { lang } = useLang();
  return useMemo(() => pieces.map((p) => localizePiece(p, lang)), [lang]);
}
