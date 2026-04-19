import { Settings, Palette, Languages, Eye } from 'lucide-react';
import { useState } from 'react';
import type { Component, Template } from '../App';
import ThemeMenu from './ThemeMenu';
import LanguageMenu from './LanguageMenu';
import AccessibilityMenu from './AccessibilityMenu';
import SettingsMenu from './SettingsMenu';
import { useTranslation } from '../contexts/LanguageContext';
import { Toaster } from 'sonner';

interface PreviewProps {
  currentStep: number;
  components: Component[];
  generatedMarkdown: string;
  onReset?: () => void;
  allComponents?: Component[];
  selectedTemplate?: Template | null;
}

export default function Preview({ currentStep, components, generatedMarkdown, onReset, allComponents, selectedTemplate }: PreviewProps) {
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const [showLanguageMenu, setShowLanguageMenu] = useState(false);
  const [showAccessibilityMenu, setShowAccessibilityMenu] = useState(false);
  const [showSettingsMenu, setShowSettingsMenu] = useState(false);
  const { t } = useTranslation();

  const projectData = {
    currentStep,
    components: allComponents,
    selectedTemplate,
    generatedMarkdown,
  };

  return (
    <>
      <Toaster position="top-right" />
      <div className="flex-1 bg-neutral-50 dark:bg-neutral-900 flex flex-col transition-colors">
        <div className="bg-white dark:bg-neutral-800 border-b border-neutral-200 dark:border-neutral-700 px-6 py-3 flex items-center justify-end gap-2 relative">
        <div className="relative">
          <button
            onClick={() => {
              setShowSettingsMenu(!showSettingsMenu);
              setShowThemeMenu(false);
              setShowLanguageMenu(false);
              setShowAccessibilityMenu(false);
            }}
            className={`p-2 hover:bg-neutral-100 rounded-lg transition-colors ${
              showSettingsMenu ? 'bg-neutral-100' : ''
            }`}
            aria-label="Configurações"
            title="Configurações"
          >
            <Settings className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
          </button>
          {showSettingsMenu && (
            <SettingsMenu
              onClose={() => setShowSettingsMenu(false)}
              onReset={onReset}
              projectData={projectData}
            />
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
            className={`p-2 hover:bg-neutral-100 rounded-lg transition-colors ${
              showThemeMenu ? 'bg-neutral-100' : ''
            }`}
            aria-label="Tema"
            title="Tema"
          >
            <Palette className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
          </button>
          {showThemeMenu && (
            <ThemeMenu onClose={() => setShowThemeMenu(false)} />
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
            className={`p-2 hover:bg-neutral-100 rounded-lg transition-colors ${
              showLanguageMenu ? 'bg-neutral-100' : ''
            }`}
            aria-label="Idioma"
            title="Idioma"
          >
            <Languages className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
          </button>
          {showLanguageMenu && (
            <LanguageMenu onClose={() => setShowLanguageMenu(false)} />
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
            className={`p-2 hover:bg-neutral-100 rounded-lg transition-colors ${
              showAccessibilityMenu ? 'bg-neutral-100' : ''
            }`}
            aria-label="Acessibilidade"
            title="Acessibilidade"
          >
            <Eye className="w-5 h-5 text-neutral-600 dark:text-neutral-300" />
          </button>
          {showAccessibilityMenu && (
            <AccessibilityMenu onClose={() => setShowAccessibilityMenu(false)} />
          )}
        </div>
      </div>

        <div className="flex-1 overflow-y-auto p-8">
          {currentStep === 3 ? (
            <div className="max-w-4xl mx-auto bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 p-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg text-neutral-900 dark:text-white">{t('preview.generatedCode')}</h3>
                <button className="px-4 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700">
                  {t('preview.copy')}
                </button>
            </div>
            <pre className="bg-neutral-900 text-green-400 p-6 rounded-lg overflow-x-auto text-sm">
              <code>{generatedMarkdown}</code>
            </pre>
            </div>
          ) : (
            <div className="max-w-4xl mx-auto space-y-6">
              <div className="bg-white dark:bg-neutral-800 rounded-lg border border-neutral-200 dark:border-neutral-700 p-8">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full"></div>
                  <div>
                    <h1 className="text-3xl mb-2 text-neutral-900 dark:text-white">{t('preview.greeting')}</h1>
                    <p className="text-neutral-600 dark:text-neutral-300">{t('preview.subtitle')}</p>
                  </div>
                </div>

                <div className="h-px bg-neutral-200 dark:bg-neutral-700 my-6"></div>

                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl mb-3 text-neutral-900 dark:text-white">{t('preview.aboutMe')}</h2>
                    <p className="text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {t('preview.aboutText')}
                    </p>
                  </div>

                  {components.map(component => (
                    <div key={component.id} className="bg-neutral-50 dark:bg-neutral-900 rounded-lg p-6 border border-neutral-200 dark:border-neutral-700">
                      <h3 className="text-lg mb-4 text-neutral-900 dark:text-white">
                        {component.icon} {component.name}
                      </h3>

                    {component.name === 'GitHub Stats' && (
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white p-4 rounded border border-neutral-200">
                          <div className="h-32 bg-gradient-to-r from-blue-100 to-blue-200 rounded flex items-center justify-center">
                            <span className="text-neutral-500">GitHub Stats Card</span>
                          </div>
                        </div>
                        <div className="bg-white p-4 rounded border border-neutral-200">
                          <div className="h-32 bg-gradient-to-r from-purple-100 to-purple-200 rounded flex items-center justify-center">
                            <span className="text-neutral-500">Streak Stats</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {component.name === 'Tech Stack' && (
                      <div className="flex flex-wrap gap-3">
                        {['React', 'TypeScript', 'Node.js', 'Python', 'Docker', 'AWS', 'MongoDB'].map(tech => (
                          <span
                            key={tech}
                            className="px-4 py-2 bg-white border border-neutral-300 rounded-full text-sm text-neutral-700"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}

                    {component.name === 'Top Languages' && (
                      <div className="bg-white p-4 rounded border border-neutral-200">
                        <div className="h-40 bg-gradient-to-r from-green-100 to-green-200 rounded flex items-center justify-center">
                          <span className="text-neutral-500">Top Languages Chart</span>
                        </div>
                      </div>
                    )}

                    {!['GitHub Stats', 'Tech Stack', 'Top Languages'].includes(component.name) && (
                      <div className="bg-white p-4 rounded border border-neutral-200">
                        <div className="h-24 bg-neutral-100 rounded flex items-center justify-center">
                          <span className="text-neutral-400">Preview de {component.name}</span>
                        </div>
                      </div>
                    )}
                  </div>
                ))}

                  {components.length === 0 && (
                    <div className="text-center py-12">
                      <p className="text-neutral-400 dark:text-neutral-500">
                        {t('preview.addComponents')}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
