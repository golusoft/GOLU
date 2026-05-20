import * as Icons from 'lucide-react';
import { type LucideProps } from 'lucide-react';

/**
 * Dynamic Lucide icon resolver. Pass a lucide icon name as a string.
 * Falls back to "Sparkles" if not found.
 */
export function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Cmp = (Icons as unknown as Record<string, React.FC<LucideProps>>)[name] ?? Icons.Sparkles;
  return <Cmp {...props} />;
}
