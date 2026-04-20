import { Save, Download, Upload, RotateCcw, User } from 'lucide-react';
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

interface SettingsMenuProps {
  onClose: () => void;
  onReset?: () => void;
  projectData?: any;
  githubUsername: string;
  onSetGithubUsername: (val: string) => void;
}

export default function SettingsMenu({ onClose, onReset, projectData, githubUsername, onSetGithubUsername }: SettingsMenuProps) {
  const { t, resetSettings } = useSettings();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleSave = () => {
    localStorage.setItem('readme-project', JSON.stringify(projectData || {}));
    toast.success(t('menu.settings.save') + ' - Salvo com sucesso!');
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
    toast.success(t('menu.settings.export') + ' - Exportado!');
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
            toast.success(t('menu.settings.import') + ' - Importado! Recarregue a página.');
            onClose();
          } catch (error) {
            toast.error('Erro ao importar arquivo');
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
    toast.success(t('menu.settings.reset') + ' - Resetado!');
    onClose();
  };

  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={onClose}
      />
      <div className="absolute right-0 top-full mt-2 w-72 bg-white dark:bg-neutral-800 rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-700 py-3 z-20 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
        <div className="px-5 py-3 border-b border-neutral-100 dark:border-neutral-700/50 bg-neutral-50/50 dark:bg-neutral-900/20">
          <p className="text-xs font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest">{t('menu.settings.title')}</p>
        </div>

        <div className="px-4 py-4 border-b border-neutral-100 dark:border-neutral-700/50">
          <label className="flex items-center gap-2 text-[10px] font-bold text-blue-600 dark:text-blue-400 uppercase tracking-wider mb-2">
            <User className="w-3 h-3" />
            GitHub Username
          </label>
          <input
            type="text"
            placeholder="ex: andrevictor"
            value={githubUsername}
            onChange={(e) => onSetGithubUsername(e.target.value)}
            className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-sm font-bold text-neutral-900 dark:text-white transition-all"
          />
        </div>

        <div className="py-1">
          <button
            onClick={handleSave}
            className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left transition-colors"
          >
            <Save className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-200">{t('menu.settings.save')}</span>
          </button>

          <button
            onClick={handleExport}
            className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left transition-colors"
          >
            <Download className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-200">{t('menu.settings.export')}</span>
          </button>

          <button
            onClick={handleImport}
            className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left transition-colors"
          >
            <Upload className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
            <span className="text-sm text-neutral-700 dark:text-neutral-200">{t('menu.settings.import')}</span>
          </button>

          <div className="border-t border-neutral-100 dark:border-neutral-700/50 my-2" />

          <button
            onClick={() => setShowResetConfirm(true)}
            className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left text-red-600 dark:text-red-400 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="text-sm font-bold">{t('menu.settings.reset')}</span>
          </button>
        </div>
      </div>

      <AlertDialog open={showResetConfirm} onOpenChange={setShowResetConfirm}>
        <AlertDialogContent className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-3xl">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-xl font-bold text-neutral-900 dark:text-white">Tem certeza que deseja resetar tudo?</AlertDialogTitle>
            <AlertDialogDescription className="text-neutral-500 dark:text-neutral-400">
              Esta ação não pode ser desfeita. Todos os seus dados e progresso serão removidos definitivamente.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl border-neutral-200 dark:border-neutral-700 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors">Cancelar</AlertDialogCancel>
            <AlertDialogAction onClick={handleReset} className="bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg shadow-red-500/20 transition-all active:scale-95">
              Resetar Tudo
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
