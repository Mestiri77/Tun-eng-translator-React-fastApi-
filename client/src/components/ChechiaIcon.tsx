import chechiaImage from 'figma:asset/9cdcf5b18a3c8e449e847273ee81300883c37789.png';

interface ChechiaIconProps {
  filled?: boolean;
  className?: string;
}

export function ChechiaIcon({ filled = false, className = "" }: ChechiaIconProps) {
  return (
    <img
      src={chechiaImage}
      alt="Chechia"
      className={className}
      style={{
        opacity: filled ? 1 : 0.3,
        filter: filled ? 'none' : 'grayscale(100%)',
        transition: 'all 0.2s ease',
      }}
    />
  );
}
