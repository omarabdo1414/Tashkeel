import Image from 'next/image';
import { BookOpen } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function CourseCover({
  coverUrl,
  title,
  className,
  fallbackIconSize,
}: {
  coverUrl: string | null;
  title: string;
  className?: string;
  fallbackIconSize?: number;
}) {
  return (
    <div className={cn('relative aspect-[16/8] overflow-hidden bg-beige', className)}>
      {coverUrl ? (
        <Image
          src={coverUrl}
          alt={`${title} course cover`}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
          className="object-cover"
        />
      ) : (
        <div className="relative grid h-full place-items-center overflow-hidden bg-beige">
          <span className="absolute inset-y-0 left-0 w-1.5 bg-brand-orange/70" aria-hidden="true" />
          <div className="flex flex-col items-center gap-2 text-center text-primary/80">
            <BookOpen size={fallbackIconSize} className={fallbackIconSize === undefined ? 'h-9 w-9' : 'shrink-0'} aria-hidden="true" />
            <span className="text-xs font-medium">Course artwork coming soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
