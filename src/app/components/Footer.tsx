import { useSettings } from '../contexts/SettingsContext';

export default function Footer() {
  const { t } = useSettings();

  return (
    <footer className="px-8 py-4 flex flex-col md:flex-row items-center justify-between transition-colors gap-4">
      <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-neutral-600 dark:text-neutral-300">
        <a href="#" className="hover:text-neutral-900 dark:hover:text-white">{t('footer.about')}</a>
        <a href="#" className="hover:text-neutral-900 dark:hover:text-white">{t('footer.privacy')}</a>
        <a href="#" className="hover:text-neutral-900 dark:hover:text-white">{t('footer.terms')}</a>
        <a href="#" className="hover:text-neutral-900 dark:hover:text-white">GitHub</a>
      </div>

      <p className="text-sm text-neutral-600 dark:text-neutral-300">
        {t('footer.copyright')}
      </p>
    </footer>
  );
}
