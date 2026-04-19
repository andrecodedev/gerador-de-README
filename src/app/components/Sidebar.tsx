import { Search, Settings, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import type { Template, Component } from '../App';

interface SidebarProps {
  currentStep: number;
  selectedTemplate: Template | null;
  components: Component[];
  selectedComponentForConfig: string | null;
  onTemplateSelect: (template: Template) => void;
  onComponentToggle: (componentId: string) => void;
  onConfigComponent: (componentId: string) => void;
  onBackToComponents: () => void;
  onGenerateReadme: () => void;
  onStepChange: (step: number) => void;
}

const mockTemplates: Template[] = [
  { id: '1', name: 'Minimalista', preview: 'Clean and simple' },
  { id: '2', name: 'Profissional', preview: 'Corporate style' },
  { id: '3', name: 'Criativo', preview: 'Bold and colorful' },
  { id: '4', name: 'Tech Stack', preview: 'Focus on technologies' },
  { id: '5', name: 'Portfólio', preview: 'Project showcase' },
  { id: '6', name: 'Começar do Zero', preview: 'Blank slate' },
];

export default function Sidebar({
  currentStep,
  selectedTemplate,
  components,
  selectedComponentForConfig,
  onTemplateSelect,
  onComponentToggle,
  onConfigComponent,
  onBackToComponents,
  onGenerateReadme,
  onStepChange,
}: SidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredComponents = components.filter(comp =>
    comp.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const selectedComponent = components.find(c => c.id === selectedComponentForConfig);

  return (
    <aside className="w-[25%] bg-white border-r border-neutral-200 flex flex-col">
      <div className="flex-1 overflow-y-auto p-6">
        {currentStep === 1 && (
          <>
            <h2 className="text-xl mb-6 text-neutral-900">Escolha um Template</h2>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar templates..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {mockTemplates
                .filter(t => t.name.toLowerCase().includes(searchQuery.toLowerCase()))
                .map(template => (
                <button
                  key={template.id}
                  onClick={() => onTemplateSelect(template)}
                  className="aspect-square border-2 border-neutral-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all flex items-center justify-center p-4 text-center group"
                >
                  <div className="w-full">
                    <div className="w-full aspect-video bg-neutral-100 rounded mb-2 flex items-center justify-center group-hover:bg-blue-100 transition-colors">
                      <div className="w-3/4 h-3/4 border-2 border-dashed border-neutral-300 group-hover:border-blue-300"></div>
                    </div>
                    <p className="text-sm font-medium text-neutral-700 group-hover:text-blue-700 transition-colors">{template.name}</p>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}

        {currentStep === 2 && !selectedComponentForConfig && (
          <>
            <h2 className="text-xl mb-6 text-neutral-900">Adicionar Componentes</h2>

            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input
                type="text"
                placeholder="Buscar componentes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            <div className="space-y-2">
              {filteredComponents.map(component => (
                <div
                  key={component.id}
                  className="flex items-center gap-3 p-3 border border-neutral-200 rounded-lg hover:bg-neutral-50"
                >
                  <div className="w-10 h-10 bg-neutral-100 rounded flex items-center justify-center text-xl">
                    {component.icon}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm text-neutral-900">{component.name}</p>
                  </div>
                  <button
                    onClick={() => onConfigComponent(component.id)}
                    className="p-1.5 hover:bg-neutral-200 rounded"
                    aria-label="Configurar"
                  >
                    <Settings className="w-4 h-4 text-neutral-600" />
                  </button>
                  <button
                    onClick={() => onComponentToggle(component.id)}
                    className={`w-5 h-5 border-2 rounded flex items-center justify-center ${
                      component.enabled
                        ? 'bg-green-500 border-green-500 text-white'
                        : 'border-neutral-300'
                    }`}
                  >
                    {component.enabled && '✓'}
                  </button>
                </div>
              ))}
            </div>
          </>
        )}

        {currentStep === 2 && selectedComponentForConfig && selectedComponent && (
          <>
            <button
              onClick={onBackToComponents}
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
            >
              <ArrowLeft className="w-4 h-4" />
              Voltar
            </button>

            <h2 className="text-xl mb-6 text-neutral-900">
              Configurar {selectedComponent.name}
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-4 gap-2">
                {[...Array(20)].map((_, i) => (
                  <button
                    key={i}
                    className="aspect-square border-2 border-neutral-200 rounded hover:border-blue-500 hover:bg-blue-50 flex items-center justify-center"
                  >
                    <div className="w-8 h-8 bg-neutral-200 rounded"></div>
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Nome de usuário GitHub</label>
                <input
                  type="text"
                  placeholder="seu-usuario"
                  className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm text-neutral-700 mb-2">Tema</label>
                <select className="w-full px-4 py-2 border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option>Dark</option>
                  <option>Light</option>
                  <option>Radical</option>
                  <option>Merko</option>
                </select>
              </div>
            </div>
          </>
        )}

        {currentStep === 3 && (
          <>
            <h2 className="text-xl mb-6 text-neutral-900">README Criado!</h2>

            <div className="space-y-4">
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  ✓ Seu README foi gerado com sucesso!
                </p>
              </div>

              <button className="w-full px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                Copiar Código
              </button>

              <button className="w-full px-4 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors">
                Baixar como .md
              </button>

              <button
                onClick={() => onStepChange(1)}
                className="w-full px-4 py-3 border border-neutral-300 text-neutral-700 rounded-lg hover:bg-neutral-50 transition-colors"
              >
                Criar Novo README
              </button>
            </div>
          </>
        )}
      </div>

      <div className="border-t border-neutral-200 p-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <button
            onClick={() => onStepChange(1)}
            disabled={currentStep === 1}
            className="px-6 py-2 text-sm border border-neutral-300 rounded-lg hover:bg-neutral-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Anterior
          </button>

          {currentStep === 2 && (
            <button
              onClick={onGenerateReadme}
              className="px-6 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Próximo
            </button>
          )}
        </div>

        <div className="flex items-center justify-center gap-2">
          <button
            onClick={() => onStepChange(1)}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              currentStep === 1
                ? 'bg-yellow-400 text-neutral-900'
                : currentStep > 1
                ? 'bg-green-500 text-white'
                : 'bg-neutral-200 text-neutral-600'
            }`}
          >
            {currentStep > 1 ? '✓' : '1'}
          </button>

          <button
            onClick={() => currentStep >= 2 && onStepChange(2)}
            disabled={currentStep < 2}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              currentStep === 2
                ? 'bg-yellow-400 text-neutral-900'
                : currentStep > 2
                ? 'bg-green-500 text-white'
                : 'bg-neutral-200 text-neutral-600'
            }`}
          >
            {currentStep > 2 ? '✓' : '2'}
          </button>

          <button
            onClick={() => currentStep >= 3 && onStepChange(3)}
            disabled={currentStep < 3}
            className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              currentStep === 3
                ? 'bg-yellow-400 text-neutral-900'
                : currentStep > 3
                ? 'bg-green-500 text-white'
                : 'bg-neutral-200 text-neutral-600'
            }`}
          >
            {currentStep > 3 ? '✓' : '3'}
          </button>
        </div>
      </div>
    </aside>
  );
}
