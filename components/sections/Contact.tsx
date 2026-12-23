import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Mail, Phone, MapPin, MessageCircle } from 'lucide-react';
import { translate } from '@/lib/i18n/messages';
import { getRequestLocale } from '@/lib/i18n/server';

export default async function Contact() {
  const locale = await getRequestLocale();
  const t = (key: string) => translate(locale, key);

  const contactInfo = {
    email: 'omarabdo6360@gmail.com',
    phone: '+20 1098433597',
    address: t('landing.contactAddress'),
  };

  return (
    <section id="contact" className="scroll-mt-22 bg-green-50/50 py-20 md:scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
            {t('landing.contactTitle')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('landing.contactSubtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <Card className="shadow-xl border-0">
            <CardHeader>
              <CardTitle className="text-2xl font-bold text-gray-900 flex items-center">
                <MessageCircle className="h-6 w-6 mr-2 text-green-600" />
                {t('landing.getInTouch')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-5">
              <p className="text-gray-600">
                {t('landing.getInTouchText')}
              </p>
              <Button asChild className="rounded-full bg-green-600 text-white hover:bg-green-700">
                <a href={`mailto:${contactInfo.email}`}>{t('landing.emailSupport')}</a>
              </Button>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    <Mail className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{t('landing.emailSupport')}</h3>
                    <p className="text-gray-600 mb-2">{t('landing.supportTeamText')}</p>
                    <a 
                       href={`mailto:${contactInfo.email}`}
                      className="text-green-600 hover:text-green-700 font-medium"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center shrink-0">
                    <Phone className="h-6 w-6 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{t('landing.phoneSupport')}</h3>
                     <p className="text-gray-600 mb-2">{t('landing.phoneSupportText')}</p>
                    <a 
                       href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                      className="text-orange-600 hover:text-orange-700 font-medium"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-lg border-0">
              <CardContent className="p-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center shrink-0">
                    <MapPin className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-2">{t('landing.ourLocation')}</h3>
                    <p className="text-gray-600">
                      {contactInfo.address}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
