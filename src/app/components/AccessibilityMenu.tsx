import { useSettings } from '../contexts/SettingsContext';

interface AccessibilityMenuProps {
  onClose: () => void;
  inline?: boolean;
}

export default function AccessibilityMenu({ onClose, inline }: AccessibilityMenuProps) {
  const {
    highContrast,
    setHighContrast,
    fontSize,
    setFontSize,
    reducedMotion,
    setReducedMotion,
    t
  } = useSettings();

  const content = (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-1">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            {t('menu.accessibility.highContrast')}
          </label>
          <span className="text-[10px] text-neutral-400">Melhora a legibilidade</span>
        </div>
        <button
          type="button"
          onClick={() => setHighContrast(!highContrast)}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${highContrast ? 'bg-blue-600' : 'bg-neutral-200 dark:bg-neutral-700'}`}
        >
          <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${highContrast ? 'translate-x-6' : 'translate-x-0'}`} />
        </button>
      </div>

      <div className="space-y-3 p-1">
        <div className="flex justify-between items-center">
          <label className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            {t('menu.accessibility.fontSize')}
          </label>
          <span className="px-2 py-0.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-[10px] font-bold rounded-lg border border-blue-100 dark:border-blue-800">
            {fontSize}px
          </span>
        </div>
        <input
          type="range"
          min="12"
          max="20"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-700 rounded-lg appearance-none cursor-pointer accent-blue-600"
        />
        <div className="flex justify-between text-[10px] text-neutral-400 font-bold uppercase tracking-widest px-1">
          <span>{t('menu.accessibility.fontSmall')}</span>
          <span>{t('menu.accessibility.fontLarge')}</span>
        </div>
      </div>

      <div className="flex items-center justify-between p-1">
        <div className="flex flex-col">
          <label className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">
            {t('menu.accessibility.reducedMotion')}
          </label>
          <span className="text-[10px] text-neutral-400">Suaviza as animações</span>
        </div>
        <button
          type="button"
          onClick={() => setReducedMotion(!reducedMotion)}
          className={`relative w-12 h-6 rounded-full transition-all duration-300 ${reducedMotion ? 'bg-blue-600' : 'bg-neutral-200 dark:bg-neutral-700'}`}
        >
          <div className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-sm ${reducedMotion ? 'translate-x-6' : 'translate-x-0'}`} />
        </button>
      </div>
      
      <button
        onClick={() => {
          setHighContrast(false);
          setFontSize(16);
          setReducedMotion(false);
        }}
        className="w-full py-2.5 text-xs font-bold text-neutral-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10 rounded-xl transition-all border border-dashed border-neutral-200 dark:border-neutral-700"
      >
        {t('menu.accessibility.reset')}
      </button>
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
      <div className="absolute right-0 top-full mt-2 w-80 bg-white dark:bg-neutral-800 rounded-3xl shadow-2xl border border-neutral-200 dark:border-neutral-700 p-6 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="mb-4 pb-2 border-b border-neutral-200 dark:border-neutral-700/50 flex items-center justify-between">
          <p className="text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">{t('menu.accessibility.title')}</p>
        </div>
        {content}
      </div>
    </>
  );
}
