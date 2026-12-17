import Image from 'next/image';
import { Layers3 } from 'lucide-react';
import { cn } from '@/lib/utils';

const TRACK_ARTWORK: Record<string, string> = {
  'web-development-starter': '/assets/covers/track-web-development-starter.png',
  'web-development-advanced': '/assets/covers/track-web-development-advanced.png',
  'python-for-beginners': '/assets/covers/track-python-for-beginners.png',
  'game-development': '/assets/covers/track-game-development.png',
  'computer-science-basics': '/assets/covers/track-computer-science-basics.png',
  'mobile-development': '/assets/covers/track-mobile-development.png',
};

export default function TrackCover({
  coverUrl,
  slug,
  title,
  className,
}: {
  coverUrl: string | null;
  slug: string;
  title: string;
  className?: string;
}) {
  const imageSource = coverUrl || TRACK_ARTWORK[slug];

  return (
    <div className={cn('relative aspect-[16/8] overflow-hidden bg-beige', className)}>
      {imageSource ? (
        <Image
          src={imageSource}
          alt={`${title} track cover`}
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1536px) 33vw, 25vw"
          className="object-cover"
        />
      ) : (
        <div className="relative grid h-full place-items-center overflow-hidden bg-beige">
          <span className="absolute inset-y-0 left-0 w-1.5 bg-brand-orange/70" aria-hidden="true" />
          <div className="flex flex-col items-center gap-2 text-center text-primary/80">
            <Layers3 className="h-9 w-9" aria-hidden="true" />
            <span className="text-xs font-medium">Track artwork coming soon</span>
          </div>
        </div>
      )}
    </div>
  );
}
