export type JourneyItemType = "work" | "education";

export type JourneyItem = {
  id: string;
  period: string;
  shortPeriod: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
  type: JourneyItemType;
  location: string;
  current?: boolean;
};

export const journeyItems: JourneyItem[] = [
  {
    id: "unimed-senior-2025",
    period: "2025 — ATUAL",
    shortPeriod: "2025",
    role: "Analista de Desenvolvimento Sênior",
    company: "Unimed Vitória",
    description:
      "Criação e evolução de produtos digitais, aplicativos, portais, automações e integrações. Atuação em soluções como chatbot, TV corporativa e jornadas conectadas aos sistemas internos.",
    technologies: [
      "React",
      "React Native",
      "TypeScript",
      ".NET",
      "Azure",
      "APIs",
    ],
    type: "work",
    location: "Vitória — ES",
    current: true,
  },
  {
    id: "unimed-pleno-2023",
    period: "2023 — 2025",
    shortPeriod: "2023",
    role: "Analista de Sistemas Pleno",
    company: "Unimed Vitória",
    description:
      "Desenvolvimento e manutenção de aplicações web e mobile, levantamento de requisitos, análise de regras de negócio e integração entre sistemas corporativos.",
    technologies: ["React", "JavaScript", "C#", "SQL Server", "WhatsApp"],
    type: "work",
    location: "Vitória — ES",
  },
  {
    id: "optsol-pleno-2022",
    period: "2022 — 2023",
    shortPeriod: "2022",
    role: "Desenvolvedora Front-end Pleno",
    company: "OPTSOL",
    description:
      "Desenvolvimento de interfaces responsivas, componentes reutilizáveis e integrações com APIs para produtos como MedSênior e Acesso Juris.",
    technologies: ["React", "TypeScript", "Material UI", "REST API"],
    type: "work",
    location: "Espírito Santo",
  },
  {
    id: "vilaapps-junior-2021",
    period: "2021 — 2022",
    shortPeriod: "2021",
    role: "Desenvolvedora Front-end Júnior",
    company: "VilaApps",
    description:
      "Início da trajetória profissional com desenvolvimento web e mobile em projetos para empresas como Folha Vitória e Vale.",
    technologies: ["React", "React Native", "AngularJS", "Ionic", "JavaScript"],
    type: "work",
    location: "Espírito Santo",
  },
  {
    id: "formallis-estagio-2020",
    period: "2020 — 2021",
    shortPeriod: "2020",
    role: "Desenvolvedora Full Stack — Estágio",
    company: "Formallis",
    description:
      "Atuação em projetos da Xerox e Equatorial, desenvolvendo soluções com TypeScript, C#, ASP.NET, Ionic e Angular.",
    technologies: ["C#", "ASP.NET", "Angular", "Ionic", "TypeScript"],
    type: "work",
    location: "Espírito Santo",
  },
  {
    id: "uvv-sistemas-informacao-2022",
    period: "2022",
    shortPeriod: "UVV",
    role: "Bacharelado em Sistemas de Informação",
    company: "Universidade Vila Velha",
    description:
      "Formação em Sistemas de Informação, com conhecimentos em desenvolvimento de software, banco de dados, arquitetura e engenharia de sistemas.",
    technologies: ["Engenharia de Software", "Banco de Dados", "Arquitetura"],
    type: "education",
    location: "Vila Velha — ES",
  },
];
