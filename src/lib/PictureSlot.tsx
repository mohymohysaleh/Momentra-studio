import { useRef, useState } from 'react';

/**
 * A picture placeholder. Click it (or drop an image on it) to preview a photo.
 * Replace it with a real <img> once you have the final photos.
 */
export function PictureSlot({ children, style, className, ...rest }: any) {
  const [src, setSrc] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const pick = (file?: File) => {
    if (file && file.type.startsWith('image/')) setSrc(URL.createObjectURL(file));
  };
  return (
    <div
      {...rest}
      className={className}
      style={{ position: 'relative', overflow: 'hidden', cursor: 'pointer', ...style }}
      role="button"
      tabIndex={0}
      onClick={() => input.current?.click()}
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.current?.click(); } }}
      onDragOver={(e) => e.preventDefault()}
      onDrop={(e) => { e.preventDefault(); pick(e.dataTransfer.files?.[0]); }}
    >
      {src ? (
        <img src={src} alt="" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />
      ) : (
        children
      )}
      <input ref={input} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
    </div>
  );
}
