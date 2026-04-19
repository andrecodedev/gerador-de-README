import { Check } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

interface ThemeMenuProps {
  onClose: () => void;
}

export default function ThemeMenu({ onClose }: ThemeMenuProps) {
  const { theme, setTheme, t } = useSettings();

  const themes = [
    { id: 'light', name: t('menu.theme.light'), icon: '☀️' },
    { id: 'dark', name: t('menu.theme.dark'), icon: '🌙' },
    { id: 'auto', name: t('menu.theme.auto'), icon: '⚙️' },
  ];

  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={onClose}
      />
      <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 py-2 z-20">
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-700">
          <p className="text-sm text-neutral-900 dark:text-white">{t('menu.theme.title')}</p>
        </div>
        {themes.map((themeOption) => (
          <button
            key={themeOption.id}
            onClick={() => {
              setTheme(themeOption.id as 'light' | 'dark' | 'auto');
              onClose();
            }}
            className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center justify-between text-left"
          >
            <span className="flex items-center gap-3">
              <span className="text-xl">{themeOption.icon}</span>
              <span className="text-sm text-neutral-700 dark:text-neutral-200">{themeOption.name}</span>
            </span>
            {theme === themeOption.id && (
              <Check className="w-4 h-4 text-blue-600" />
            )}
          </button>
        ))}
      </div>
    </>
  );
}
