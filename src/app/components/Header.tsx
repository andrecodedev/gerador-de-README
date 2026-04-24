import { Github, Settings } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { useState } from 'react';
import SettingsMenu from './SettingsMenu';

interface HeaderProps {
  githubUsername: string;
  onSetGithubUsername: (val: string) => void;
  onReset: () => void;
  projectData: any;
}

export default function Header({ githubUsername, onSetGithubUsername, onReset, projectData }: HeaderProps) {
  const { t } = useSettings();
  const [showSettings, setShowSettings] = useState(false);

  return (
    <header className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-4 md:px-8 py-4 flex items-center justify-between transition-colors relative z-50">
      <div className="flex items-center gap-2 md:gap-3">
        <Github className="w-6 h-6 md:w-8 md:h-8 text-neutral-900 dark:text-white" />
        <h1 className="text-xl md:text-2xl font-black text-neutral-900 dark:text-white tracking-tighter">{t('header.title')}</h1>
      </div>

      <nav className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-bold text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">{t('header.examples')}</a>
          <a href="#" className="text-sm font-bold text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">{t('header.docs')}</a>
          <a href="#" className="text-sm font-bold text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white transition-colors">{t('header.community')}</a>
        </div>
        
        <div className="h-6 w-px bg-neutral-200 dark:bg-neutral-700 hidden md:block"></div>

        <button 
          onClick={() => setShowSettings(!showSettings)}
          className={`p-2.5 rounded-xl transition-all ${showSettings ? 'bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400' : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'}`}
        >
          <Settings className={`w-5 h-5 ${showSettings ? 'animate-spin-slow' : ''}`} />
        </button>

        {showSettings && (
          <div className="absolute right-8 top-16 mt-2">
            <SettingsMenu 
              onClose={() => setShowSettings(false)}
              onReset={onReset}
              projectData={projectData}
              githubUsername={githubUsername}
              onSetGithubUsername={onSetGithubUsername}
            />
          </div>
        )}
      </nav>
    </header>
  );
}
