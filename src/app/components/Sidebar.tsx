import { Search, Settings, ArrowLeft, ChevronUp, ChevronDown, User, Globe, Check, Copy, Download, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import type { Template, Component } from '../App';
import { useSettings } from '../contexts/SettingsContext';

interface SidebarProps {
  currentStep: number;
  selectedTemplate: Template | null;
  components: Component[];
  selectedComponentForConfig: string | null;
  onTemplateSelect: (template: Template) => void;
  onComponentToggle: (componentId: string) => void;
  onConfigComponent: (componentId: string) => void;
  onUpdateComponentConfig: (componentId: string, config: Record<string, any>) => void;
  onMoveComponent: (id: string, direction: 'up' | 'down') => void;
  onBackToComponents: () => void;
  onGenerateReadme: () => void;
  onStepChange: (step: number) => void;
  onShowCode: () => void;
  showCode: boolean;
  generatedMarkdown: string;
  onCopyReadme: () => void;
  onDownloadReadme: () => void;
  onReset: () => void;
}

const mockTemplates: Template[] = [
  { id: '1', name: 'template.minimal', preview: 'Clean and simple' },
  { id: '2', name: 'template.professional', preview: 'Corporate style' },
  { id: '3', name: 'template.creative', preview: 'Bold and colorful' },
  { id: '4', name: 'template.techStack', preview: 'Focus on technologies' },
  { id: '5', name: 'template.portfolio', preview: 'Project showcase' },
  { id: '6', name: 'template.scratch', preview: 'Blank slate' },
];

export default function Sidebar({
  currentStep,
  selectedTemplate,
  components,
  selectedComponentForConfig,
  onTemplateSelect,
  onComponentToggle,
  onConfigComponent,
  onUpdateComponentConfig,
  onMoveComponent,
  onBackToComponents,
  onGenerateReadme,
  onStepChange,
  onShowCode,
  showCode,
  generatedMarkdown,
  onCopyReadme,
  onDownloadReadme,
  onReset
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useSettings();

  const filteredComponents = components
    .filter(comp => t(comp.name).toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (a.enabled && !b.enabled) return -1;
      if (!a.enabled && b.enabled) return 1;
      return 0;
    });

  const selectedComponent = components.find(c => c.id === selectedComponentForConfig);

  const handleGenerate = () => {
    onGenerateReadme();
    onShowCode();
  };

  return (
    <aside className="w-[350px] lg:w-[400px] bg-white dark:bg-neutral-800 border-r border-neutral-200 dark:border-neutral-700 flex flex-col transition-colors">
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {currentStep === 1 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-xl font-bold mb-6 text-neutral-900 dark:text-white tracking-tight">
              {t('sidebar.chooseTemplate')}
            </h2>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder={t('sidebar.searchTemplates')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm"
              />
            </div>

            <div className="grid grid-cols-1 gap-4">
              {mockTemplates
                .filter(template => t(template.name).toLowerCase().includes(searchQuery.toLowerCase()))
                .map(template => (
                  <button
                    key={template.id}
                    onClick={() => onTemplateSelect(template)}
                    className={`group flex items-center gap-4 bg-neutral-50 dark:bg-neutral-900 border-2 rounded-2xl p-4 transition-all hover:shadow-md cursor-pointer ${
                      selectedTemplate?.id === template.id
                        ? 'border-blue-500 bg-blue-50/30 dark:bg-blue-900/10'
                        : 'border-transparent'
                    }`}
                  >
                    <div className="w-16 h-16 bg-white dark:bg-neutral-800 rounded-xl flex items-center justify-center border border-neutral-200 dark:border-neutral-700 group-hover:border-blue-200 dark:group-hover:border-blue-800 transition-colors shadow-sm">
                      <div className="w-8 h-8 border-2 border-dashed border-neutral-300 dark:border-neutral-600 rounded"></div>
                    </div>
                    <div className="text-left">
                      <p className={`text-sm font-bold transition-colors ${
                        selectedTemplate?.id === template.id ? 'text-blue-600 dark:text-blue-400' : 'text-neutral-700 dark:text-neutral-300'
                      }`}>
                        {t(template.name)}
                      </p>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">{template.preview}</p>
                    </div>
                  </button>
                ))}
            </div>
          </div>
        )}

        {currentStep === 2 && !selectedComponentForConfig && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <h2 className="text-xl font-bold mb-6 text-neutral-900 dark:text-white tracking-tight">
              {t('sidebar.addComponents')}
            </h2>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder={t('sidebar.searchComponents')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm"
              />
            </div>

            <div className="space-y-3">
              {filteredComponents.map(component => (
                <div
                  key={component.id}
                  className={`flex items-center gap-3 p-3 border-2 rounded-2xl transition-all ${
                    component.enabled
                      ? 'bg-blue-50/50 dark:bg-blue-900/10 border-blue-500/20'
                      : 'bg-neutral-50 dark:bg-neutral-900 border-transparent hover:border-neutral-200 dark:hover:border-neutral-700 shadow-sm'
                  }`}
                >
                  <div className="w-10 h-10 bg-white dark:bg-neutral-800 rounded-xl border border-neutral-200 dark:border-neutral-700 flex items-center justify-center text-xl shadow-sm">
                    {component.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-neutral-900 dark:text-white">{t(component.name)}</p>
                  </div>
                  <div className="flex items-center gap-1">
                    {component.enabled && (
                      <button
                        onClick={() => onConfigComponent(component.id)}
                        className="p-2 hover:bg-white dark:hover:bg-neutral-700 rounded-lg text-blue-600 dark:text-blue-400 transition-colors cursor-pointer"
                        aria-label={t('sidebar.configure')}
                      >
                        <Settings className="w-4 h-4" />
                      </button>
                    )}
                    <button
                      onClick={() => onComponentToggle(component.id)}
                      className={`w-7 h-7 rounded-lg border-2 flex items-center justify-center transition-all cursor-pointer ${
                        component.enabled
                          ? 'bg-blue-600 border-blue-600 text-white shadow-md shadow-blue-500/20'
                          : 'bg-white dark:bg-neutral-800 border-neutral-300 dark:border-neutral-600'
                      }`}
                    >
                      {component.enabled && <span className="text-xs font-bold font-sans">✓</span>}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {currentStep === 2 && selectedComponentForConfig && selectedComponent && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={onBackToComponents}
                className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors group text-sm font-semibold cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                {t('sidebar.back')}
              </button>
              
              <div className="flex gap-1">
                <button 
                  onClick={() => onMoveComponent(selectedComponent.id, 'up')}
                  className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors cursor-pointer"
                  title="Mover para cima"
                >
                  <ChevronUp className="w-4 h-4" />
                </button>
                <button 
                  onClick={() => onMoveComponent(selectedComponent.id, 'down')}
                  className="p-1.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-lg transition-colors cursor-pointer"
                  title="Mover para baixo"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            <h2 className="text-xl font-bold mb-6 text-neutral-900 dark:text-white tracking-tight flex items-center gap-3">
              <span className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-lg">{selectedComponent.icon}</span>
              {t(selectedComponent.name)}
            </h2>

            <div className="space-y-8">
              {selectedComponent.id === 'header' ? (
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                       Título de Saudação
                    </label>
                    <input
                      type="text"
                      value={selectedComponent.config?.greeting || ''}
                      onChange={(e) => onUpdateComponentConfig(selectedComponent.id, { greeting: e.target.value })}
                      placeholder="Olá, eu sou Desenvolvedor"
                      className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                       Subtítulo
                    </label>
                    <input
                      type="text"
                      value={selectedComponent.config?.subtitle || ''}
                      onChange={(e) => onUpdateComponentConfig(selectedComponent.id, { subtitle: e.target.value })}
                      placeholder="Criando projetos incríveis com código"
                      className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                       Emoji / Ícone
                    </label>
                    <div className="grid grid-cols-5 gap-2">
                       {['👋', '🚀', '💻', '⚡', '🔥', '✨', '🛠️', '🎯', '🌈', '👾'].map(emoji => (
                         <button
                           key={emoji}
                           onClick={() => onUpdateComponentConfig(selectedComponent.id, { emoji })}
                           className={`p-3 rounded-xl text-xl transition-all border-2 ${
                             selectedComponent.config?.emoji === emoji
                               ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/20'
                               : 'border-transparent bg-neutral-50 dark:bg-neutral-900 hover:bg-neutral-100'
                           }`}
                         >
                           {emoji}
                         </button>
                       ))}
                    </div>
                  </div>
                </div>
              ) : selectedComponent.id === '0' ? (
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                       Título
                    </label>
                    <input
                      type="text"
                      value={selectedComponent.config?.title || ''}
                      onChange={(e) => onUpdateComponentConfig(selectedComponent.id, { title: e.target.value })}
                      placeholder="Sobre Mim"
                      className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm font-medium"
                    />
                  </div>
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">
                       <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                       Conteúdo
                    </label>
                    <textarea
                      value={selectedComponent.config?.content || ''}
                      onChange={(e) => onUpdateComponentConfig(selectedComponent.id, { content: e.target.value })}
                      rows={6}
                      placeholder="Fale um pouco sobre você..."
                      className="w-full px-4 py-4 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm resize-none font-medium leading-relaxed"
                    />
                  </div>
                </div>
              ) : selectedComponent.name === 'component.githubStats' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Tema do Cartão</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['default', 'dark', 'radical', 'merko', 'gruvbox', 'tokyonight'].map(theme => (
                        <button
                          key={theme}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { theme })}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.theme === theme
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-3">
                     <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">Opções Extras</label>
                     <div className="space-y-2">
                        {[
                          { key: 'showIcons', label: 'Mostrar Ícones' },
                          { key: 'hideBorder', label: 'Ocultar Borda' },
                          { key: 'countPrivate', label: 'Contar Repos Privados' }
                        ].map(opt => (
                          <label key={opt.key} className="flex items-center justify-between p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl cursor-pointer hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors">
                            <span className="text-sm font-bold text-neutral-700 dark:text-neutral-300">{opt.label}</span>
                            <input
                              type="checkbox"
                              checked={!!selectedComponent.config?.[opt.key]}
                              onChange={(e) => onUpdateComponentConfig(selectedComponent.id, { [opt.key]: e.target.checked })}
                              className="w-5 h-5 rounded-lg border-neutral-300 text-blue-600 focus:ring-blue-500 transition-all cursor-pointer"
                            />
                          </label>
                        ))}
                     </div>
                  </div>
                </div>
              ) : selectedComponent.name === 'component.techStack' ? (
                <div className="space-y-6">
                  <div>
                    <label className="flex items-center gap-2 text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Minhas Tecnologias</label>
                    <div className="p-4 bg-neutral-50 dark:bg-neutral-900 rounded-2xl border-2 border-dashed border-neutral-200 dark:border-neutral-700 flex flex-wrap gap-2">
                       {(selectedComponent.config?.techs || ['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind']).map((tech: string) => (
                         <div key={tech} className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-lg text-xs font-bold text-neutral-700 dark:text-neutral-300 shadow-sm animate-in zoom-in-95">
                           {tech}
                           <button 
                             onClick={() => {
                               const newTechs = (selectedComponent.config?.techs || []).filter((t: string) => t !== tech);
                               onUpdateComponentConfig(selectedComponent.id, { techs: newTechs });
                             }}
                             className="text-neutral-400 hover:text-red-500 transition-colors"
                           >
                             ×
                           </button>
                         </div>
                       ))}
                       <input
                         type="text"
                         placeholder="+ Adicionar Tech"
                         onKeyDown={(e) => {
                           if (e.key === 'Enter') {
                             const val = e.currentTarget.value.trim();
                             if (val) {
                               const current = selectedComponent.config?.techs || [];
                               if (!current.includes(val)) {
                                 onUpdateComponentConfig(selectedComponent.id, { techs: [...current, val] });
                                 e.currentTarget.value = '';
                               }
                             }
                           }
                         }}
                         className="flex-1 bg-transparent border-none focus:ring-0 text-xs font-bold text-blue-500 placeholder-neutral-400 min-w-[120px]"
                       />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Estilo dos Ícones</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['flat', 'for-the-badge', 'plastic'].map(style => (
                        <button
                          key={style}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { badgeStyle: style })}
                          className={`px-4 py-2 text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.badgeStyle === style
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedComponent.name === 'component.topLanguages' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Tema</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['default', 'dark', 'radical', 'tokyonight'].map(theme => (
                        <button
                          key={theme}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { theme })}
                          className={`px-4 py-2 text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.theme === theme
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Layout</label>
                    <div className="flex gap-3">
                       {['compact', 'normal'].map(layout => (
                        <button
                          key={layout}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { layout })}
                          className={`flex-1 px-4 py-2 text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.layout === layout
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {layout}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedComponent.name === 'component.githubTrophies' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Tema dos Troféus</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['flat', 'juicy', 'ocean', 'dark'].map(theme => (
                        <button
                          key={theme}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { theme })}
                          className={`px-4 py-2 text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.theme === theme
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedComponent.name === 'component.activityGraph' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Cor do Gráfico</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['blue', 'green', 'red', 'purple'].map(color => (
                        <button
                          key={color}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { color })}
                          className={`px-4 py-2 text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.color === color
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedComponent.name === 'component.social' ? (
                <div className="space-y-6">
                  <div className="space-y-4">
                    {[
                      { key: 'github', label: 'GitHub URL', placeholder: 'https://github.com/...' },
                      { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/in/...' },
                      { key: 'twitter', label: 'Twitter URL', placeholder: 'https://twitter.com/...' },
                      { key: 'instagram', label: 'Instagram URL', placeholder: 'https://instagram.com/...' },
                      { key: 'portfolio', label: 'Site Pessoal', placeholder: 'https://...' },
                    ].map(link => (
                      <div key={link.key}>
                        <label className="flex items-center gap-2 text-[10px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-[0.2em] mb-2">
                           <Globe className="w-3 h-3" />
                           {link.label}
                        </label>
                        <input
                          type="text"
                          value={selectedComponent.config?.links?.[link.key] || ''}
                          onChange={(e) => {
                            const links = { ...(selectedComponent.config?.links || {}), [link.key]: e.target.value };
                            onUpdateComponentConfig(selectedComponent.id, { links });
                          }}
                          placeholder={link.placeholder}
                          className="w-full px-4 py-3 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 text-neutral-900 dark:text-white transition-all text-sm font-medium"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : selectedComponent.name === 'component.snake' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Esquema de Cores</label>
                    <div className="grid grid-cols-2 gap-3">
                      {['github', 'night-owl', 'monkai', 'solarized'].map(theme => (
                        <button
                          key={theme}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { theme })}
                          className={`px-4 py-2.5 rounded-xl text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.theme === theme
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {theme}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : selectedComponent.name === 'component.visitor' ? (
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Cor do Contador</label>
                    <input
                      type="color"
                      value={selectedComponent.config?.badgeColor || '#007bff'}
                      onChange={(e) => onUpdateComponentConfig(selectedComponent.id, { badgeColor: e.target.value })}
                      className="w-full h-12 rounded-xl border border-neutral-200 dark:border-neutral-700 bg-white dark:bg-neutral-900 p-1 cursor-pointer"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-widest mb-3">Estilo</label>
                    <div className="grid grid-cols-2 gap-3">
                       {['flat', 'plastic', 'flat-square'].map(style => (
                        <button
                          key={style}
                          onClick={() => onUpdateComponentConfig(selectedComponent.id, { style })}
                          className={`px-4 py-2 text-xs font-bold capitalize transition-all border-2 ${
                            selectedComponent.config?.style === style
                              ? 'border-blue-500 bg-blue-50/50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400'
                              : 'border-transparent bg-neutral-50 dark:bg-neutral-900 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="py-12 flex flex-col items-center justify-center text-center px-6">
                   <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mb-6 border-4 border-white dark:border-neutral-800 shadow-xl">
                      <Settings className="w-8 h-8 text-neutral-400 animate-spin-slow" />
                   </div>
                    <h3 className="text-lg font-bold text-neutral-900 dark:text-white mb-2">Configuração Pronta</h3>
                    <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-medium">
                      Este componente já está otimizado para o seu perfil. Mais opções de personalização serão adicionadas em breve!
                    </p>
                </div>
              )}
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-300 h-full flex flex-col">
            <h2 className="text-xl font-bold mb-6 text-neutral-900 dark:text-white tracking-tight">
              {t('sidebar.readmeCreated')}
            </h2>

            {!showCode ? (
              <div className="space-y-4">
                <p className="text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-medium">
                  Tudo pronto! Clique no botão abaixo para gerar o código final do seu README.
                </p>
                <button
                  onClick={handleGenerate}
                  className="w-full px-4 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-[0.98] mt-4 cursor-pointer"
                >
                  Gerar Código
                </button>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in zoom-in-95 duration-300">
                <div className="p-4 bg-green-50 dark:bg-green-900/20 border-2 border-green-500/20 rounded-2xl">
                  <p className="text-sm text-green-800 dark:text-green-300 font-bold flex items-center gap-2">
                    <span className="flex-shrink-0 w-5 h-5 bg-green-500 text-white rounded-full flex items-center justify-center text-[10px]">✓</span>
                    {t('sidebar.success')}
                  </p>
                </div>

                <button 
                  onClick={onCopyReadme}
                  className="w-full px-4 py-3.5 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <Copy className="w-4 h-4" />
                  {t('sidebar.copyCode')}
                </button>

                <button 
                  onClick={onDownloadReadme}
                  className="w-full px-4 py-3.5 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-2xl font-bold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  {t('sidebar.download')}
                </button>

                <button
                  onClick={onReset}
                  className="w-full px-4 py-3.5 bg-white dark:bg-neutral-800 border-2 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 rounded-2xl font-bold hover:bg-neutral-50 dark:hover:bg-neutral-700 transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4 text-red-500" />
                  {t('sidebar.createNew')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="border-t border-neutral-200 dark:border-neutral-700 p-6 bg-neutral-50/50 dark:bg-neutral-900/50">
        <div className="flex items-center justify-center gap-3 mb-6">
          <button
            onClick={() => onStepChange(currentStep === 1 ? 1 : currentStep - 1)}
            disabled={currentStep === 1}
            className="flex-1 px-4 py-2.5 text-sm font-bold border-2 border-neutral-200 dark:border-neutral-700 rounded-xl hover:bg-white dark:hover:bg-neutral-800 transition-all disabled:opacity-30 disabled:cursor-not-allowed bg-white dark:bg-neutral-800 shadow-sm cursor-pointer"
          >
            {t('sidebar.previous')}
          </button>

          {currentStep < 3 && (
            <button
              onClick={() => currentStep === 2 ? onGenerateReadme() : onStepChange(2)}
              disabled={currentStep === 1 && !selectedTemplate}
              className="flex-1 px-4 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 disabled:opacity-50 cursor-pointer"
            >
              {t('sidebar.next')}
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-4">
          {[1, 2, 3].map((step) => (
            <button
              key={step}
              onClick={() => currentStep >= step && onStepChange(step)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer ${
                currentStep === step
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30 scale-110'
                  : currentStep > step || (step === 3 && showCode)
                  ? 'bg-green-500 text-white'
                  : 'bg-neutral-200 dark:bg-neutral-700 text-neutral-500 dark:text-neutral-400'
              }`}
            >
              {(currentStep > step || (step === 3 && showCode)) ? <Check className="w-5 h-5 font-bold" /> : step}
            </button>
          ))}
        </div>
      </div>
    </aside>
  );
}
