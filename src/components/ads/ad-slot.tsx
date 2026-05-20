import { cn } from '@/lib/utils';

type AdFormat = 'horizontal' | 'rectangle' | 'sidebar' | 'sticky-mobile' | 'in-content';

interface AdSlotProps {
  format?: AdFormat;
  slot?: string;
  className?: string;
  /** Optional label shown when no AdSense client is configured */
  placeholder?: boolean;
}

/**
 * AdSense-ready slot. Renders an <ins class="adsbygoogle"> when NEXT_PUBLIC_ADSENSE_CLIENT
 * is set; otherwise renders a subtle placeholder (so layout reservation is correct).
 *
 * The actual ads.js script is loaded once from app/layout when the env is set.
 */
export function AdSlot({ format = 'horizontal', slot, className, placeholder = true }: AdSlotProps) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  const sizeClass: Record<AdFormat, string> = {
    horizontal: 'min-h-[90px] max-w-[728px]',
    rectangle: 'min-h-[250px] max-w-[300px]',
    sidebar: 'min-h-[600px] max-w-[300px]',
    'sticky-mobile': 'fixed bottom-0 inset-x-0 z-40 min-h-[60px] md:hidden border-t bg-background',
    'in-content': 'min-h-[280px] max-w-full'
  };

  if (!client) {
    if (!placeholder) return null;
    return (
      <div
        aria-hidden
        className={cn(
          'mx-auto w-full grid place-items-center rounded-md border border-dashed text-[10px] uppercase tracking-wider text-muted-foreground/60',
          sizeClass[format],
          className
        )}
      >
        Ad space ({format})
      </div>
    );
  }

  return (
    <div className={cn('mx-auto w-full', sizeClass[format], className)}>
      <ins
        className="adsbygoogle block w-full h-full"
        style={{ display: 'block' }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format={format === 'in-content' ? 'fluid' : 'auto'}
        data-full-width-responsive="true"
      />
      <script
        dangerouslySetInnerHTML={{
          __html: '(adsbygoogle = window.adsbygoogle || []).push({});'
        }}
      />
    </div>
  );
}
