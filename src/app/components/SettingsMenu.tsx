import { Save, Download, Upload, RotateCcw } from 'lucide-react';
import { useTranslation } from '../contexts/LanguageContext';
import { toast } from 'sonner';

interface SettingsMenuProps {
  onClose: () => void;
  onReset?: () => void;
  projectData?: any;
}

export default function SettingsMenu({ onClose, onReset, projectData }: SettingsMenuProps) {
  const { t } = useTranslation();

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
    if (confirm('Tem certeza que deseja resetar tudo? Esta ação não pode ser desfeita.')) {
      localStorage.clear();
      onReset?.();
      toast.success(t('menu.settings.reset') + ' - Resetado!');
      onClose();
    }
  };

  return (
    <>
      <div
        className="fixed inset-0 z-10"
        onClick={onClose}
      />
      <div className="absolute right-0 top-full mt-2 w-64 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-neutral-200 dark:border-neutral-700 py-2 z-20">
        <div className="px-4 py-2 border-b border-neutral-200 dark:border-neutral-700">
          <p className="text-sm text-neutral-900 dark:text-white">{t('menu.settings.title')}</p>
        </div>

        <button
          onClick={handleSave}
          className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left"
        >
          <Save className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
          <span className="text-sm text-neutral-700 dark:text-neutral-200">{t('menu.settings.save')}</span>
        </button>

        <button
          onClick={handleExport}
          className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left"
        >
          <Download className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
          <span className="text-sm text-neutral-700 dark:text-neutral-200">{t('menu.settings.export')}</span>
        </button>

        <button
          onClick={handleImport}
          className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left"
        >
          <Upload className="w-4 h-4 text-neutral-600 dark:text-neutral-300" />
          <span className="text-sm text-neutral-700 dark:text-neutral-200">{t('menu.settings.import')}</span>
        </button>

        <div className="border-t border-neutral-200 dark:border-neutral-700 my-2" />

        <button
          onClick={handleReset}
          className="w-full px-4 py-2 hover:bg-neutral-50 dark:hover:bg-neutral-700 flex items-center gap-3 text-left text-red-600 dark:text-red-400"
        >
          <RotateCcw className="w-4 h-4" />
          <span className="text-sm">{t('menu.settings.reset')}</span>
        </button>
      </div>
    </>
  );
}
