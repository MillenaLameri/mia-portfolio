import {
  Code2,
  Database,
  Server,
  Smartphone,
  type LucideIcon,
} from "lucide-react";

export type StackGroup = {
  title: string;
  icon: LucideIcon;
  items: string[];
};

export const stackGroups: StackGroup[] = [
  {
    title: "Front-end",
    icon: Code2,
    items: ["React", "Angular", "Vue.js"],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    items: ["React Native/Expo", "Ionic", "Kotlin/Swift"],
  },
  {
    title: "Back-end",
    icon: Server,
    items: [".NET", "Node.js", "C#"],
  },
  {
    title: "Dados",
    icon: Database,
    items: ["SQL Server", "PostgreSQL", "MongoDB"],
  },
];

export const welcomeMessages = [
  "Oi! Seja bem-vinda ou bem-vindo ao meu portfólio!",
  "Eu sou a Millena, desenvolvedora Full Stack.",
  "Transformo ideias em produtos digitais.",
  "Desenvolvo aplicações web e mobile.",
  "Explore meus projetos e minha trajetória!",
];
