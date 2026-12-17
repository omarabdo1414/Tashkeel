import Navbar from '@/components/sections/Navbar';
import Footer from '@/components/sections/Footer';
import OperationalState from '@/components/shared/OperationalState';
import CourseCatalogClient from '@/components/catalog/CourseCatalogClient';
import { getPublicCourses } from '@/lib/catalog/service';
import { getRequestLocale } from '@/lib/i18n/server';
import { translate } from '@/lib/i18n/messages';

export default async function CoursesCatalogPage() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);
  let courses;
  try {
    courses = await getPublicCourses();
  } catch {
    courses = null;
  }
  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background pb-20 pt-28 text-foreground">
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <header className="mb-8 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.12em] text-primary-strong">{t('coursesPage.eyebrow')}</p>
            <h1 className="text-4xl font-bold tracking-tight text-secondary sm:text-5xl">{t('coursesPage.title')}</h1>
            <p className="mt-3 text-base leading-7 text-muted-foreground sm:text-lg">
              {t('coursesPage.subtitle')}
            </p>
          </header>
          {courses ? (
            <CourseCatalogClient courses={courses} />
          ) : (
            <OperationalState kind="error" title={t('coursesPage.unavailableTitle')} message={t('coursesPage.unavailableText')} />
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
