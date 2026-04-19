import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Sidebar from './components/Sidebar';
import Preview from './components/Preview';
import { SettingsProvider } from './contexts/SettingsContext';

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
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [components, setComponents] = useState<Component[]>([
    { id: '1', name: 'GitHub Stats', icon: '📊', category: 'stats', enabled: false },
    { id: '2', name: 'Top Languages', icon: '💻', category: 'stats', enabled: false },
    { id: '3', name: 'Tech Stack', icon: '🛠️', category: 'skills', enabled: false },
    { id: '4', name: 'Trophies', icon: '🏆', category: 'achievements', enabled: false },
    { id: '5', name: 'Snake Animation', icon: '🐍', category: 'fun', enabled: false },
    { id: '6', name: 'Visitor Badge', icon: '👁️', category: 'stats', enabled: false },
    { id: '7', name: 'Social Links', icon: '🔗', category: 'contact', enabled: false },
    { id: '8', name: 'Recent Activity', icon: '⚡', category: 'activity', enabled: false },
  ]);
  const [selectedComponentForConfig, setSelectedComponentForConfig] = useState<string | null>(null);
  const [generatedMarkdown, setGeneratedMarkdown] = useState<string>('');

  const handleTemplateSelect = (template: Template) => {
    setSelectedTemplate(template);
    setCurrentStep(2);
  };

  const handleComponentToggle = (componentId: string) => {
    setComponents(prev => prev.map(comp =>
      comp.id === componentId ? { ...comp, enabled: !comp.enabled } : comp
    ));
  };

  const handleConfigComponent = (componentId: string) => {
    setSelectedComponentForConfig(componentId);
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

    markdown += `## About Me\n\nI'm a developer passionate about creating amazing projects!\n\n`;

    if (enabledComponents.length > 0) {
      markdown += `## My Profile\n\n`;
      enabledComponents.forEach(comp => {
        markdown += `### ${comp.name}\n`;
        markdown += `<!-- ${comp.name} component will be rendered here -->\n\n`;
      });
    }

    setGeneratedMarkdown(markdown);
    setCurrentStep(3);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setSelectedTemplate(null);
    setComponents(prev => prev.map(c => ({ ...c, enabled: false })));
    setSelectedComponentForConfig(null);
    setGeneratedMarkdown('');
  };

  return (
    <SettingsProvider>
      <div className="h-screen flex flex-col bg-neutral-50 dark:bg-neutral-900 transition-colors overflow-hidden">
        <Header />

        <main className="flex-1 flex overflow-hidden">
          <Sidebar
            currentStep={currentStep}
            selectedTemplate={selectedTemplate}
            components={components}
            selectedComponentForConfig={selectedComponentForConfig}
            onTemplateSelect={handleTemplateSelect}
            onComponentToggle={handleComponentToggle}
            onConfigComponent={handleConfigComponent}
            onBackToComponents={handleBackToComponents}
            onGenerateReadme={handleGenerateReadme}
            onStepChange={setCurrentStep}
          />

          <Preview
            currentStep={currentStep}
            components={components.filter(c => c.enabled)}
            generatedMarkdown={generatedMarkdown}
            onReset={handleReset}
            allComponents={components}
            selectedTemplate={selectedTemplate}
          />
        </main>

        <Footer />
      </div>
    </SettingsProvider>
  );
}
