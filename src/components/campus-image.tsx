type Props = { src: string; alt: string; className?: string; eager?: boolean; sizes?: string };
export function CampusImage({ src, alt, className = '', eager = false, sizes = '100vw' }: Props) {
  const width = src.includes('9d6f9e94') ? 1472 : src.includes('98f27701') ? 1344 : 1216;
  const height = width === 1472 ? 640 : width === 1344 ? 768 : 896;
  const srcSet = `${src}?width=375 375w, ${src}?width=768 768w, ${src}?width=1024 1024w, ${width === 1472 ? `${src}?width=1440 1440w, ` : ''}${src} ${width}w`;
  return (
    <img
      src={src}
      srcSet={srcSet}
      sizes={sizes}
      width={width}
      height={height}
      alt={alt}
      className={className}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : 'auto'}
    />
  );
}
