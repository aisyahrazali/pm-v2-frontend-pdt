import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from './button';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from './dropdown-menu';
import { Languages, Check, ChevronDown } from 'lucide-react';

interface Language {
    code: string;
    name: string;
    nativeName: string;
    flag: string;
}

const languages: Language[] = [
    { code: 'en', name: 'English', nativeName: 'English', flag: '🇺🇸' },
    { code: 'fr', name: 'French', nativeName: 'Français', flag: '🇫🇷' },
    { code: 'ta', name: 'Tamil', nativeName: 'தமிழ்', flag: '🇮🇳' },
    { code: 'zh', name: 'Chinese', nativeName: '中文', flag: '🇨🇳' },
    { code: 'ms', name: 'Malay', nativeName: 'Bahasa Melayu', flag: '🇲🇾' },
    { code: 'ar', name: 'Arabic', nativeName: 'العربية', flag: '🇸🇦' }
];

export default function LanguageSelector() {
    const { i18n } = useTranslation();
    const [isOpen, setIsOpen] = useState(false);

    const currentLanguage = languages.find(lang => lang.code === i18n.language) || languages[0];

    useEffect(() => {
        const dir = currentLanguage.code === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.setAttribute('dir', dir);
    }, [currentLanguage]);

    const handleLanguageChange = async (languageCode: string) => {
        try {
            await i18n.changeLanguage(languageCode);

            // Save to localStorage for persistence
            localStorage.setItem('preferred-language', languageCode);

            // Close dropdown
            setIsOpen(false);

            // Optional: Show success notification
            console.log(`Language changed to ${languageCode}`);
        } catch (error) {
            console.error('Error changing language:', error);
        }
    };

    // Initialize language from localStorage on component mount
    React.useEffect(() => {
        const savedLanguage = localStorage.getItem('preferred-language');
        if (savedLanguage && savedLanguage !== i18n.language) {
            i18n.changeLanguage(savedLanguage);
        }
    }, [i18n]);

    return (
        <div className="flex items-center space-x-2">
            <Languages className="h-4 w-4 text-gray-500" />
            <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
                <DropdownMenuTrigger asChild>
                    <Button
                        variant="outline"
                        className="w-40 justify-between text-sm"
                        size="sm"
                    >
                        <div className="flex items-center space-x-2">
                            <span>{currentLanguage.flag}</span>
                            <span>{currentLanguage.name}</span>
                        </div>
                        <ChevronDown className="h-4 w-4 opacity-50" />
                    </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48 bg-white border border-gray-200 shadow-lg rounded-md z-50">
                    {languages.map((language) => (
                        <DropdownMenuItem
                            key={language.code}
                            onClick={() => handleLanguageChange(language.code)}
                            className="flex items-center justify-between cursor-pointer hover:bg-gray-100 px-3 py-2"
                        >
                            <div className="flex items-center space-x-2">
                                <span>{language.flag}</span>
                                <div className="flex flex-col">
                                    <span className="text-sm font-medium">{language.name}</span>
                                    <span className="text-xs text-gray-500">{language.nativeName}</span>
                                </div>
                            </div>
                            {currentLanguage.code === language.code && (
                                <Check className="h-4 w-4 text-blue-600" />
                            )}
                        </DropdownMenuItem>
                    ))}
                </DropdownMenuContent>
            </DropdownMenu>
        </div>
    );
}
