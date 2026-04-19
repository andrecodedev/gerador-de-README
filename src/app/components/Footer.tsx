import { useTranslation } from '../contexts/LanguageContext';

export default function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="bg-white dark:bg-neutral-800 border-t border-neutral-200 dark:border-neutral-700 px-8 py-4 flex items-center justify-between transition-colors">
      <div className="flex items-center gap-6 text-sm text-neutral-600 dark:text-neutral-300">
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
