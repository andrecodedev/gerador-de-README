import { Settings, Palette, Languages, Eye, Check, Copy, ChevronUp, ChevronDown, Github, User, Globe, Trophy, Linkedin, Twitter, Mail } from 'lucide-react';
import { useState } from 'react';
import type { Component, Template } from '../App';
import ThemeMenu from './ThemeMenu';
import LanguageMenu from './LanguageMenu';
import AccessibilityMenu from './AccessibilityMenu';
import SettingsMenu from './SettingsMenu';
import Footer from './Footer';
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
  onScrollProgress?: (direction: 'up' | 'down' | 'center') => void;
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
  onShowCode,
  onScrollProgress
}: PreviewProps) {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const [copied, setCopied] = useState(false);
  const [lastScrollTop, setLastScrollTop] = useState(0);
  const { t } = useSettings();

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget;
    const currentScrollTop = target.scrollTop;
    const scrollHeight = target.scrollHeight;
    const clientHeight = target.clientHeight;

    if (currentScrollTop <= 10) {
      onScrollProgress?.('up');
    } else if (currentScrollTop + clientHeight >= scrollHeight - 10) {
      onScrollProgress?.('down');
    } else if (currentScrollTop > lastScrollTop) {
      // Scroll para baixo
      onScrollProgress?.('center');
    } else {
      // Scroll para cima
      onScrollProgress?.('up');
    }

    setLastScrollTop(currentScrollTop);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedMarkdown);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const renderPreview = () => {
    return components.map((component) => (
      <div
        key={component.id}
        className={`group relative bg-white dark:bg-neutral-800 rounded-[32px] p-4 md:p-8 border-2 border-transparent transition-all animate-in slide-in-from-bottom-4 duration-300 ${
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
          ) : component.id === '1' || component.id === '2' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
                {githubUsername && (
                  <span className="text-xs font-bold px-3 py-1 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-full border border-blue-100 dark:border-blue-800/50 tracking-wide">
                    @{githubUsername}
                  </span>
                )}
              </h3>
              <div className="p-2 bg-neutral-100 dark:bg-neutral-900 rounded-[32px] overflow-hidden">
                <div className={`p-8 md:p-12 transition-colors duration-500 ${
                  component.config?.theme === 'dracula' ? 'bg-[#282a36] text-[#f8f8f2]' :
                  component.config?.theme === 'tokyonight' ? 'bg-[#1a1b26] text-[#a9b1d6]' :
                  component.config?.theme === 'material' ? 'bg-[#263238] text-[#eeffff]' :
                  'bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white'
                }`}>
                  {!githubUsername && (
                    <div className="mb-6 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[10px] font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest text-center">
                      Modo Visualização: Insira seu usuário no topo para dados reais
                    </div>
                  )}
                  {component.id === '1' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-6">
                        <p className="text-3xl font-black">⭐ Total Stars: <span className="text-blue-500">243</span></p>
                        <p className="text-3xl font-black">🔥 Commits: <span className="text-blue-500">1.2k</span></p>
                        <p className="text-3xl font-black">💼 PRs: <span className="text-blue-500">86</span></p>
                      </div>
                      <div className="flex flex-col items-center justify-center border-l-4 border-neutral-100 dark:border-neutral-700 pl-8">
                         <div className="w-24 h-24 rounded-full border-8 border-blue-500 flex items-center justify-center text-4xl font-black">A+</div>
                         <p className="mt-4 font-bold uppercase tracking-widest text-neutral-400">GitHub Rank</p>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-6">
                      {[
                        { lang: 'JavaScript', p: '45%', color: 'bg-yellow-400' },
                        { lang: 'TypeScript', p: '35%', color: 'bg-blue-500' },
                        { lang: 'HTML/CSS', p: '20%', color: 'bg-orange-500' }
                      ].map((l, i) => (
                        <div key={i} className="space-y-2">
                          <div className="flex justify-between font-bold text-sm">
                            <span>{l.lang}</span>
                            <span>{l.p}</span>
                          </div>
                          <div className="h-3 w-full bg-neutral-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                            <div className={`h-full ${l.color} animate-in slide-in-from-left duration-1000`} style={{ width: l.p }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : component.id === '3' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="flex flex-wrap gap-4 p-8 bg-neutral-50 dark:bg-neutral-900/50 rounded-[32px] border-2 border-dashed border-neutral-200 dark:border-neutral-800">
                {(component.config?.techs || ['React', 'TypeScript', 'Node.js', 'Next.js', 'Tailwind', 'PostgreSQL', 'Docker']).map((tech: string, i: number) => (
                  <div 
                    key={tech} 
                    className="flex items-center gap-3 px-6 py-3 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl text-sm font-black text-neutral-700 dark:text-neutral-300 shadow-xl shadow-neutral-200/20 dark:shadow-none hover:-translate-y-2 hover:border-blue-500 transition-all duration-300 select-none animate-in fade-in slide-in-from-bottom-2"
                    style={{ animationDelay: `${i * 50}ms` }}
                  >
                    <div className="w-2 h-2 rounded-full bg-blue-500" />
                    {tech}
                  </div>
                ))}
              </div>
            </div>
          ) : component.id === '5' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="relative p-8 bg-neutral-950 rounded-[32px] overflow-hidden group/snake border-4 border-neutral-900 shadow-2xl">
                <div className="flex gap-4 mb-4">
                  {[1, 2, 3, 4, 5, 6].map(i => (
                    <div key={i} className="flex flex-col gap-2">
                       {[1, 2, 3, 4, 5].map(j => (
                         <div 
                           key={j} 
                           className={`w-6 h-6 rounded-md transition-all duration-500`}
                           style={{ 
                             backgroundColor: 
                               component.config?.theme === 'night-owl' ? (Math.random() > 0.7 ? '#82aaff' : '#011627') :
                               component.config?.theme === 'monkai' ? (Math.random() > 0.7 ? '#a6e22e' : '#272822') :
                               component.config?.theme === 'solarized' ? (Math.random() > 0.7 ? '#b58900' : '#002b36') :
                               (Math.random() > 0.7 ? '#2ea44f' : '#161b22')
                           }}
                         />
                       ))}
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                <div className="absolute bottom-6 right-8 text-[10px] font-black text-white/20 uppercase tracking-[0.3em]">
                  Live Preview: {component.config?.theme || 'github'}
                </div>
              </div>
            </div>
          ) : component.id === '4' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="flex flex-wrap gap-4 p-8 bg-neutral-50 dark:bg-neutral-900/50 rounded-[32px] border border-neutral-100 dark:border-neutral-800">
                {[
                  { name: 'Commits', color: 'text-amber-500', bg: 'bg-amber-100/50 dark:bg-amber-900/20' },
                  { name: 'Pull Requests', color: 'text-blue-500', bg: 'bg-blue-100/50 dark:bg-blue-900/20' },
                  { name: 'Stars', color: 'text-yellow-500', bg: 'bg-yellow-100/50 dark:bg-yellow-900/20' },
                  { name: 'Followers', color: 'text-emerald-500', bg: 'bg-emerald-100/50 dark:bg-emerald-900/20' },
                ].map((trophy, i) => (
                  <div key={i} className={`flex-1 min-w-[140px] p-5 ${trophy.bg} rounded-2xl border border-white/50 dark:border-white/5 flex flex-col items-center gap-3 animate-in fade-in zoom-in-95 duration-500`} style={{ animationDelay: `${i * 100}ms` }}>
                    <Trophy className={`w-8 h-8 ${trophy.color}`} />
                    <div className="text-center">
                      <p className="text-[10px] font-black uppercase tracking-widest text-neutral-400 mb-1">{trophy.name}</p>
                      <p className="text-lg font-black text-neutral-700 dark:text-neutral-300">Rank A</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : component.id === '6' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="flex justify-center p-12 bg-neutral-50 dark:bg-neutral-900/50 rounded-[32px] relative overflow-hidden group/badge">
                <div className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full shadow-2xl flex items-center gap-4 border-4 border-white dark:border-neutral-800 group-hover:scale-110 transition-all duration-500">
                  <span className="text-white text-sm font-black uppercase tracking-tighter">Visitors</span>
                  <div className="w-px h-6 bg-white/20" />
                  <span className="text-white font-mono text-xl font-black">001,432</span>
                </div>
                {/* Decorative particles */}
                <div className="absolute top-4 right-10 w-2 h-2 rounded-full bg-blue-400/20 animate-ping" />
                <div className="absolute bottom-6 left-12 w-3 h-3 rounded-full bg-indigo-400/20 animate-bounce" />
              </div>
            </div>
          ) : component.id === '7' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="flex flex-wrap justify-center gap-6 p-10 bg-neutral-50 dark:bg-neutral-900 rounded-[32px]">
                {[
                  { icon: <Linkedin />, color: 'bg-[#0077b5]', name: 'LinkedIn' },
                  { icon: <Twitter />, color: 'bg-[#1da1f2]', name: 'Twitter' },
                  { icon: <Github />, color: 'bg-[#24292e]', name: 'GitHub' },
                  { icon: <Mail />, color: 'bg-[#ea4335]', name: 'Gmail' },
                ].map((social, i) => (
                  <div key={i} className={`${social.color} p-4 rounded-2xl text-white shadow-lg hover:-translate-y-2 transition-all duration-300 cursor-pointer animate-in fade-in slide-in-from-bottom-4`} style={{ animationDelay: `${i * 100}ms` }}>
                    {social.icon}
                  </div>
                ))}
              </div>
            </div>
          ) : component.id === '8' ? (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="p-8 bg-neutral-900 rounded-[32px] overflow-hidden border-2 border-neutral-800 shadow-2xl">
                 <div className="flex items-end gap-1.5 h-32">
                    {[30, 45, 25, 60, 85, 40, 55, 90, 35, 50, 70, 45, 80, 20, 55, 65, 40].map((h, i) => (
                      <div 
                        key={i} 
                        className="flex-1 bg-gradient-to-t from-blue-600 to-indigo-400 rounded-t-sm animate-in slide-in-from-bottom-full duration-1000"
                        style={{ height: `${h}%`, animationDelay: `${i * 30}ms` }}
                      />
                    ))}
                 </div>
                 <div className="mt-4 pt-4 border-t border-white/5 flex justify-between text-[10px] font-black text-neutral-500 uppercase tracking-widest">
                    <span>Jan</span>
                    <span>Mar</span>
                    <span>Jun</span>
                    <span>Sep</span>
                    <span>Dec</span>
                 </div>
              </div>
            </div>
          ) : (
            <>
              <h3 className="text-2xl font-bold mb-8 text-neutral-900 dark:text-white flex items-center gap-5">
                <span className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">{component.icon}</span>
                {t(component.name)}
              </h3>
              <div className="p-8 bg-neutral-50 dark:bg-neutral-900 rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-700 flex flex-col items-center justify-center text-center opacity-50">
                 <Settings className="w-8 h-8 mb-4 text-neutral-300" />
                 <p className="text-sm font-bold text-neutral-400 uppercase tracking-widest">Prévia em desenvolvimento</p>
              </div>
            </>
          )}
        </div>
      </div>
    ));
  };

  return (
    <>
      <div className="flex-1 h-full bg-neutral-50 dark:bg-neutral-900 flex flex-col transition-colors overflow-hidden relative">
        <div 
          id="preview-scroll"
          className="flex-1 overflow-y-auto scroll-smooth flex flex-col" 
          onScroll={handleScroll}
        >
          <div className="flex-1 w-full flex flex-col">
            <div className="max-w-4xl mx-auto w-full flex-1 p-4 md:p-8 lg:p-12 d-flex align-items-center">
              <div className="bg-white dark:bg-neutral-800 rounded-[40px] shadow-2xl border border-neutral-100 dark:border-neutral-700/50 overflow-hidden animate-in fade-in zoom-in-95 duration-500">
                 {currentStep === 3 && showCode ? (
                  <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="bg-neutral-900 px-6 py-4 flex items-center justify-between">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500" />
                        <div className="w-3 h-3 rounded-full bg-green-500" />
                      </div>
                      <div className="flex items-center gap-2">
                        <Github className="w-4 h-4 text-neutral-400" />
                        <h3 className="text-sm font-medium text-neutral-400">{t('preview.secure')}</h3>
                      </div>
                      <button
                        onClick={handleCopy}
                        className="flex items-center gap-2 px-3 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-xs rounded-lg transition-all border border-neutral-700 active:scale-95"
                      >
                        {copied ? <Check className="w-3.5 h-3.5 text-green-500" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copiado!' : t('preview.copy')}
                      </button>
                    </div>
                    <div className="p-0">
                      <pre className="bg-neutral-950 text-neutral-300 p-8 overflow-x-auto text-sm leading-relaxed selection:bg-blue-500/30 custom-scrollbar">
                        <code className="font-mono">{generatedMarkdown}</code>
                      </pre>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-0">
                    <div className="p-2 md:p-3 bg-neutral-50 dark:bg-neutral-900/50 border-b border-neutral-100 dark:border-neutral-700 flex items-center gap-1.5 px-6 md:px-8">
                      <div className="flex gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-400/20 dark:bg-red-400/10 border border-red-400/30" />
                        <div className="w-3 h-3 rounded-full bg-amber-400/20 dark:bg-amber-400/10 border border-amber-400/30" />
                        <div className="w-3 h-3 rounded-full bg-emerald-400/20 dark:bg-emerald-400/10 border border-emerald-400/30" />
                      </div>
                      <div className="mx-auto flex items-center gap-2.5 opacity-40">
                        <Settings className="w-3.5 h-3.5 text-neutral-500 animate-spin-slow" />
                        <span className="text-[10px] md:text-xs font-bold text-neutral-500 tracking-[0.2em] uppercase">{t('preview.visual')}</span>
                      </div>
                    </div>
                    <div className="p-6 md:p-12 lg:p-16">
                      {components.length === 0 ? (
                        <div className="text-center py-24 opacity-50">
                          <div className="w-20 h-20 bg-neutral-100 dark:bg-neutral-900 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Palette className="w-10 h-10 text-neutral-300" />
                          </div>
                          <p className="text-xl font-medium">{t('preview.addComponents')}</p>
                        </div>
                      ) : (
                        <div className="space-y-16">
                          {renderPreview()}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
            
            {/* Footer ocupando largura total */}
            <div className="mt-auto">
              <div className="max-w-7xl mx-auto opacity-60 hover:opacity-100 transition-opacity duration-500">
                <Footer />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
