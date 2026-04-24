import { Check } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

interface LanguageMenuProps {
  onClose: () => void;
  inline?: boolean;
}

export default function LanguageMenu({ onClose, inline }: LanguageMenuProps) {
  const { language, setLanguage, t } = useSettings();

  const languages = [
    { id: 'pt-BR', name: 'Português', flag: '🇧🇷' },
    { id: 'en-US', name: 'English', flag: '🇺🇸' },
    { id: 'es-ES', name: 'Español', flag: '🇪🇸' },
    { id: 'fr-FR', name: 'Français', flag: '🇫🇷' },
  ];

  const content = (
    <div className="grid grid-cols-1 gap-2">
      {languages.map((lang) => (
        <button
          key={lang.id}
          onClick={() => {
            setLanguage(lang.id);
            if (!inline) onClose();
          }}
          className={`flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
            language === lang.id
              ? 'bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-800'
              : 'hover:bg-neutral-50 dark:hover:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border border-transparent'
          }`}
        >
          <div className="flex items-center gap-3">
            <span className="text-xl">{lang.flag}</span>
            <span className="text-sm font-semibold">{lang.name}</span>
          </div>
          {language === lang.id && <Check className="w-4 h-4" />}
        </button>
      ))}
    </div>
  );

  if (inline) {
    return (
      <div className="p-4">
        {content}
      </div>
    );
  }

  return (
    <>
      <div className="fixed inset-0 z-10" onClick={onClose} />
      <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-neutral-800 rounded-3xl shadow-2xl border border-neutral-200 dark:border-neutral-700 p-4 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-700/50 flex items-center justify-between">
          <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">{t('menu.language.title')}</p>
        </div>
        {content}
      </div>
    </>
  );
}
