const INSETS = {
  md: 'max-h-[calc(100%-2rem)] max-w-[calc(100%-2rem)] sm:max-h-[calc(100%-2.5rem)] sm:max-w-[calc(100%-2.5rem)]',
  lg: 'max-h-[calc(100%-3rem)] max-w-[calc(100%-3rem)] sm:max-h-[calc(100%-4.5rem)] sm:max-w-[calc(100%-4.5rem)]',
};

// Screenshots come in very different shapes (portal crops to wide dashboards),
// so each sits centred in a fixed-ratio frame instead of being cropped.
export default function ScreenshotFrame({ src, alt, ratio = 'aspect-[16/10]', inset = 'lg', radius = 'rounded-2xl', className = '' }) {
  return (
    <div className={`relative overflow-hidden border border-rule bg-surface ${radius} ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`shot-img shadow-float absolute inset-0 m-auto rounded-md ${INSETS[inset]}`}
      />
    </div>
  );
}
