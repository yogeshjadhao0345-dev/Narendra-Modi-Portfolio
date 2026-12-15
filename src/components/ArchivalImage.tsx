import { useState } from 'react';
import { Landmark, Maximize2 } from 'lucide-react';
import type { ArchivalPhoto } from '../data/modiData';

interface ArchivalImageProps {
  photo: ArchivalPhoto;
  className?: string;
  imgClassName?: string;
  aspectClassName?: string;
  priority?: boolean;
  onExpand?: (photo: ArchivalPhoto) => void;
  showOverlayCaption?: boolean;
  darkFrame?: boolean;
}

export function ArchivalImage({
  photo,
  className = '',
  imgClassName = '',
  aspectClassName = '',
  priority = false,
  onExpand,
  showOverlayCaption = false,
  darkFrame = false,
}: ArchivalImageProps) {
  const [failed, setFailed] = useState(false);

  return (
    <div
      className={`group relative overflow-hidden rounded-xl border ${
        darkFrame ? 'border-white/15 bg-navy-mid' : 'border-rule bg-slate-tint'
      } ${aspectClassName} ${className}`}
    >
      {failed ? (
        <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center bg-gradient-to-br from-slate-tint to-[#DFE5EE] p-6 text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-rule bg-white text-navy">
            <Landmark className="h-5 w-5" aria-hidden="true" />
          </div>
          <p className="font-mono text-xs text-sandstone">{photo.figureNumber}</p>
          <p className="mt-1 font-display text-lg font-semibold text-navy">{photo.credit}</p>
          <p className="mt-1 max-w-xs text-xs leading-relaxed text-ink-muted">{photo.caption}</p>
        </div>
      ) : (
        <img
          src={photo.src}
          alt={photo.alt}
          referrerPolicy="no-referrer"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          onError={() => setFailed(true)}
          className={`block h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
            photo.objectPosition ?? 'object-center'
          } ${imgClassName}`}
        />
      )}

      {showOverlayCaption && !failed && (
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B172A]/92 via-[#0B172A]/55 to-transparent px-5 pt-16 pb-5 text-white">
          <p className="font-mono text-[11px] tracking-wide text-white/75">
            {photo.figureNumber} · {photo.credit}
          </p>
          <p className="mt-1 text-sm leading-snug text-white">{photo.caption}</p>
        </div>
      )}

      {onExpand && !failed && (
        <button
          type="button"
          onClick={() => onExpand(photo)}
          aria-label={`Inspect ${photo.figureNumber}: ${photo.caption}`}
          className="absolute top-3 right-3 flex h-10 w-10 items-center justify-center rounded-lg bg-navy/80 text-white opacity-90 backdrop-blur-xs transition-all duration-150 hover:bg-sandstone hover:opacity-100 focus-visible:opacity-100"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
