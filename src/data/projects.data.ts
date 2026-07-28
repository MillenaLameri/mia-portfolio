export type ProjectIconName =
  | "smartphone"
  | "bot"
  | "monitor"
  | "dashboard"
  | "archive"
  | "folder";

export type Project = {
  id: string;
  title: string;
  category: string;
  filename: string;
  description: string;
  technologies: string[];
  result: string;
  icon: ProjectIconName;
  link?: string;
};

export type ProjectFolder = {
  id: string;
  label: string;
  icon: ProjectIconName;
  active?: boolean;
};

export const totalProjects = 10;

export const projects: Project[] = [
  {
    id: "zipdelivery",
    title: "ZipDelivery",
    category: "MOBILE",
    filename: "ZIPDELIVERY.APP",
    description:
      "Aplicativo completo de delivery com catálogo, carrinho, pagamentos, PIX, notificações e acompanhamento de pedidos em tempo real.",
    technologies: [
      "React Native",
      "TypeScript",
      "Expo",
      "WebSocket",
      "REST API",
    ],
    result: "APLICATIVO MOBILE COMPLETO",
    icon: "smartphone",
    link: "https://github.com/Zipdeliveryapp/App-ZipDelivery",
  },
  {
    id: "chatbot-unimed",
    title: "Chatbot Unimed",
    category: "AUTOMAÇÃO",
    filename: "CHATBOT.BOT",
    description:
      "Evolução de jornadas digitais de atendimento, consultas, exames e serviços integrados aos sistemas internos da operadora.",
    technologies: ["WhatsApp", "APIs", ".NET", "Azure", "Integrações"],
    result: "63% DE REDUÇÃO NO CALL CENTER",
    icon: "bot",
  },
  {
    id: "tv-corporativa",
    title: "TV Corporativa",
    category: "WEB",
    filename: "TVCORP.WEBOS",
    description:
      "Plataforma para distribuição e exibição contínua de conteúdos institucionais em televisores corporativos e dispositivos WebOS.",
    technologies: ["React", "TypeScript", "WebOS", "HTML", "CSS"],
    result: "UTILIZADA NAS UNIDADES DA EMPRESA",
    icon: "monitor",
  },
  {
    id: "gestao-comercial",
    title: "Gestão Comercial",
    category: "DASHBOARD",
    filename: "GESTAO.EXE",
    description:
      "Portal com autenticação, diferentes perfis de acesso, dashboards, filtros, indicadores e gerenciamento de equipes comerciais.",
    technologies: ["React", "TypeScript", "Material UI", "APIs"],
    result: "CONTROLE CENTRALIZADO DA OPERAÇÃO",
    icon: "dashboard",
  },
];

export const projectMenuItems = [
  "Commands",
  "System",
  "Special",
  "DOS",
  "Exit",
];

export const projectFolders: ProjectFolder[] = [
  {
    id: "mobile",
    label: "Mobile",
    icon: "smartphone",
  },
  {
    id: "automation",
    label: "Automation",
    icon: "bot",
  },
  {
    id: "web",
    label: "Web",
    icon: "monitor",
  },
  {
    id: "dashboard",
    label: "Dashboard",
    icon: "dashboard",
  },
  {
    id: "archive",
    label: "Archive",
    icon: "archive",
  },
  {
    id: "all-files",
    label: "All Files",
    icon: "folder",
    active: true,
  },
];
