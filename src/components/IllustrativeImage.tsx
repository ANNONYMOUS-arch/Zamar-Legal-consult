import {useState} from 'react';
import {Scale} from 'lucide-react';

interface IllustrativeImageProps {
  src: string;
  alt: string;
  caption?: string;
  className?: string;
  aspectClass?: string;
  eager?: boolean;
}

export function IllustrativeImage({
  src,
  alt,
  caption,
  className = '',
  aspectClass = 'aspect-[4/3]',
  eager = false,
}: IllustrativeImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`overflow-hidden ${className}`}>
      <div
        className={`relative w-full overflow-hidden bg-[#0E1B33] ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={eager ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0E1B33] to-[#162849] p-6 text-center text-[#FAF8F4]">
            <Scale className="mb-3 h-8 w-8 text-[#C2A25E]" aria-hidden="true" />
            <p className="max-w-xs text-xs leading-relaxed text-[#E4DFD5]">
              {alt}
            </p>
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-2.5 text-xs leading-relaxed text-[#5C6470]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
