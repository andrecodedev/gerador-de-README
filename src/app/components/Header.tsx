import { Github } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';

export default function Header() {
  const { t } = useTranslation();

  return (
    <header className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-8 py-4 flex items-center justify-between transition-colors">
      <div className="flex items-center gap-3">
        <Github className="w-8 h-8 text-neutral-900 dark:text-white" />
        <h1 className="text-2xl text-neutral-900 dark:text-white">{t('header.title')}</h1>
      </div>

      <nav className="flex items-center gap-6">
        <a href="#" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white">{t('header.examples')}</a>
        <a href="#" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white">{t('header.docs')}</a>
        <a href="#" className="text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white">{t('header.community')}</a>
      </nav>
    </header>
  );
}
