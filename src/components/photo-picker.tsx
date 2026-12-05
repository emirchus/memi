"use client";

import { useEffect, useMemo } from "react";
import { ImagePlus, X } from "lucide-react";
import { Label } from "@/components/ui/label";

type Props = {
  label: string;
  hint?: string;
  files: File[];
  onChange: (files: File[]) => void;
  max: number;
};

export function PhotoPicker({ label, hint, files, onChange, max }: Props) {
  const urls = useMemo(() => files.map((f) => URL.createObjectURL(f)), [files]);
  useEffect(() => () => urls.forEach((u) => URL.revokeObjectURL(u)), [urls]);

  const add = (list: FileList | null) => {
    if (!list) return;
    const next = [...files, ...Array.from(list)].slice(0, max);
    onChange(next);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      {hint && <p className="text-sm text-muted-foreground">{hint}</p>}
      <div className="flex flex-wrap gap-3">
        {files.map((f, i) => (
          <div key={i} className="pop-in sticker relative size-24 overflow-hidden rounded-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={urls[i]} alt={f.name} className="size-full object-cover" />
            <button
              type="button"
              aria-label="Quitar foto"
              onClick={() => onChange(files.filter((_, j) => j !== i))}
              className="absolute right-1 top-1 rounded-full bg-black/60 p-1 text-white"
            >
              <X className="size-3" />
            </button>
          </div>
        ))}
        {files.length < max && (
          <label className="flex size-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-foreground/50 text-xs font-semibold text-muted-foreground transition hover:-rotate-3 hover:bg-primary/40 active:scale-95">
            <ImagePlus className="size-5" />
            Agregar
            <input
              type="file"
              accept="image/*"
              multiple={max > 1}
              className="sr-only"
              onChange={(e) => {
                add(e.target.files);
                e.target.value = "";
              }}
            />
          </label>
        )}
      </div>
    </div>
  );
}
