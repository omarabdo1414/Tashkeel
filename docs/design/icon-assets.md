# UI icons and brand assets

The Student dashboard, its navigation, and the enrolled player are the pilot.
See the [pilot audit](../audit/student-icon-pilot.md) for the inventory and measurements.

## UI icons

- Import only the Lucide components the file renders. Keep known icons in named
  imports and render them at the existing server or client boundary.
- Use `BookOpen` for My Learning, `Compass` for course discovery,
  `ClipboardList` for requests, `Play` for playback, `Lock` for locked
  lessons, and `Check` for completion.
- Use 16px beside text and in compact buttons, 20px for sidebar rows and
  lesson controls, and 24px for prominent states. Start at a stroke width of 2.
  Give flex children stable dimensions and use the parent’s text color through
  `currentColor`.
- Keep text for lesson status and progress. Hide decorative SVGs from assistive
  technology, give icon-only controls localized names, and retain visible keyboard
  focus. Mirror direction-specific navigation arrows in RTL.

```tsx
import { Play } from 'lucide-react';

<Button asChild className="gap-2">
  <Link href={lessonHref}>
    <Play size={16} strokeWidth={2} className="shrink-0" aria-hidden="true" />
    {t('continueLearning')}
  </Link>
</Button>
```

## Standalone assets

1. Use `public/brand/` for approved logos and technology marks. Use
   `public/icons/` for original static icons with no Lucide equivalent and no
   need to inherit interactive color. Keep existing public URLs intact.
2. Export from the approved vector original using a lowercase kebab-case name,
   such as `technology-mark.svg`. Keep a valid `viewBox`, the original aspect
   ratio, and approved colors. Remove editor metadata and review the markup for
   external references, scripts, and unnecessary content. Keep raster artwork
   in its existing image format.
3. If SVGO is already available, run it against a copy of the approved export.
   Compare it visually with the original at display size and at larger scale.
   Check the `viewBox`, colors, and any masks or gradients after optimization.
4. Commit the file with the code and serve it by its public URL. Set width and
   height in the asset’s aspect ratio. Give a standalone meaningful logo an
   appropriate localized alt and use empty alt beside equivalent visible text.
   Check the URL, response MIME type, and actual `Cache-Control` on the
   production server. Inline Lucide icons require no image request.

Example for a future approved square technology mark beside its visible name.

```tsx
import Image from 'next/image';

<span className="inline-flex items-center gap-2">
  <Image src="/brand/technology-mark.svg" alt="" width={24} height={24} unoptimized />
  {technologyName}
</span>
```
