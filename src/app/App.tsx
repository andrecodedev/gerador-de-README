import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Preview from './components/Preview';
import { useSettings } from './contexts/SettingsContext';

export interface Template {
  id: string;
  name: string;
  preview: string;
}

export interface Component {
  id: string;
  name: string;
  icon: string;
  category: string;
  enabled: boolean;
  config?: Record<string, any>;
}

export default function App() {
  const { t } = useSettings();
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [components, setComponents] = useState<Component[]>([
    { id: 'header', name: 'component.header', icon: '👋', category: 'info', enabled: true, config: { greeting: 'Olá, eu sou Desenvolvedor', subtitle: 'Criando projetos incríveis com código', emoji: '👋' } },
    { id: '0', name: 'preview.aboutMe', icon: '👤', category: 'info', enabled: true, config: { title: 'Sobre Mim', content: 'Desenvolvedor apaixonado por tecnologia...' } },
    { id: '1', name: 'component.githubStats', icon: '📊', category: 'stats', enabled: false },
    { id: '2', name: 'component.topLanguages', icon: '💻', category: 'stats', enabled: false },
    { id: '3', name: 'component.techStack', icon: '🛠️', category: 'skills', enabled: false },
    { id: '4', name: 'component.githubTrophies', icon: '🏆', category: 'achievements', enabled: false },
    { id: '5', name: 'component.snake', icon: '🐍', category: 'fun', enabled: false },
    { id: '6', name: 'component.visitor', icon: '👁️', category: 'stats', enabled: false },
    { id: '7', name: 'component.social', icon: '🔗', category: 'contact', enabled: false },
    { id: '8', name: 'component.activityGraph', icon: '⚡', category: 'activity', enabled: false },
  ]);
  const [selectedComponentForConfig, setSelectedComponentForConfig] = useState<string | null>(null);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string>('');
  const [showCode, setShowCode] = useState(false);
  const [githubUsername, setGithubUsername] = useState<string>('');

  const templatePresets: Record<string, string[]> = {
    '1': ['header', '0', '1', '7'], // Minimalista
    '2': ['header', '0', '1', '2', '3'], // Profissional
    '3': ['header', '0', '4', '5', '7'], // Criativo
    '4': ['header', '2', '3'], // Tech Stack
    '5': ['header', '0', '3', '7', '8'], // Portfólio
    '6': [], // Começar do Zero
  };

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    const presetIds = templatePresets[template.id] || [];
    setComponents(prev => prev.map(comp => ({
      ...comp,
      enabled: presetIds.includes(comp.id)
    })));
  };

  const handleComponentToggle = (componentId: string) => {
    setComponents(prev => prev.map(comp =>
      comp.id === componentId ? { ...comp, enabled: !comp.enabled } : comp
    ));
  };

  const handleConfigComponent = (componentId: string) => {
    setSelectedComponentForConfig(componentId);
    if (currentStep === 1) setCurrentStep(2);
  };

  const handleUpdateComponentConfig = (componentId: string, config: Record<string, any>) => {
    setComponents(prev => prev.map(comp =>
      comp.id === componentId ? { ...comp, config: { ...comp.config, ...config } } : comp
    ));
  };

  const moveComponent = (id: string, direction: 'up' | 'down') => {
    setComponents(prev => {
      const index = prev.findIndex(c => c.id === id);
      if (index === -1) return prev;
      
      const newComponents = [...prev];
      const newIndex = direction === 'up' ? index - 1 : index + 1;
      
      if (newIndex < 0 || newIndex >= newComponents.length) return prev;
      
      [newComponents[index], newComponents[newIndex]] = [newComponents[newIndex], newComponents[index]];
      return newComponents;
    });
  };

  const handleBackToComponents = () => {
    setSelectedComponentForConfig(null);
  };

  const handleGenerateReadme = () => {
    const enabledComponents = components.filter(c => c.enabled);
    let markdown = `# Hi there 👋\n\n`;

    if (selectedTemplate) {
      markdown += `<!-- Using template: ${selectedTemplate.name} -->\n\n`;
    }

    enabledComponents.forEach(comp => {
      if (comp.id === 'header') {
        markdown += `# ${comp.config?.greeting || 'Hi there'} ${comp.config?.emoji || '👋'}\n\n${comp.config?.subtitle}\n\n`;
      } else if (comp.id === '0') {
        markdown += `## ${comp.config?.title || 'About Me'}\n\n${comp.config?.content}\n\n`;
      } else {
        markdown += `### ${t(comp.name)}\n`;
        markdown += `<!-- ${t(comp.name)} component will be rendered here for user ${githubUsername} -->\n\n`;
      }
    });

    setGeneratedMarkdown(markdown);
    setCurrentStep(3);
    setShowCode(false);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedTemplate(null);
    setComponents(prev => prev.map(c => ({ 
      ...c, 
      enabled: c.id === 'header' || c.id === '0',
      config: c.id === 'header' ? { greeting: 'Olá, eu sou Desenvolvedor', subtitle: 'Criando projetos incríveis com código', emoji: '👋' } :
              c.id === '0' ? { title: 'Sobre Mim', content: 'Desenvolvedor apaixonado por tecnologia...' } : {}
    })));
    setSelectedComponentForConfig(null);
    setGeneratedMarkdown('');
    setShowCode(false);
    setGithubUsername('');
  };

  const handleStepChange = (step: number) => {
    if (step < currentStep) {
      if (currentStep === 3) setShowCode(false);
    }
    setCurrentStep(step);
  };

  const handleCopyReadme = () => {
    navigator.clipboard.writeText(generatedMarkdown);
  };

  const handleDownloadReadme = () => {
    const blob = new Blob([generatedMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'README.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="h-screen flex flex-col bg-neutral-50 dark:bg-neutral-900 transition-colors overflow-hidden">
      <Header 
        githubUsername={githubUsername}
        onSetGithubUsername={setGithubUsername}
        onReset={handleReset}
        projectData={{ components, githubUsername, selectedTemplate }}
      />

      <main className="flex-1 flex overflow-hidden">
        <Sidebar
          currentStep={currentStep}
          selectedTemplate={selectedTemplate}
          components={components}
          selectedComponentForConfig={selectedComponentForConfig}
          onTemplateSelect={handleTemplateSelect}
          onComponentToggle={handleComponentToggle}
          onConfigComponent={handleConfigComponent}
          onUpdateComponentConfig={handleUpdateComponentConfig}
          onMoveComponent={moveComponent}
          onBackToComponents={handleBackToComponents}
          onGenerateReadme={handleGenerateReadme}
          onStepChange={handleStepChange}
          onShowCode={() => setShowCode(true)}
          showCode={showCode}
          generatedMarkdown={generatedMarkdown}
          onCopyReadme={handleCopyReadme}
          onDownloadReadme={handleDownloadReadme}
          onReset={handleReset}
        />

        <Preview
          currentStep={currentStep}
          components={components.filter(c => c.enabled)}
          generatedMarkdown={generatedMarkdown}
          onReset={handleReset}
          allComponents={components}
          selectedTemplate={selectedTemplate}
          onConfigComponent={handleConfigComponent}
          onMoveComponent={moveComponent}
          githubUsername={githubUsername}
          onSetGithubUsername={setGithubUsername}
          showCode={showCode}
          onShowCode={() => setShowCode(true)}
        />
      </main>

      <Footer />
    </div>
  );
}
