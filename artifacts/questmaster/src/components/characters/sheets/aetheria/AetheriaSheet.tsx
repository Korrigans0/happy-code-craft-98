// Aetheria character sheet: local state, debounced autosave of changed columns
// only, portrait and A4 printing. Layout lives in AetheriaSheetPaper.

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check, Loader2, Printer, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  buildAetheriaPatch, diffPatch, readAetheriaSheet, type AetheriaSheetData,
} from "@/lib/game-systems/aetheria/sheetModel";
import AetheriaSheetPaper from "./AetheriaSheetPaper";
import "./AetheriaSheet.css";

interface AetheriaSheetProps {
  character: any;
  editable?: boolean;
  onSave?: (patch: any) => void;
  onClose?: () => void;
  onEdit?: () => void;
}

const AUTOSAVE_DELAY_MS = 800;
const PRINT_PAGE_STYLE = "@page { size: A4 portrait; margin: 6mm; }";

export default function AetheriaSheet({ character, editable = true, onSave, onClose }: AetheriaSheetProps) {
  const canEdit = !!onSave && editable !== false;
  const [sheet, setSheet] = useState<AetheriaSheetData>(() => readAetheriaSheet(character));
  const [pending, setPending] = useState(false);
  const [printing, setPrinting] = useState(false);

  const sheetRef = useRef(sheet);
  const characterRef = useRef(character);
  const onSaveRef = useRef(onSave);
  characterRef.current = character;
  onSaveRef.current = onSave;
  /** Last values handed to onSave; a new character has none, so its first save is complete. */
  const sentRef = useRef<Record<string, any>>(character?.id ? buildAetheriaPatch(character, sheet) : {});
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const dirtyRef = useRef(false);
  const idRef = useRef<string | undefined>(character?.id);
  /** Character and save handler of the last committed render (the ones a pending edit belongs to). */
  const committedRef = useRef({ character, onSave });

  const flush = useCallback(() => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = null;
    if (!dirtyRef.current) return;
    dirtyRef.current = false;
    const next = buildAetheriaPatch(characterRef.current, sheetRef.current);
    const patch = diffPatch(sentRef.current, next);
    sentRef.current = next;
    if (Object.keys(patch).length > 0) onSaveRef.current?.(patch);
    setPending(false);
  }, []);

  const update = useCallback((change: (prev: AetheriaSheetData) => AetheriaSheetData) => {
    if (!canEdit) return;
    const next = change(sheetRef.current);
    sheetRef.current = next;
    setSheet(next);
    dirtyRef.current = true;
    setPending(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(flush, AUTOSAVE_DELAY_MS);
  }, [canEdit, flush]);

  // Follow the stored character (other views, the table, another device) unless
  // an edit is waiting to be saved; switching character always resets the sheet.
  useEffect(() => {
    const previousId = idRef.current;
    idRef.current = character?.id;
    const switched = !!previousId && character?.id !== previousId;
    if (switched) {
      // Edits still waiting belong to the previous character: save them there, never on the new one.
      if (dirtyRef.current) {
        const previous = committedRef.current;
        const patch = diffPatch(sentRef.current, buildAetheriaPatch(previous.character, sheetRef.current));
        if (Object.keys(patch).length > 0) previous.onSave?.(patch);
      }
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      dirtyRef.current = false;
      setPending(false);
    }
    if (switched || !dirtyRef.current) {
      const fresh = readAetheriaSheet(character);
      sheetRef.current = fresh;
      setSheet(fresh);
      if (character?.id) sentRef.current = buildAetheriaPatch(character, fresh);
    }
  }, [character]);

  // Declared after the switch effect so it still sees the previous render there.
  useEffect(() => {
    committedRef.current = { character, onSave };
  });

  // Never lose the last keystrokes: save on close, reload or tab switch.
  useEffect(() => {
    window.addEventListener("pagehide", flush);
    return () => {
      window.removeEventListener("pagehide", flush);
      flush();
    };
  }, [flush]);

  useEffect(() => {
    if (!printing) return;
    const style = document.createElement("style");
    style.textContent = PRINT_PAGE_STYLE;
    document.head.appendChild(style);
    document.body.classList.add("ae-printing");
    const done = () => setPrinting(false);
    window.addEventListener("afterprint", done);
    const frame = requestAnimationFrame(() => window.print());
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("afterprint", done);
      document.body.classList.remove("ae-printing");
      style.remove();
    };
  }, [printing]);

  const savePortrait = canEdit ? (url: string) => onSaveRef.current?.({ avatar_url: url }) : undefined;
  const paperProps = {
    sheet,
    storedLevel: Number(character?.level) || 1,
    avatarUrl: (character?.avatar_url as string | null) ?? null,
  };

  return (
    <div className="flex h-full flex-col bg-background">
      <div className="flex items-center justify-between gap-3 border-b border-border/60 px-3 py-2">
        <div className="min-w-0">
          <p className="truncate font-display text-sm text-primary">{sheet.name || "Nouveau personnage"}</p>
          <p className="flex items-center gap-1.5 text-xs text-muted-foreground" aria-live="polite">
            {!canEdit ? "Lecture seule" : pending ? (
              <><Loader2 className="h-3 w-3 animate-spin" /> Enregistrement…</>
            ) : (
              <><Check className="h-3 w-3" /> Enregistrement automatique</>
            )}
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1">
          <Button size="sm" variant="outline" onClick={() => setPrinting(true)}>
            <Printer className="mr-1.5 h-4 w-4" /> Imprimer
          </Button>
          {onClose && (
            <Button size="icon" variant="ghost" onClick={onClose} aria-label="Fermer la fiche">
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      <div className="ae-wrap min-h-0 flex-1 overflow-y-auto overflow-x-hidden p-2 sm:p-4">
        <AetheriaSheetPaper {...paperProps} canEdit={canEdit} update={update} onPortrait={savePortrait} />
      </div>

      {printing && createPortal(
        <div className="ae-print-root">
          <AetheriaSheetPaper {...paperProps} canEdit={false} print update={update} />
        </div>,
        document.body,
      )}
    </div>
  );
}
