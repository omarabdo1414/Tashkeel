import Link from 'next/link';
import Image from 'next/image';
import { localizedHref, translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function Footer() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <Link href={localizedHref(locale, '/')} className="mb-6 flex items-center space-x-2 transition-opacity hover:opacity-80">
              <Image src="/Tashkeel_Logo-removebg-preview.png" alt={t('nav.logoAlt')} width={50} height={50} />
              <span className="text-xl font-bold">{t('common.brandName')}</span>
            </Link>
            <p className="mb-6 leading-relaxed text-gray-400">
              {t('footer.description')}
            </p>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t('footer.explore')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href={localizedHref(locale, '/courses')} className="transition-colors hover:text-white">{t('footer.allCourses')}</Link></li>
              <li><Link href={localizedHref(locale, '/#about')} className="transition-colors hover:text-white">{t('footer.aboutTashkeel')}</Link></li>
              <li><Link href={localizedHref(locale, '/#contact')} className="transition-colors hover:text-white">{t('footer.contact')}</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 font-semibold">{t('footer.featuredCourses')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li><Link href={localizedHref(locale, '/courses/3')} className="transition-colors hover:text-white">{t('footer.javascriptCourse')}</Link></li>
              <li><Link href={localizedHref(locale, '/courses/4')} className="transition-colors hover:text-white">{t('footer.reactCourse')}</Link></li>
              <li><Link href={localizedHref(locale, '/courses/8')} className="transition-colors hover:text-white">{t('footer.unityCourse')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between border-t border-gray-800 pt-8 md:flex-row">
          <p className="text-sm text-gray-400">{t('footer.copyright')}</p>
          <p className="mt-4 text-sm text-gray-400 md:mt-0">{t('footer.tagline')}</p>
        </div>
      </div>
    </footer>
  );
}
