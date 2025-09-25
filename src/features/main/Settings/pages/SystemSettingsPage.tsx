import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MessageCircle, Calendar, Cog } from 'lucide-react';
import LanguageSelector from '../../../../components/ui/LanguageSelector';
import { useTranslation } from 'react-i18next';

export default function SystemSettingsPage() {
  const { t } = useTranslation();
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-2xl font-bold">{t('systemSettings.title')}</h1>
          <p className="text-muted-foreground">{t('systemSettings.description')}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageCircle className="w-5 h-5" />
              <span>{t('systemSettings.greetingMessage.title')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{t('systemSettings.greetingMessage.description')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Cog className="w-5 h-5" />
              <span>{t('systemSettings.moduleSettings.title')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{t('systemSettings.moduleSettings.description')}</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="w-5 h-5" />
              <span>{t('systemSettings.workAndPublicHolidays.title')}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground">{t('systemSettings.workAndPublicHolidays.description')}</p>
          </CardContent>
        </Card>
      </div>

      {/* Language Settings Section */}
      <Card>
        <CardHeader>
          <CardTitle>{t('systemSettings.languageAndLocalization.applicationLanguage.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-gray-700 mb-2 block">
                {t('systemSettings.languageAndLocalization.applicationLanguage.subTitle')}
              </label>
              <p className="text-sm text-muted-foreground mb-3">
                {t('systemSettings.languageAndLocalization.applicationLanguage.description')}
              </p>
              <LanguageSelector />
            </div>
            <div className="pt-4 border-t">
              <p className="text-xs text-gray-500">
                {t('systemSettings.languageAndLocalization.applicationLanguage.message')}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}