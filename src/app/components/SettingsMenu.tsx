import { Save, Download, Upload, RotateCcw, User, ChevronLeft, Palette, Languages, Eye, ChevronRight, X } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';
import { toast } from 'sonner';
import { useState } from 'react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import ThemeMenu from './ThemeMenu';
import LanguageMenu from './LanguageMenu';
import AccessibilityMenu from './AccessibilityMenu';

interface SettingsMenuProps {
  onClose: () => void;
  onReset?: () => void;
  projectData?: any;
  githubUsername: string;
  onSetGithubUsername: (val: string) => void;
}

type MenuTab = 'main' | 'theme' | 'language' | 'accessibility';

export default function SettingsMenu({ onClose, onReset, projectData, githubUsername, onSetGithubUsername }: SettingsMenuProps) {
  const { t, resetSettings } = useSettings();
  const [activeTab, setActiveTab] = useState<MenuTab>('main');
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSave = () => {
    localStorage.setItem('readme-project', JSON.stringify(projectData || {}));
    toast.success(t('menu.settings.save'));
    onClose();
  };

  const handleExport = () => {
    const data = JSON.stringify(projectData || {}, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `readme-project-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success(t('menu.settings.export'));
    onClose();
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    input.onchange = (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          try {
            const data = JSON.parse(event.target?.result as string);
            localStorage.setItem('readme-project', JSON.stringify(data));
            toast.success(t('menu.settings.import'));
            window.location.reload(); // Reload for the project data to apply correctly
          } catch (error) {
            toast.error('Erro ao importar projeto.');
          }
        };
        reader.readAsText(file);
      }
    };
    input.click();
  };

  const handleReset = () => {
    localStorage.clear();
    resetSettings();
    onReset?.();
    toast.success(t('menu.settings.reset'));
    onClose();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'theme':
        return <ThemeMenu onClose={() => setActiveTab('main')} inline />;
      case 'language':
        return <LanguageMenu onClose={() => setActiveTab('main')} inline />;
      case 'accessibility':
        return <AccessibilityMenu onClose={() => setActiveTab('main')} inline />;
      default:
        return (
          <>
            <div className="px-4 py-4 border-b border-neutral-100 dark:border-neutral-700/50">
              <label className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
                <User className="w-3 h-3" />
                {t('menu.settings.githubUser')}
              </label>
              <input
                type="text"
                placeholder={t('menu.settings.githubPlaceholder')}
                value={githubUsername}
                onChange={(e) => onSetGithubUsername(e.target.value)}
                className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm font-bold text-neutral-900 dark:text-white transition-all"
              />
            </div>

            <div className="py-1">
              <div className="px-5 py-2 bg-neutral-50/50 dark:bg-neutral-900/20 border-y border-neutral-100 dark:border-neutral-700/50">
                <p className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-[0.2em]">{t('menu.settings.interface')}</p>
              </div>
              
              <div className="p-2 space-y-1">
                {[
                  { id: 'theme' as MenuTab, name: t('menu.theme.title'), icon: <Palette className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />, bg: 'bg-indigo-50 dark:bg-indigo-900/20' },
                  { id: 'language' as MenuTab, name: t('menu.language.title'), icon: <Languages className="w-4 h-4 text-green-600 dark:text-green-400" />, bg: 'bg-green-50 dark:bg-green-900/20' },
                  { id: 'accessibility' as MenuTab, name: t('menu.accessibility.title'), icon: <Eye className="w-4 h-4 text-orange-600 dark:text-orange-400" />, bg: 'bg-orange-50 dark:bg-orange-900/20' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className="w-full px-3 py-2.5 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-xl flex items-center justify-between text-left transition-colors group"
                  >
                    <span className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center transition-transform group-active:scale-95`}>
                        {item.icon}
                      </div>
                      <span className="text-sm font-semibold text-neutral-700 dark:text-neutral-200">{item.name}</span>
                    </span>
                    <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                ))}
              </div>

              <div className="px-5 py-2 bg-neutral-50/50 dark:bg-neutral-900/20 border-y border-neutral-100 dark:border-neutral-700/50">
                <p className="text-[10px] font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-[0.2em]">{t('menu.settings.management')}</p>
              </div>

              <div className="p-2 space-y-1">
                <button
                  onClick={handleSave}
                  className="w-full px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-xl flex items-center gap-3 text-left transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center group-active:scale-95 transition-transform">
                    <Save className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                  </div>
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">{t('menu.settings.save')}</span>
                </button>

                <button
                  onClick={handleExport}
                  className="w-full px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-xl flex items-center gap-3 text-left transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-900/20 flex items-center justify-center group-active:scale-95 transition-transform">
                    <Download className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">{t('menu.settings.export')}</span>
                </button>

                <button
                  onClick={handleImport}
                  className="w-full px-3 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 rounded-xl flex items-center gap-3 text-left transition-colors group"
                >
                  <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center group-active:scale-95 transition-transform">
                    <Upload className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                  </div>
                  <span className="text-sm font-medium text-neutral-700 dark:text-neutral-200">{t('menu.settings.import')}</span>
                </button>
              </div>

              <div className="mx-4 my-1 border-t border-neutral-100 dark:border-neutral-700/50" />

              <div className="p-2">
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="w-full px-3 py-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl flex items-center gap-3 text-left group transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-red-50 dark:bg-red-900/20 flex items-center justify-center group-hover:bg-red-100 dark:group-hover:bg-red-900/40 transition-colors group-active:scale-95">
                    <RotateCcw className="w-4 h-4 text-red-600 dark:text-red-400" />
                  </div>
                  <span className="text-sm font-bold text-red-600 dark:text-red-400">{t('menu.settings.reset')}</span>
                </button>
              </div>
            </div>
          </>
        );
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-[60] bg-black/5"
        onClick={onClose}
      />
      <div className={`absolute right-0 top-full mt-2 w-72 bg-white dark:bg-neutral-800 rounded-3xl shadow-2xl border border-neutral-200 dark:border-neutral-700 py-3 z-[100] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300 max-h-[80vh] flex flex-col ${activeTab !== 'main' ? 'w-80' : 'w-72'}`}>
        <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-700/50 bg-neutral-50/50 dark:bg-neutral-900/20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {activeTab !== 'main' && (
              <button 
                onClick={() => setActiveTab('main')}
                className="p-1.5 hover:bg-neutral-200 dark:hover:bg-neutral-700 rounded-lg transition-colors"
              >
                <ChevronLeft className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
              </button>
            )}
            <p className="text-xs font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none">
              {activeTab === 'main' ? t('menu.settings.title') : t(`menu.${activeTab}.title`)}
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg md:hidden"
          >
            <X className="w-4 h-4 text-neutral-400" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto scrollbar-hide">
          {renderContent()}
        </div>
      </div>

      <AlertDialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <AlertDialogContent className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-[32px] shadow-2xl animate-in zoom-in-95 duration-300 z-[200]">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-neutral-900 dark:text-white">{t('menu.settings.resetTitle')}</AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400 font-medium">
              {t('menu.settings.resetDesc')}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 gap-3">
            <AlertDialogCancel className="rounded-2xl border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-all font-semibold">{t('menu.settings.cancel')}</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset} className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow-lg shadow-red-500/20 transition-all active:scale-95 px-6">
              {t('menu.settings.confirmReset')}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
