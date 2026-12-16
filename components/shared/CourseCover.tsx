import Image from 'next/image';
import { BookOpen } from 'lucide-react';

export default function CourseCover({
  coverUrl,
  title,
}: {
  coverUrl: string | null;
  title: string;
}) {
  return (
    <div className="relative aspect-[16/7] overflow-hidden rounded-t-xl bg-primary/5">
      {coverUrl ? (
        <Image
          src={coverUrl}
          alt=""
          fill
          unoptimized
          sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 640px"
          className="object-cover"
        />
      ) : (
        <div className="grid h-full place-items-center bg-gradient-to-br from-primary/10 via-primary/5 to-accent/10">
          <BookOpen className="h-10 w-10 text-primary/70" aria-hidden="true" />
        </div>
      )}
      <span className="sr-only">{coverUrl ? `${title} course cover` : `${title} course icon`}</span>
    </div>
  );
}
