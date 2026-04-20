import { Settings, Palette, Languages, Eye, Check, Copy, ChevronUp, ChevronDown, Github, User, Globe, Trophy } from 'lucide-react';
import { useState } from 'react';
import type { Component, Template } from '../App';
import ThemeMenu from './ThemeMenu';
import LanguageMenu from './LanguageMenu';
import AccessibilityMenu from './AccessibilityMenu';
import SettingsMenu from './SettingsMenu';
import { useSettings } from '../contexts/SettingsContext';
import { Toaster } from 'sonner';

interface PreviewProps {
  currentStep: number;
  components: Component[];
  generatedMarkdown: string;
  onReset?: () => void;
  allComponents?: Component[];
  selectedTemplate?: Template | null;
  onConfigComponent: (componentId: string) => void;
  onMoveComponent: (id: string, direction: 'up' | 'down') => void;
  githubUsername: string;
  onSetGithubUsername: (val: string) => void;
  showCode: boolean;
  onShowCode: () => void;
}

export default function Preview({ 
  currentStep, 
  components, 
  generatedMarkdown, 
  onReset, 
  allComponents, 
  selectedTemplate,
  onConfigComponent,
  onMoveComponent,
  githubUsername,
  onSetGithubUsername,
  showCode,
  onShowCode
}: PreviewProps) {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const { t } = useSettings();

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const projectData = {
    currentStep,
    components: allComponents,
    selectedTemplate,
    generatedMarkdown,
  };

  return (
    <>
      <Toaster position="top-right" />
      <div className="flex-1 bg-neutral-50 dark:bg-neutral-900 flex flex-col transition-colors overflow-hidden">
        {/* Toolbar */}
        <div className="bg-white/80 dark:bg-neutral-800/80 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-700 px-6 py-3 flex items-center justify-end gap-3 z-10">
          <div className="relative">
            <button
              onClick={() => {
                setShowSettingsMenu(!showSettingsMenu);
                setShowThemeMenu(false);
                setShowLanguageMenu(false);
                setShowAccessibilityMenu(false);
              }}
              className={`p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-all ${
                showSettingsMenu ? 'bg-neutral-100 dark:bg-neutral-700 ring-2 ring-blue-500/20' : ''
              }`}
              aria-label={t('preview.settings')}
              title={t('preview.settings')}
            >
              <Settings className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            </button>
            {showSettingsMenu && (
              <div className="animate-in fade-in zoom-in-95 duration-200">
                <SettingsMenu
                  onClose={() => setShowSettingsMenu(false)}
                  onReset={onReset}
                  projectData={projectData}
                  githubUsername={githubUsername}
                  onSetGithubUsername={onSetGithubUsername}
                />
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setShowThemeMenu(!showThemeMenu);
                setShowSettingsMenu(false);
                setShowLanguageMenu(false);
                setShowAccessibilityMenu(false);
              }}
              className={`p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-all ${
                showThemeMenu ? 'bg-neutral-100 dark:bg-neutral-700 ring-2 ring-blue-500/20' : ''
              }`}
              aria-label={t('preview.theme')}
              title={t('preview.theme')}
            >
              <Palette className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            </button>
            {showThemeMenu && (
              <div className="animate-in fade-in zoom-in-95 duration-200">
                <ThemeMenu onClose={() => setShowThemeMenu(false)} />
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setShowLanguageMenu(!showLanguageMenu);
                setShowSettingsMenu(false);
                setShowThemeMenu(false);
                setShowAccessibilityMenu(false);
              }}
              className={`p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-all ${
                showLanguageMenu ? 'bg-neutral-100 dark:bg-neutral-700 ring-2 ring-blue-500/20' : ''
              }`}
              aria-label={t('preview.language')}
              title={t('preview.language')}
            >
              <Languages className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            </button>
            {showLanguageMenu && (
              <div className="animate-in fade-in zoom-in-95 duration-200">
                <LanguageMenu onClose={() => setShowLanguageMenu(false)} />
              </div>
            )}
          </div>

          <div className="relative">
            <button
              onClick={() => {
                setShowAccessibilityMenu(!showAccessibilityMenu);
                setShowSettingsMenu(false);
                setShowThemeMenu(false);
                setShowLanguageMenu(false);
              }}
              className={`p-2.5 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-xl transition-all ${
                showAccessibilityMenu ? 'bg-neutral-100 dark:bg-neutral-700 ring-2 ring-blue-500/20' : ''
              }`}
              aria-label={t('preview.accessibility')}
              title={t('preview.accessibility')}
            >
              <Eye className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
            </button>
            {showAccessibilityMenu && (
              <div className="animate-in fade-in zoom-in-95 duration-200">
                <AccessibilityMenu onClose={() => setShowAccessibilityMenu(false)} />
              </div>
            )}
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 scroll-smooth">
          <div className="max-w-4xl mx-auto">
            {currentStep === 3 && showCode ? (
              <div className="bg-white dark:bg-neutral-800 rounded-2xl border border-neutral-200 dark:border-neutral-700 shadow-xl overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                <div className="bg-neutral-900 px-6 py-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <h3 className="text-sm font-medium text-neutral-400">README.md</h3>
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-2 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs rounded-lg transition-colors border border-neutral-700"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copiado!' : t('preview.copy')}
                  </button>
                </div>
                <div className="p-0">
                  <pre className="bg-neutral-950 text-neutral-300 p-8 overflow-x-auto text-sm leading-relaxed selection:bg-blue-500/30">
                    <code className="font-mono">{generatedMarkdown}</code>
                  </pre>
                </div>
              </div>
            ) : (
              <div className="bg-white dark:bg-neutral-800 rounded-3xl border border-neutral-200 dark:border-neutral-700 shadow-2xl shadow-neutral-200 dark:shadow-none p-8 md:p-12 animate-in fade-in zoom-in-95 duration-500">
                <div className="space-y-12">
                  {components.map((component) => (
                    <div
                      key={component.id}
                      className={`group relative bg-white dark:bg-neutral-800 rounded-[32px] p-8 border-2 border-transparent transition-all animate-in slide-in-from-bottom-4 duration-300 ${
                        currentStep === 2 ? 'hover:border-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/5' : ''
                      }`}
                    >
                      {/* Hover Controls (Step 2 Only) */}
                      {currentStep === 2 && (
                        <div className="absolute -right-4 top-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-2 group-hover:translate-x-12 z-20">
                          <button
                            onClick={(e) => { e.stopPropagation(); onMoveComponent(component.id, 'up'); }}
                            className="p-2.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:border-blue-500 hover:text-blue-500 transition-all shadow-xl shadow-neutral-200/50 dark:shadow-none cursor-pointer"
                            title="Subir"
                          >
                            <ChevronUp className="w-4 h-4" />
                          </button>
                          <button
                            onClick={(e) => { e.stopPropagation(); onMoveComponent(component.id, 'down'); }}
                            className="p-2.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:border-blue-500 hover:text-blue-500 transition-all shadow-xl shadow-neutral-200/50 dark:shadow-none cursor-pointer"
                            title="Descer"
                          >
                            <ChevronDown className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onConfigComponent(component.id)}
                            className="p-2.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl hover:border-blue-500 hover:text-blue-500 transition-all shadow-xl shadow-neutral-200/50 dark:shadow-none cursor-pointer"
                            title="Configurar"
                          >
                            <Settings className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      <div 
                        onClick={() => currentStep === 2 && onConfigComponent(component.id)} 
                        className={currentStep === 2 ? 'cursor-pointer' : ''}
                      >
                        {component.id === 'header' ? (
                          <div className="flex flex-col md:flex-row items-center md:items-start gap-8 mb-4">
                            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 via-indigo-600 to-purple-700 rounded-3xl rotate-3 hover:rotate-0 transition-transform duration-300 shadow-xl flex items-center justify-center text-5xl">
                              {component.config?.emoji || '👋'}
                            </div>
                            <div className="text-center md:text-left">
                              <h1 className="text-4xl font-bold mb-3 text-neutral-900 dark:text-white tracking-tight">
                                {component.config?.greeting || t('preview.greeting')}
                              </h1>
                              <p className="text-xl text-neutral-500 dark:text-neutral-400 font-medium">
                                {component.config?.subtitle || t('preview.subtitle')}
                              </p>
                            </div>
                          </div>
                        ) : component.id === '0' ? (
                          <div className="space-y-6">
                            <h2 className="text-3xl font-extrabold mb-6 text-neutral-900 dark:text-white tracking-tight flex items-center gap-4">
                              <span className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xl shadow-inner italic">
                                {component.icon}
                              </span>
                              {component.config?.title || t('preview.aboutMe')}
                            </h2>
                            <p className="text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed max-w-3xl whitespace-pre-wrap font-medium">
                              {component.config?.content || t('preview.aboutText')}
                            </p>
                          </div>
                        ) : (
                          <>
                            <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                              <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                              {t(component.name)}
                              {githubUsername && (component.name === 'component.githubStats' || component.name === 'component.topLanguages') && (
                                <span className="text-xs font-bold px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-800/50 tracking-wide">
                                  @{githubUsername}
                                </span>
                              )}
                            </h3>

                            {component.name === 'component.githubStats' && (
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className={`p-6 rounded-2xl border-2 border-dashed transition-colors ${
                                  component.config?.theme === 'dark' || component.config?.theme === 'tokyonight' 
                                    ? 'bg-neutral-900 border-neutral-700' 
                                    : 'bg-neutral-50 border-neutral-200'
                                }`}>
                                  <div className="h-32 flex flex-col items-center justify-center">
                                    <div className="w-full space-y-3 mb-4">
                                      <div className={`h-2.5 rounded-full w-4/5 ${component.config?.theme === 'dark' ? 'bg-blue-500' : 'bg-blue-600'}`}></div>
                                      <div className={`h-2.5 rounded-full w-2/3 ${component.config?.theme === 'dark' ? 'bg-neutral-700' : 'bg-neutral-200'}`}></div>
                                      <div className={`h-2.5 rounded-full w-3/5 ${component.config?.theme === 'dark' ? 'bg-neutral-700' : 'bg-neutral-200'}`}></div>
                                    </div>
                                    <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${component.config?.theme === 'dark' ? 'text-neutral-500' : 'text-neutral-400'}`}>
                                      {component.config?.theme || 'Default'} Theme
                                    </span>
                                  </div>
                                </div>
                                <div className="bg-neutral-50 dark:bg-neutral-900/50 p-6 rounded-2xl border-2 border-dashed border-neutral-200 dark:border-neutral-800">
                                  <div className="h-32 flex flex-col items-center justify-center">
                                    <div className="relative w-16 h-16 mb-4">
                                      <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
                                      <div className="absolute inset-0 rounded-full border-4 border-blue-500 border-t-transparent animate-spin-slow"></div>
                                      <div className="absolute inset-0 flex items-center justify-center text-blue-500 font-bold text-xs font-mono">85%</div>
                                    </div>
                                    <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.2em]">Streak Stats</span>
                                  </div>
                                </div>
                              </div>
                            )}

                            {component.name === 'component.techStack' && (
                               <div className="flex flex-wrap gap-4">
                                {(component.config?.techs || ['React', 'TypeScript', 'Node.js', 'Python']).map((tech: string) => (
                                  <span
                                    key={tech}
                                    className={`px-6 py-3 bg-neutral-50 dark:bg-neutral-900/50 border-2 border-neutral-100 dark:border-neutral-800 text-sm font-bold text-neutral-700 dark:text-neutral-300 flex items-center gap-3 transition-all hover:scale-105 duration-300 ${
                                      component.config?.badgeStyle === 'for-the-badge' ? 'rounded-none uppercase tracking-widest' : 
                                      component.config?.badgeStyle === 'plastic' ? 'rounded-lg shadow-inner' : 'rounded-2xl'
                                    }`}
                                  >
                                    <span className="w-5 h-5 rounded-lg bg-white dark:bg-neutral-800 flex items-center justify-center text-[10px] shadow-sm border border-neutral-100 dark:border-neutral-700">
                                      {tech[0]}
                                    </span>
                                    {tech}
                                  </span>
                                ))}
                              </div>
                            )}

                            {component.name === 'component.topLanguages' && (
                              <div className={`p-8 rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 transition-colors ${
                                component.config?.theme === 'dark' || component.config?.theme === 'tokyonight' ? 'bg-neutral-900/50' : 'bg-neutral-50'
                              }`}>
                                {component.config?.layout === 'compact' ? (
                                  <div className="flex items-center gap-10">
                                     <div className="w-24 h-24 rounded-full border-8 border-blue-500 border-r-yellow-400 border-b-indigo-500 relative">
                                        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-neutral-500">LANGS</div>
                                     </div>
                                     <div className="space-y-3 flex-1">
                                        {['TypeScript', 'JavaScript', 'CSS'].map((l, i) => (
                                          <div key={l} className="flex items-center gap-3">
                                             <div className={`w-3 h-3 rounded-full ${i === 0 ? 'bg-blue-500' : i === 1 ? 'bg-yellow-400' : 'bg-indigo-500'}`}></div>
                                             <span className="text-xs font-bold text-neutral-500">{l}</span>
                                          </div>
                                        ))}
                                     </div>
                                  </div>
                                ) : (
                                  <div className="space-y-6">
                                    {[
                                      { label: 'TypeScript', color: 'bg-blue-500', width: 'w-4/5' },
                                      { label: 'JavaScript', color: 'bg-yellow-400', width: 'w-2/3' },
                                      { label: 'CSS', color: 'bg-indigo-500', width: 'w-1/3' }
                                    ].map(lang => (
                                      <div key={lang.label}>
                                        <div className="flex justify-between text-xs font-bold mb-2 text-neutral-500 dark:text-neutral-400 uppercase tracking-widest">
                                          <span>{lang.label}</span>
                                          <span>{lang.width === 'w-4/5' ? '80%' : lang.width === 'w-2/3' ? '65%' : '30%'}</span>
                                        </div>
                                        <div className="h-4 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden shadow-inner">
                                          <div className={`${lang.width} h-full ${lang.color} shadow-lg`} />
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            )}

                            {component.name === 'component.githubTrophies' && (
                              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {['Rank', 'Stars', 'Commits', 'PRs'].map((t, i) => (
                                  <div key={t} className={`p-4 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center text-center gap-3 transition-colors ${
                                    component.config?.theme === 'dark' ? 'bg-neutral-900 border-neutral-800' : 
                                    component.config?.theme === 'ocean' ? 'bg-blue-50 border-blue-200' : 'bg-neutral-50 border-neutral-200'
                                  }`}>
                                    <Trophy className={`w-6 h-6 ${i === 0 ? 'text-yellow-500' : 'text-neutral-400'}`} />
                                    <div>
                                      <p className="text-[8px] font-black uppercase text-neutral-400 tracking-widest mb-1">{t}</p>
                                      <p className={`text-sm font-bold ${component.config?.theme === 'dark' ? 'text-white' : 'text-neutral-900'}`}>{i === 0 ? 'SSS' : 'A+'}</p>
                                    </div>
                                  </div>
                                ))}
                              </div>
                            )}

                            {component.name === 'component.activityGraph' && (
                              <div className="bg-neutral-50 dark:bg-neutral-900/50 p-8 rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-800">
                                <div className="flex items-end gap-1 h-32 px-4">
                                  {Array.from({ length: 30 }).map((_, i) => (
                                    <div 
                                      key={i} 
                                      className={`flex-1 rounded-sm w-full transition-all duration-500 ${
                                        component.config?.color === 'green' ? 'bg-green-500' : 
                                        component.config?.color === 'red' ? 'bg-red-500' : 
                                        component.config?.color === 'purple' ? 'bg-purple-500' : 'bg-blue-500'
                                      }`}
                                      style={{ height: `${Math.random() * 100}%`, opacity: 0.3 + Math.random() * 0.7 }}
                                    ></div>
                                  ))}
                                </div>
                                <div className="mt-4 flex justify-between text-[8px] font-bold text-neutral-400 uppercase tracking-[0.3em]">
                                  <span>Julho</span>
                                  <span>Agosto</span>
                                  <span>Setembro</span>
                                </div>
                              </div>
                            )}

                            {component.name === 'component.social' && (
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {Object.entries(component.config?.links || { github: 'https://github.com', linkedin: 'https://linkedin.com' })
                                  .filter(([_, url]) => url)
                                  .map(([platform, url]) => (
                                  <div key={platform} className="px-6 py-4 bg-neutral-50 dark:bg-neutral-900/50 border-2 border-neutral-100 dark:border-neutral-800 rounded-2xl flex items-center gap-4 group/item hover:border-blue-500/30 transition-all">
                                    <div className="w-10 h-10 bg-white dark:bg-neutral-800 rounded-xl flex items-center justify-center shadow-sm">
                                      <Globe className="w-5 h-5 text-blue-500" />
                                    </div>
                                    <div>
                                      <p className="text-[10px] font-black text-neutral-400 dark:text-neutral-500 uppercase tracking-widest leading-none mb-1">{platform}</p>
                                      <p className="text-sm font-bold text-neutral-600 dark:text-neutral-300 truncate max-w-[150px]">{url as string}</p>
                                    </div>
                                  </div>
                                ))}
                                {Object.entries(component.config?.links || {}).filter(([_, url]) => url).length === 0 && (
                                  <p className="text-sm text-neutral-400 italic">Nenhum link configurado ainda.</p>
                                )}
                              </div>
                            )}

                            {component.name === 'component.snake' && (
                              <div className={`p-8 rounded-3xl border-2 border-dashed transition-all ${
                                component.config?.theme === 'night-owl' ? 'bg-slate-900 border-slate-700' : 
                                component.config?.theme === 'monkai' ? 'bg-[#272822] border-neutral-700' : 'bg-neutral-50 border-neutral-200 dark:bg-neutral-900/50 dark:border-neutral-800'
                              }`}>
                                <div className="aspect-[21/9] w-full relative overflow-hidden rounded-xl bg-black/5 dark:bg-white/5 p-4">
                                  <div className="absolute top-10 left-10 flex gap-1 animate-snake-move">
                                    {[1, 2, 3, 4, 5].map(i => (
                                      <div key={i} className={`w-3 h-3 rounded-sm ${
                                        component.config?.theme === 'solarized' ? 'bg-orange-500' : 'bg-green-500'
                                      }`} />
                                    ))}
                                    <div className="w-3 h-3 rounded-sm bg-red-500 animate-pulse ml-10" />
                                  </div>
                                  <div className="absolute bottom-4 right-4 text-[10px] font-mono text-neutral-400">
                                    Snake Animation Game
                                  </div>
                                </div>
                              </div>
                            )}

                            {component.name === 'component.visitor' && (
                               <div className="flex justify-center">
                                 <div className={`px-6 py-2 flex items-center gap-4 transition-all ${
                                   component.config?.style === 'for-the-badge' ? 'bg-neutral-800 text-white uppercase font-black' : 
                                   component.config?.style === 'plastic' ? 'rounded shadow-md bg-neutral-100 dark:bg-neutral-800 border' : 'rounded-full border dark:border-neutral-700'
                                 }`}>
                                   <Eye className="w-4 h-4 text-blue-500" />
                                   <div className="h-4 w-px bg-neutral-300 dark:bg-neutral-600"></div>
                                   <span className="text-sm font-bold tabular-nums" style={{ color: component.config?.badgeColor }}>
                                      1,234 Visualizações
                                   </span>
                                 </div>
                               </div>
                            )}

                            {!['component.githubStats', 'component.techStack', 'component.topLanguages', 'component.social', 'component.githubTrophies', 'component.activityGraph', 'component.snake', 'component.visitor'].includes(component.name) && (
                              <div className="bg-neutral-50 dark:bg-neutral-900/50 p-10 rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
                                <div className="w-16 h-16 bg-white dark:bg-neutral-800 rounded-2xl flex items-center justify-center text-3xl mb-4 shadow-sm">
                                  {component.icon}
                                </div>
                                <span className="text-sm text-neutral-400 dark:text-neutral-500 font-bold uppercase tracking-widest">
                                  {t(component.name)} Preview
                                </span>
                              </div>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                  {components.length === 0 && (
                    <div className="text-center py-24 bg-neutral-50 dark:bg-neutral-900/40 rounded-[32px] border-2 border-dashed border-neutral-200 dark:border-neutral-800">
                      <div className="w-16 h-16 bg-neutral-100 dark:bg-neutral-800 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Palette className="w-8 h-8 text-neutral-300 dark:text-neutral-600" />
                      </div>
                      <p className="text-xl text-neutral-400 dark:text-neutral-500 font-medium px-6">
                        {t('preview.addComponents')}
                      </p>
                    </div>
                  )}
                </div>
              )}
          </div>
        </div>
      </div>
    </>
  );
}
