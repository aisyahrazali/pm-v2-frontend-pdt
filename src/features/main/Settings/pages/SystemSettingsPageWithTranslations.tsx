import { Card, CardContent, CardHeader, CardTitle } from '../../../../components/ui/card';
import { MessageCircle, Calendar, Cog } from 'lucide-react';
import LanguageSelector from '../../../../components/ui/LanguageSelector';
import { useTranslation } from 'react-i18next';

export default function SystemSettingsPageWithTranslations() {
    const { t } = useTranslation();

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-start">
                <div>
                    <h1 className="text-2xl font-bold">{t('settings.title', 'System Settings')}</h1>
                    <p className="text-muted-foreground">
                        {t('settings.subtitle', 'Configure greeting messages, module settings, and system holidays')}
                    </p>
                </div>
                <div className="flex items-center space-x-4">
                    <div className="text-sm text-gray-600">{t('common.language', 'Language')}:</div>
                    <LanguageSelector />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="bg-white shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-200">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <MessageCircle className="w-5 h-5" />
                            <span>{t('settings.greeting.title', 'Greeting Message')}</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            {t('settings.greeting.description', 'Configure welcome messages and notifications for residents')}
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-200">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Cog className="w-5 h-5" />
                            <span>{t('settings.modules.title', 'Module Settings')}</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            {t('settings.modules.description', 'Enable/disable modules and configure system-wide settings')}
                        </p>
                    </CardContent>
                </Card>

                <Card className="bg-white shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-200">
                    <CardHeader>
                        <CardTitle className="flex items-center space-x-2">
                            <Calendar className="w-5 h-5" />
                            <span>{t('settings.holidays.title', 'Work & Public Holidays')}</span>
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-muted-foreground">
                            {t('settings.holidays.description', 'Manage holiday calendar and working day schedules')}
                        </p>
                    </CardContent>
                </Card>
            </div>

            {/* Language Settings Section */}
            <Card className="bg-white shadow-lg border border-gray-200/50 hover:shadow-xl transition-all duration-200">
                <CardHeader>
                    <CardTitle>{t('settings.language.title', 'Language & Localization')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700 mb-2 block">
                                {t('settings.language.label', 'Application Language')}
                            </label>
                            <p className="text-sm text-muted-foreground mb-3">
                                {t('settings.language.description', 'Select your preferred language for the application interface. Changes will take effect immediately.')}
                            </p>
                            <LanguageSelector />
                        </div>
                        <div className="pt-4 border-t">
                            <p className="text-xs text-gray-500">
                                {t('settings.language.saved', 'Your language preference will be saved and applied automatically on future visits.')}
                            </p>
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
