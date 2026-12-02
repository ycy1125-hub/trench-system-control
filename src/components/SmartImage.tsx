import { useState, type ImgHTMLAttributes } from 'react';

interface SmartImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  fallbackSrc?: string;
}

export function SmartImage({
  src,
  fallbackSrc = `${import.meta.env.BASE_URL}images/studio-aluminum-box.jpg`,
  alt = '',
  className = '',
  ...rest
}: SmartImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [failedFallback, setFailedFallback] = useState(false);

  const handleError = () => {
    if (currentSrc !== fallbackSrc && !failedFallback) {
      setCurrentSrc(fallbackSrc);
      setFailedFallback(true);
    }
  };

  return (
    <img
      src={currentSrc}
      alt={alt}
      onError={handleError}
      className={className}
      {...rest}
    />
  );
}
