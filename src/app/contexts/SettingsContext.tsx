import { createContext, useContext, ReactNode, useState, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'auto';

interface SettingsContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  language: string;
  setLanguage: (lang: string) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  fontSize: number;
  setFontSize: (val: number) => void;
  reducedMotion: boolean;
  setReducedMotion: (val: boolean) => void;
  t: (key: string) => string;
  resetSettings: () => void;
}

const translations: Record<string, Record<string, string>> = {
  'pt-BR': {
    'header.title': 'Profile README Generator',
    'header.examples': 'Exemplos',
    'header.docs': 'Docs',
    'header.community': 'Comunidade',
    'footer.about': 'Sobre',
    'footer.privacy': 'Privacidade',
    'footer.terms': 'Termos',
    'footer.copyright': '© 2026 README Generator. Desenvolvido com ❤️ para a comunidade.',
    'sidebar.chooseTemplate': 'Escolha um Template',
    'sidebar.searchTemplates': 'Buscar templates...',
    'sidebar.addComponents': 'Adicionar Componentes',
    'sidebar.searchComponents': 'Buscar componentes...',
    'sidebar.configure': 'Configurar',
    'sidebar.back': 'Voltar',
    'sidebar.readmeCreated': 'README Criado!',
    'sidebar.success': '✓ Seu README foi gerado com sucesso!',
    'sidebar.copyCode': 'Copiar Código',
    'sidebar.download': 'Baixar como .md',
    'sidebar.createNew': 'Criar Novo README',
    'sidebar.previous': 'Anterior',
    'sidebar.next': 'Próximo',
    'template.minimal': 'Minimalista',
    'template.professional': 'Profissional',
    'template.creative': 'Criativo',
    'template.techStack': 'Tech Stack',
    'template.portfolio': 'Portfólio',
    'template.scratch': 'Começar do Zero',
    'component.header': 'Saudação do Topo',
    'component.githubStats': 'GitHub Stats',
    'component.topLanguages': 'Top Languages',
    'component.techStack': 'Tech Stack',
    'component.githubTrophies': 'Trophies',
    'component.snake': 'Snake Animation',
    'component.visitor': 'Visitor Badge',
    'component.social': 'Social Links',
    'component.activityGraph': 'Recent Activity',
    'preview.settings': 'Configurações',
    'preview.theme': 'Tema',
    'preview.language': 'Idioma',
    'preview.accessibility': 'Acessibilidade',
    'preview.greeting': 'Olá, eu sou Desenvolvedor 👋',
    'preview.subtitle': 'Criando projetos incríveis com código',
    'preview.aboutMe': '📊 Sobre Mim',
    'preview.aboutText': 'Desenvolvedor apaixonado por tecnologia e inovação. Sempre buscando aprender novas ferramentas e criar soluções que fazem diferença.',
    'preview.addComponents': 'Adicione componentes na barra lateral para visualizar seu README',
    'preview.generatedCode': 'Código Markdown Gerado',
    'preview.copy': 'Copiar',
    'menu.theme.title': 'Tema da Interface',
    'menu.theme.light': 'Claro',
    'menu.theme.dark': 'Escuro',
    'menu.theme.auto': 'Automático',
    'menu.language.title': 'Idioma',
    'menu.accessibility.title': 'Acessibilidade',
    'menu.accessibility.subtitle': 'Cores e Movimento',
    'menu.accessibility.highContrast': 'Alto Contraste',
    'menu.accessibility.fontSize': 'Tamanho da Fonte',
    'menu.accessibility.fontSmall': 'Pequeno',
    'menu.accessibility.fontLarge': 'Grande',
    'menu.accessibility.reducedMotion': 'Reduzir Animações',
    'menu.accessibility.reset': 'Restaurar Padrão',
    'menu.settings.title': 'Configurações',
    'menu.settings.interface': 'Interface',
    'menu.settings.management': 'Gerenciamento',
    'menu.settings.githubUser': 'Usuário do GitHub',
    'menu.settings.githubPlaceholder': 'ex: andrevictor',
    'menu.settings.save': 'Salvar Progresso',
    'menu.settings.export': 'Exportar Projeto',
    'menu.settings.import': 'Importar Projeto',
    'menu.settings.reset': 'Resetar Tudo',
    'menu.settings.resetTitle': 'Tem certeza que deseja resetar tudo?',
    'menu.settings.resetDesc': 'Esta ação não pode ser desfeita. Todos os seus dados e progresso serão removidos definitivamente da sua máquina.',
    'menu.settings.cancel': 'Cancelar',
    'menu.settings.confirmReset': 'Sim, resetar tudo',
    'preview.secure': 'README.md — Prévia Segura',
    'preview.visual': 'Prévia Visual',
  },
  'en-US': {
    'header.title': 'Profile README Generator',
    'header.examples': 'Examples',
    'header.docs': 'Docs',
    'header.community': 'Community',
    'footer.about': 'About',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.copyright': '© 2026 README Generator. Built with ❤️ for the community.',
    'sidebar.chooseTemplate': 'Choose a Template',
    'sidebar.searchTemplates': 'Search templates...',
    'sidebar.addComponents': 'Add Components',
    'sidebar.searchComponents': 'Search components...',
    'sidebar.configure': 'Configure',
    'sidebar.back': 'Back',
    'sidebar.readmeCreated': 'README Created!',
    'sidebar.success': '✓ Your README was generated successfully!',
    'sidebar.copyCode': 'Copy Code',
    'sidebar.download': 'Download as .md',
    'sidebar.createNew': 'Create New README',
    'sidebar.previous': 'Previous',
    'sidebar.next': 'Next',
    'template.minimal': 'Minimalist',
    'template.professional': 'Professional',
    'template.creative': 'Creative',
    'template.techStack': 'Tech Stack',
    'template.portfolio': 'Portfolio',
    'template.scratch': 'Start from Scratch',
    'component.header': 'Header Greeting',
    'component.githubStats': 'GitHub Stats',
    'component.topLanguages': 'Top Languages',
    'component.techStack': 'Tech Stack',
    'component.githubTrophies': 'Trophies',
    'component.snake': 'Snake Animation',
    'component.visitor': 'Visitor Badge',
    'component.social': 'Social Links',
    'component.activityGraph': 'Recent Activity',
    'preview.settings': 'Settings',
    'preview.theme': 'Theme',
    'preview.language': 'Language',
    'preview.accessibility': 'Accessibility',
    'preview.greeting': 'Hi there, I\'m a Developer 👋',
    'preview.subtitle': 'Creating amazing projects with code',
    'preview.aboutMe': '📊 About Me',
    'preview.aboutText': 'Developer passionate about technology and innovation. Always seeking to learn new tools and create solutions that make a difference.',
    'preview.addComponents': 'Add components from the sidebar to preview your README',
    'preview.generatedCode': 'Generated Markdown Code',
    'preview.copy': 'Copy',
    'menu.theme.title': 'Interface Theme',
    'menu.theme.light': 'Light',
    'menu.theme.dark': 'Dark',
    'menu.theme.auto': 'Auto',
    'menu.language.title': 'Language',
    'menu.accessibility.title': 'Accessibility',
    'menu.accessibility.subtitle': 'Colors and Motion',
    'menu.accessibility.highContrast': 'High Contrast',
    'menu.accessibility.fontSize': 'Font Size',
    'menu.accessibility.fontSmall': 'Small',
    'menu.accessibility.fontLarge': 'Large',
    'menu.accessibility.reducedMotion': 'Reduce Motion',
    'menu.accessibility.reset': 'Restore Default',
    'menu.settings.title': 'Settings',
    'menu.settings.interface': 'Interface',
    'menu.settings.management': 'Management',
    'menu.settings.githubUser': 'GitHub Username',
    'menu.settings.githubPlaceholder': 'e.g.: andrevictor',
    'menu.settings.save': 'Save Progress',
    'menu.settings.export': 'Export Project',
    'menu.settings.import': 'Import Project',
    'menu.settings.reset': 'Reset All',
    'menu.settings.resetTitle': 'Are you sure you want to reset everything?',
    'menu.settings.resetDesc': 'This action cannot be undone. All your data and progress will be permanently removed from your device.',
    'menu.settings.cancel': 'Cancel',
    'menu.settings.confirmReset': 'Yes, reset everything',
    'preview.secure': 'README.md — Secure Preview',
    'preview.visual': 'Visual Preview',
  },
  'es-ES': {
    'header.title': 'Generador de README de Perfil',
    'header.examples': 'Ejemplos',
    'header.docs': 'Documentação',
    'header.community': 'Comunidad',
    'footer.about': 'Acerca de',
    'footer.privacy': 'Privacidad',
    'footer.terms': 'Términos',
    'footer.copyright': '© 2026 README Generator. Hecho con ❤️ para la comunidad.',
    'sidebar.chooseTemplate': 'Elige una Plantilla',
    'sidebar.searchTemplates': 'Buscar plantillas...',
    'sidebar.addComponents': 'Agregar Componentes',
    'sidebar.searchComponents': 'Buscar componentes...',
    'sidebar.configure': 'Configurar',
    'sidebar.back': 'Volver',
    'sidebar.readmeCreated': '¡README Creado!',
    'sidebar.success': '✓ ¡Tu README se generó con éxito!',
    'sidebar.copyCode': 'Copiar Código',
    'sidebar.download': 'Descargar como .md',
    'sidebar.createNew': 'Crear Nuevo README',
    'sidebar.previous': 'Anterior',
    'sidebar.next': 'Siguiente',
    'template.minimal': 'Minimalista',
    'template.professional': 'Profesional',
    'template.creative': 'Creativo',
    'template.techStack': 'Stack Tecnológico',
    'template.portfolio': 'Portafolio',
    'template.scratch': 'Empezar de Cero',
    'component.header': 'Saludos del encabezado',
    'component.githubStats': 'Estadísticas de GitHub',
    'component.topLanguages': 'Lenguajes Principales',
    'component.techStack': 'Stack Tecnológico',
    'component.githubTrophies': 'Trofeos',
    'component.snake': 'Animación de Serpiente',
    'component.visitor': 'Insignia de Visitantes',
    'component.social': 'Enlaces Sociales',
    'component.activityGraph': 'Actividad Reciente',
    'preview.settings': 'Configuración',
    'preview.theme': 'Tema',
    'preview.language': 'Idioma',
    'preview.accessibility': 'Accesibilidad',
    'preview.greeting': 'Hola, soy Desarrollador 👋',
    'preview.subtitle': 'Creando proyectos increíbles con código',
    'preview.aboutMe': '📊 Sobre Mí',
    'preview.aboutText': 'Desarrollador apasionado por la tecnología y la innovación. Siempre buscando aprender nuevas herramientas y crear soluciones que marquen la diferencia.',
    'preview.addComponents': 'Agrega componentes desde la barra lateral para previsualizar tu README',
    'preview.generatedCode': 'Código Markdown Gerado',
    'preview.copy': 'Copiar',
    'menu.theme.title': 'Tema de la Interfaz',
    'menu.theme.light': 'Claro',
    'menu.theme.dark': 'Oscuro',
    'menu.theme.auto': 'Automático',
    'menu.language.title': 'Idioma',
    'menu.accessibility.title': 'Accesibilidad',
    'menu.accessibility.subtitle': 'Colores y Movimiento',
    'menu.accessibility.highContrast': 'Alto Contraste',
    'menu.accessibility.fontSize': 'Tamaño de Fuente',
    'menu.accessibility.fontSmall': 'Pequeño',
    'menu.accessibility.fontLarge': 'Grande',
    'menu.accessibility.reducedMotion': 'Reducir Animações',
    'menu.accessibility.reset': 'Restaurar Predeterminado',
    'menu.settings.title': 'Configuración',
    'menu.settings.interface': 'Interfaz',
    'menu.settings.management': 'Gestión',
    'menu.settings.githubUser': 'Usuario de GitHub',
    'menu.settings.githubPlaceholder': 'ej: andrevictor',
    'menu.settings.save': 'Guardar Progreso',
    'menu.settings.export': 'Exportar Proyecto',
    'menu.settings.import': 'Importar Proyecto',
    'menu.settings.reset': 'Restablecer Todo',
    'menu.settings.resetTitle': '¿Estás seguro de que deseas restablecer todo?',
    'menu.settings.resetDesc': 'Esta acción no se puede deshacer. Todos tus datos y progreso serán eliminados permanentemente de tu dispositivo.',
    'menu.settings.cancel': 'Cancelar',
    'menu.settings.confirmReset': 'Sí, restablecer todo',
    'preview.secure': 'README.md — Vista segura',
    'preview.visual': 'Vista previa visual',
  },
  'fr-FR': {
    'header.title': 'Générateur de README de Profil',
    'header.examples': 'Exemples',
    'header.docs': 'Documentation',
    'header.community': 'Communauté',
    'footer.about': 'À propos',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'Conditions',
    'footer.copyright': '© 2026 README Generator. Créé avec ❤️ pour la communauté.',
    'sidebar.chooseTemplate': 'Choisir un Modèle',
    'sidebar.searchTemplates': 'Rechercher des modèles...',
    'sidebar.addComponents': 'Ajouter des Composants',
    'sidebar.searchComponents': 'Rechercher des composants...',
    'sidebar.configure': 'Configurer',
    'sidebar.back': 'Retour',
    'sidebar.readmeCreated': 'README Créé!',
    'sidebar.success': '✓ Votre README a été généré avec succès!',
    'sidebar.copyCode': 'Copier le Code',
    'sidebar.download': 'Télécharger en .md',
    'sidebar.createNew': 'Créer un Nouveau README',
    'sidebar.previous': 'Précédent',
    'sidebar.next': 'Suivant',
    'template.minimal': 'Minimaliste',
    'template.professional': 'Professionnel',
    'template.creative': 'Créatif',
    'template.techStack': 'Stack Technologique',
    'template.portfolio': 'Portfolio',
    'template.scratch': 'Partir de Zéro',
    'component.header': 'Salutation initiale',
    'component.githubStats': 'Statistiques GitHub',
    'component.topLanguages': 'Langages Principaux',
    'component.techStack': 'Stack Technologique',
    'component.githubTrophies': 'Trophées',
    'component.snake': 'Animation Serpent',
    'component.visitor': 'Badge de Visiteurs',
    'component.social': 'Liens Sociaux',
    'component.activityGraph': 'Activité Récente',
    'preview.settings': 'Paramètres',
    'preview.theme': 'Thème',
    'preview.language': 'Langue',
    'preview.accessibility': 'Accessibilité',
    'preview.greeting': 'Salut, je suis Développeur 👋',
    'preview.subtitle': 'Créer des projets incroyables avec du code',
    'preview.aboutMe': '📊 À Propos de Moi',
    'preview.aboutText': 'Développeur passionné par la technologie et l\'innovation. Toujours à la recherche de nouveaux outils et de solutions qui font la différence.',
    'preview.addComponents': 'Ajoutez des composants depuis la barre latérale pour prévisualiser votre README',
    'preview.generatedCode': 'Code Markdown Généré',
    'preview.copy': 'Copier',
    'menu.theme.title': 'Thème de l\'Interface',
    'menu.theme.light': 'Clair',
    'menu.theme.dark': 'Sombre',
    'menu.theme.auto': 'Automatique',
    'menu.language.title': 'Langue',
    'menu.accessibility.title': 'Accessibilité',
    'menu.accessibility.subtitle': 'Couleurs et Mouvement',
    'menu.accessibility.highContrast': 'Contraste Élevé',
    'menu.accessibility.fontSize': 'Taille de Police',
    'menu.accessibility.fontSmall': 'Petit',
    'menu.accessibility.fontLarge': 'Grand',
    'menu.accessibility.reducedMotion': 'Réduire les Animations',
    'menu.accessibility.reset': 'Restaurer par Défaut',
    'menu.settings.title': 'Paramètres',
    'menu.settings.interface': 'Interface',
    'menu.settings.management': 'Gestion',
    'menu.settings.githubUser': 'Nom d\'utilisateur GitHub',
    'menu.settings.githubPlaceholder': 'ex: andrevictor',
    'menu.settings.save': 'Sauvegarder la Progression',
    'menu.settings.export': 'Exporter le Projet',
    'menu.settings.import': 'Importer le Projet',
    'menu.settings.reset': 'Tout Réinitialiser',
    'menu.settings.resetTitle': 'Êtes-vous sûr de vouloir tout réinitialiser?',
    'menu.settings.resetDesc': 'Cette action ne peut pas être annulée. Toutes vos données et votre progression seront définitivement supprimées de votre appareil.',
    'menu.settings.cancel': 'Annuler',
    'menu.settings.confirmReset': 'Oui, tout réinitialiser',
    'preview.secure': 'README.md — Aperçu sécurisé',
    'preview.visual': 'Aperçu visuel',
  },
};

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export function SettingsProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'light');
  const [language, setLanguage] = useState<string>(() => localStorage.getItem('language') || 'pt-BR');
  const [highContrast, setHighContrast] = useState<boolean>(() => localStorage.getItem('highContrast') === 'true');
  const [fontSize, setFontSize] = useState<number>(() => Number(localStorage.getItem('fontSize')) || 16);
  const [reducedMotion, setReducedMotion] = useState<boolean>(() => localStorage.getItem('reducedMotion') === 'true');

  useEffect(() => {
    localStorage.setItem('theme', theme);
    const root = document.documentElement;
    let actualTheme = theme;
    if (theme === 'auto') {
      actualTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }
    if (actualTheme === 'dark') root.classList.add('dark');
    else root.classList.remove('dark');
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    localStorage.setItem('highContrast', String(highContrast));
    if (highContrast) document.documentElement.classList.add('high-contrast');
    else document.documentElement.classList.remove('high-contrast');
  }, [highContrast]);

  useEffect(() => {
    localStorage.setItem('fontSize', String(fontSize));
    document.documentElement.style.fontSize = `${fontSize}px`;
  }, [fontSize]);

  useEffect(() => {
    localStorage.setItem('reducedMotion', String(reducedMotion));
    if (reducedMotion) document.documentElement.classList.add('reduce-motion');
    else document.documentElement.classList.remove('reduce-motion');
  }, [reducedMotion]);

  const t = (key: string): string => {
    return translations[language]?.[key] || translations['pt-BR']?.[key] || key;
  };

  const resetSettings = () => {
    setTheme('light');
    setLanguage('pt-BR');
    setHighContrast(false);
    setFontSize(16);
    setReducedMotion(false);
  };

  return (
    <SettingsContext.Provider value={{
      theme, setTheme,
      language, setLanguage,
      highContrast, setHighContrast,
      fontSize, setFontSize,
      reducedMotion, setReducedMotion,
      t,
      resetSettings
    }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) throw new Error('useSettings must be used within SettingsProvider');
  return context;
}
