import { cn } from '~/lib/utils';

export default function BrandLogo({
  size = 'md',
  tone = 'brand',
  className,
}: {
  size?: 'sm' | 'md' | 'lg';
  tone?: 'brand' | 'light';
  className?: string;
}) {
  const sizes = {
    sm: 'w-9 h-8',
    md: 'w-10 h-9',
    lg: 'w-12 h-11',
  };

  return (
    <span
      aria-hidden="true"
      className={cn(
        'relative inline-flex items-center justify-center overflow-hidden shrink-0 select-none',
        sizes[size],
        className,
      )}
    >
      <span
        className={cn(
          'size-full transition-colors duration-300 scale-[1.56] -translate-x-[1px]',
          tone === 'light'
            ? 'bg-[#F7F5F0] group-hover:bg-white'
            : 'bg-brand group-hover:bg-brand-deep',
        )}
        style={{
          WebkitMaskImage: "url('/Eloho-Logo.png')",
          maskImage: "url('/Eloho-Logo.png')",
          WebkitMaskRepeat: 'no-repeat',
          maskRepeat: 'no-repeat',
          WebkitMaskSize: 'cover',
          maskSize: 'cover',
          WebkitMaskPosition: '53% 49%',
          maskPosition: '53% 49%',
        }}
      />
    </span>
  );
}
