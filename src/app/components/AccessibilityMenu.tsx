import { useAccessibility } from '../hooks/useAccessibility';
import { useTranslation } from '../contexts/LanguageContext';

interface AccessibilityMenuProps {
  onClose: () => void;
}

export default function AccessibilityMenu({ onClose }: AccessibilityMenuProps) {
  const {
    highContrast,
    setHighContrast,
    fontSize,
    setFontSize,
    reducedMotion,
    setReducedMotion
  } = useAccessibility();
  const { t } = useTranslation();

  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={onClose}
      />
      <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 py-2 z-20">
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-700">
          <p className="text-sm text-neutral-900 dark:text-white">{t('menu.accessibility.title')}</p>
        </div>

        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <label htmlFor="high-contrast" className="text-sm text-neutral-700 dark:text-neutral-200">
              {t('menu.accessibility.highContrast')}
            </label>
            <button
              id="high-contrast"
              onClick={() => setHighContrast(!highContrast)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                highContrast ? 'bg-blue-600' : 'bg-neutral-300'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  highContrast ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="space-y-2">
            <label className="text-sm text-neutral-700 dark:text-neutral-200 block">
              {t('menu.accessibility.fontSize')}
            </label>
            <div className="flex items-center gap-2">
              <span className="text-xs text-neutral-500 dark:text-neutral-400">A</span>
              <input
                type="range"
                min="12"
                max="20"
                value={fontSize}
                onChange={(e) => setFontSize(Number(e.target.value))}
                className="flex-1"
              />
              <span className="text-lg text-neutral-500 dark:text-neutral-400">A</span>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 text-center">{fontSize}px</p>
          </div>

          <div className="flex items-center justify-between">
            <label htmlFor="reduced-motion" className="text-sm text-neutral-700 dark:text-neutral-200">
              {t('menu.accessibility.reducedMotion')}
            </label>
            <button
              id="reduced-motion"
              onClick={() => setReducedMotion(!reducedMotion)}
              className={`relative w-12 h-6 rounded-full transition-colors ${
                reducedMotion ? 'bg-blue-600' : 'bg-neutral-300'
              }`}
            >
              <span
                className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform ${
                  reducedMotion ? 'translate-x-6' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          <div className="pt-2 border-t border-neutral-200 dark:border-neutral-700">
            <button
              onClick={() => {
                setHighContrast(false);
                setFontSize(16);
                setReducedMotion(false);
              }}
              className="w-full px-4 py-2 text-sm text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded"
            >
              {t('menu.accessibility.reset')}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
