type ResponsiveImageProps = {
  base: string;
  alt: string;
  sizes: string;
  width: number;
  height: number;
  className?: string;
  eager?: boolean;
  large?: boolean;
  position?: string;
};

export function ResponsiveImage({
  base,
  alt,
  sizes,
  width,
  height,
  className,
  eager = false,
  large = true,
  position,
}: ResponsiveImageProps) {
  const small = `${base}-720.webp`;
  const source = large ? `${base}-1440.webp` : small;

  return (
    <picture className="responsive-picture">
      <source media="(max-width: 767px)" srcSet={small} sizes={sizes} />
      <img
        src={source}
        width={width}
        height={height}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        className={className}
        style={{ objectPosition: position }}
      />
    </picture>
  );
}
