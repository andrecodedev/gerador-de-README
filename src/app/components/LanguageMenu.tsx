import { Check } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

interface LanguageMenuProps {
  onClose: () => void;
}

export default function LanguageMenu({ onClose }: LanguageMenuProps) {
  const { language, setLanguage, t } = useSettings();

  const languages = [
    { id: 'pt-BR', name: 'Português (Brasil)', flag: '🇧🇷' },
    { id: 'en-US', name: 'English (US)', flag: '🇺🇸' },
    { id: 'es-ES', name: 'Español', flag: '🇪🇸' },
    { id: 'fr-FR', name: 'Français', flag: '🇫🇷' },
  ];

  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={onClose}
      />
      <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 py-2 z-20">
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-700">
          <p className="text-sm text-neutral-900 dark:text-white">{t('menu.language.title')}</p>
        </div>
        {languages.map((lang) => (
          <button
            key={lang.id}
            onClick={() => {
              setLanguage(lang.id);
              onClose();
            }}
            className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3">
              <span className="text-xl">{lang.flag}</span>
              <span className="text-sm text-neutral-700 dark:text-neutral-200">{lang.name}</span>
            </span>
            {language === lang.id && (
              <Check className="w-4 h-4 text-blue-600" />
            )}
          </button>
        ))}
      </div>
    </>
  );
}
