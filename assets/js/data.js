/*
 * Conteúdo do portfólio. Edite aqui: o HTML é montado a partir deste objeto.
 *
 * Textos traduzidos usam { pt: "...", en: "..." }. Valores simples (nomes,
 * tags técnicas, links) são iguais nos dois idiomas.
 * `ui` guarda os textos fixos da página (ligados por data-i18n no index.html).
 */
window.PORTFOLIO = {
  profile: {
    name: "João Gabriel",
    role: "Software Engineer · Full Stack, Integrações & Automação",
    location: "Joinville, SC · Brasil",
    linkedin: "https://www.linkedin.com/in/joao-gabriel-ma/",
    email: "joaogmartins.contato@gmail.com",
    avatar: "assets/img/avatar.jpg", // vazio mostra as iniciais
  },

  companies: ["RobotEasy", "Milium", "Leilões do Brasil"],

  services: [
    {
      title: "Backend & APIs",
      text: {
        pt: "APIs REST e serviços robustos, com processamento assíncrono, da modelagem do banco ao deploy.",
        en: "Robust REST APIs and services with asynchronous processing, from database modeling to deployment.",
      },
      tags: [".NET / ASP.NET Core", "Spring Boot", "Python", "APIs REST", "Background jobs"],
    },
    {
      title: { pt: "Desktop multiplataforma", en: "Cross-platform desktop" },
      text: {
        pt: "Aplicações desktop que rodam em Windows e Linux com uma base de código única.",
        en: "Desktop applications that run on Windows and Linux from a single codebase.",
      },
      tags: ["Avalonia UI", "Electron", "Vue.js", "Quasar"],
    },
    {
      title: { pt: "Integrações", en: "Integrations" },
      text: {
        pt: "Conexão entre sistemas internos, ERPs, meios de pagamento e órgãos fiscais.",
        en: "Connecting internal systems, ERPs, payment providers and tax authorities.",
      },
      tags: ["SAP RFC", "SEFAZ / NFC-e", "CliSiTef / TEF", "Pinpad Fiserv", "PIX"],
    },
    {
      title: { pt: "Automação & RPA", en: "Automation & RPA" },
      text: {
        pt: "Hiperautomação com robôs RPA e pipelines de dados que eliminam tarefas repetitivas e sujeitas a erro.",
        en: "Hyperautomation with RPA bots and data pipelines that eliminate repetitive, error-prone tasks.",
      },
      tags: ["Python", "Playwright", "FlaUI", "Win32", "Excel Interop"],
    },
  ],

  projects: [
    {
      title: { pt: "PDV Multiplataforma", en: "Cross-platform POS" },
      company: "Milium",
      category: { pt: "Modernização de legado", en: "Legacy modernization" },
      description: {
        pt: "Sistema de ponto de venda que substitui o PDV legado, rodando em Windows e Linux a partir de uma solução desktop unificada.",
        en: "Point-of-sale system replacing the legacy POS, running on Windows and Linux from a unified desktop solution.",
      },
      tags: ["C#", "Avalonia UI", "SQL Server", "PostgreSQL", "Hangfire"],
      icon: "pos",
      hue: 258,
    },
    {
      title: { pt: "Pagamentos e Hardware", en: "Payments & Hardware" },
      company: "Milium",
      category: { pt: "Integração", en: "Integration" },
      description: {
        pt: "Pagamentos com cartão e PIX via SDK de pinpad Fiserv e integração com impressoras térmicas e fiscais.",
        en: "Card and PIX payments through the Fiserv pinpad SDK, plus integration with thermal and fiscal printers.",
      },
      tags: ["C#", "Fiserv SDK", "PIX", "TEF", { pt: "Impressoras fiscais", en: "Fiscal printers" }],
      icon: "card",
      hue: 190,
    },
    {
      title: { pt: "Integração com ERP SAP", en: "SAP ERP Integration" },
      company: "Milium",
      category: { pt: "Integração corporativa", en: "Enterprise integration" },
      description: {
        pt: "Sincronização entre sistemas operacionais distribuídos e o ERP SAP, com processamento assíncrono em segundo plano.",
        en: "Synchronization between distributed operational systems and the SAP ERP, with asynchronous background processing.",
      },
      tags: ["C#", "SAP RFC", "Hangfire", "PostgreSQL"],
      icon: "sync",
      hue: 220,
    },
    {
      title: { pt: "Plataforma de Coleta de Dados", en: "Data Collection Platform" },
      company: "Leilões do Brasil",
      category: { pt: "Automação", en: "Automation" },
      description: {
        pt: "Arquitetura modular de bots com middleware compartilhado, rotação de proxies e pipelines padronizados de limpeza e classificação.",
        en: "Modular bot architecture with shared middleware, proxy rotation and standardized cleaning and classification pipelines.",
      },
      tags: ["Python", "Playwright", "Proxies", "Data pipelines"],
      icon: "data",
      hue: 160,
    },
    {
      title: { pt: "Orquestrador de Robôs", en: "Bot Orchestrator" },
      company: "RobotEasy",
      category: { pt: "Plataforma", en: "Platform" },
      description: {
        pt: "Aplicação web/desktop para orquestrar runtimes e gerenciar a execução de robôs, com APIs REST próprias.",
        en: "Web/desktop application to orchestrate runtimes and manage bot execution, backed by its own REST APIs.",
      },
      tags: ["Vue.js", "Quasar", "Electron", "C#", "Java"],
      icon: "bot",
      hue: 290,
    },
    {
      title: { pt: "Automações RPA Windows & Web", en: "Windows & Web RPA Automations" },
      company: "RobotEasy",
      category: "RPA",
      description: {
        pt: "Robôs sob medida para cada cliente, do levantamento do processo à entrega, eliminando intervenção humana.",
        en: "Custom bots for each client, from process discovery to delivery, removing manual work.",
      },
      tags: ["RPA", "FlaUI", "Win32 API", "Excel Interop"],
      icon: "flow",
      hue: 330,
    },
  ],

  experience: [
    {
      company: "Milium",
      role: "Software Engineer",
      period: { pt: "mai. 2025 até hoje", en: "May 2025 to present" },
      place: { pt: "Joinville, SC · Híbrido", en: "Joinville, SC · Hybrid" },
      text: {
        pt: "Modernização de sistema legado com aplicação multiplataforma; integrações de pagamento e hardware; processamento assíncrono e integração com ERP SAP.",
        en: "Legacy system modernization with a cross-platform application; payment and hardware integrations; asynchronous processing and SAP ERP integration.",
      },
    },
    {
      company: "Leilões do Brasil",
      role: "Software Engineer",
      period: { pt: "fev. 2025 a mai. 2025", en: "Feb 2025 to May 2025" },
      place: { pt: "Joinville, SC · Presencial", en: "Joinville, SC · On-site" },
      text: {
        pt: "Plataforma de automação em Python para coleta e processamento de dados estruturados.",
        en: "Python automation platform for collecting and processing structured data.",
      },
    },
    {
      company: "RobotEasy",
      role: "Fullstack Developer",
      period: { pt: "fev. 2023 a fev. 2025", en: "Feb 2023 to Feb 2025" },
      place: "Joinville, SC",
      text: {
        pt: "APIs REST em C# e Java, interfaces com Vue.js, Quasar e Electron, orquestração de robôs e CI/CD.",
        en: "REST APIs in C# and Java, interfaces with Vue.js, Quasar and Electron, bot orchestration and CI/CD.",
      },
    },
    {
      company: "RobotEasy",
      role: { pt: "Desenvolvedor RPA", en: "RPA Developer" },
      period: { pt: "out. 2021 a fev. 2023", en: "Oct 2021 to Feb 2023" },
      place: "Joinville, SC",
      text: {
        pt: "Automações RPA para aplicações Windows e Web, do levantamento de processos aos testes com o cliente.",
        en: "RPA automations for Windows and web applications, from process discovery to testing with the client.",
      },
    },
  ],

  stack: [
    { group: { pt: "Linguagens", en: "Languages" }, items: ["C#", "Python", "Java", "JavaScript", "SQL"] },
    { group: "Backend", items: [".NET 9", "ASP.NET Core", "Entity Framework Core", "Spring Boot", "APIs REST", "Hangfire"] },
    { group: "Frontend & UI", items: ["Avalonia UI", "Vue.js", "Quasar", "Electron", "HTML/CSS"] },
    { group: { pt: "Bancos de dados", en: "Databases" }, items: ["PostgreSQL", "SQL Server", "MongoDB"] },
    { group: { pt: "Integrações", en: "Integrations" }, items: ["SAP RFC", "SEFAZ / NFC-e", "CliSiTef / SiTef"] },
    { group: { pt: "Metodologias", en: "Methodologies" }, items: [{ pt: "Ágil", en: "Agile" }, "Scrum", "CI/CD"] },
  ],

  stats: [
    { value: "2021", label: { pt: "desenvolvendo software", en: "building software" } },
    { value: "3", label: { pt: "empresas", en: "companies" } },
    { value: "Win + Linux", label: { pt: "desktop multiplataforma", en: "cross-platform desktop" } },
  ],

  education: [
    {
      course: { pt: "Bacharelado em Engenharia de Software", en: "Bachelor's in Software Engineering" },
      school: "Univille",
      period: { pt: "2024 até hoje", en: "2024 to present" },
    },
  ],

  ui: {
    pt: {
      htmlLang: "pt-BR",
      title: "João Gabriel | Software Engineer",
      metaDescription:
        "Portfólio de João Gabriel, Software Engineer full stack em Joinville/SC: integração de sistemas, automação de processos, APIs e aplicações multiplataforma para empresas.",
      ogDescription: "Integração de sistemas, automação de processos e modernização de legados para empresas.",
      skip: "Pular para o conteúdo",
      navLabel: "Principal",
      navProjects: "Projetos",
      navExperience: "Experiência",
      navStack: "Stack",
      navAbout: "Sobre",
      navCta: "Fale comigo",
      menuOpen: "Abrir menu",
      menuClose: "Fechar menu",
      langToggle: "Switch to English",
      heroTitle: 'Software Engineer em <span class="grad">integrações, automação e IA aplicada</span>.',
      heroLead:
        "Sou João Gabriel, de Joinville/SC. Atuo em todo o ciclo, da arquitetura ao deploy, em APIs, integrações corporativas e aplicações multiplataforma, com diferentes linguagens e stacks.",
      heroProjects: "Ver projetos",
      companiesLabel: "Empresas onde atuei",
      servicesEyebrow: "O que faço",
      servicesTitle: "Especialidades",
      projectsTitle: "Projetos",
      projectsSub: "Integrações, automação e modernização de sistemas.<br />Problemas reais em produção.<br />Soluções que ajudei a construir.",
      noscript: "Ative o JavaScript para ver os projetos.",
      experienceEyebrow: "Trajetória",
      experienceTitle: "Experiência",
      stackEyebrow: "Ferramentas",
      stackTitle: "Do banco de dados à interface",
      aboutEyebrow: "Quem sou",
      aboutRole: "Software Engineer · Full Stack, Integrações &amp; Automação",
      aboutP1:
        "Engenheiro de Software full stack, com experiência em C#, Python, Java e JavaScript, especializado em integração de sistemas, automação de processos e modernização de aplicações legadas para empresas. Atuo em todo o ciclo, da arquitetura ao deploy, abrangendo APIs, processamento assíncrono, aplicações multiplataforma e CI/CD.",
      aboutP2:
        "Também tenho experiência sólida em front-end (Avalonia UI no desktop e Vue.js/Quasar com Electron), aplicando componentização, gerenciamento de estado, consumo de APIs REST e design responsivo.",
      contactEyebrow: "Contato",
      contactTitle: "Tem uma vaga ou projeto em mente? Vamos conversar",
      contactSub: "Conte o que você precisa e respondo o quanto antes.",
      contactLinkedin: "Chamar no LinkedIn ↗",
      contactEmail: "Enviar e-mail",
      footerTagline: "Software Engineer · Joinville, SC",
      footerNav: "Navegação",
      footerSocial: "Redes",
      footerEmail: "E-mail",
      backToTop: "Voltar ao topo ↑",
      projectIllustration: "Ilustração do projeto",
      photoOf: "Foto de",
    },
    en: {
      htmlLang: "en",
      title: "João Gabriel | Software Engineer",
      metaDescription:
        "Portfolio of João Gabriel, full stack Software Engineer in Joinville, Brazil: system integration, process automation, APIs and cross-platform applications for businesses.",
      ogDescription: "System integration, process automation and legacy modernization for businesses.",
      skip: "Skip to content",
      navLabel: "Main",
      navProjects: "Projects",
      navExperience: "Experience",
      navStack: "Stack",
      navAbout: "About",
      navCta: "Get in touch",
      menuOpen: "Open menu",
      menuClose: "Close menu",
      langToggle: "Mudar para português",
      heroTitle: 'Software Engineer in <span class="grad">integrations, automation and applied AI</span>.',
      heroLead:
        "I'm João Gabriel, from Joinville, Brazil. I work across the whole lifecycle, from architecture to deployment, on APIs, enterprise integrations and cross-platform applications, across multiple languages and stacks.",
      heroProjects: "View projects",
      companiesLabel: "Companies I've worked at",
      servicesEyebrow: "What I do",
      servicesTitle: "Expertise",
      projectsTitle: "Projects",
      projectsSub: "Integrations, automation and system modernization.<br />Real problems in production.<br />Solutions I helped build.",
      noscript: "Enable JavaScript to see the projects.",
      experienceEyebrow: "Career",
      experienceTitle: "Experience",
      stackEyebrow: "Tools",
      stackTitle: "From the database to the interface",
      aboutEyebrow: "About me",
      aboutRole: "Software Engineer · Full Stack, Integrations &amp; Automation",
      aboutP1:
        "Full stack Software Engineer with experience in C#, Python, Java and JavaScript, specialized in system integration, process automation and legacy application modernization for businesses. I work across the whole lifecycle, from architecture to deployment, covering APIs, asynchronous processing, cross-platform applications and CI/CD.",
      aboutP2:
        "I also have solid front-end experience (Avalonia UI on desktop and Vue.js/Quasar with Electron), applying componentization, state management, REST API consumption and responsive design.",
      contactEyebrow: "Contact",
      contactTitle: "Have a role or project in mind? Let's talk",
      contactSub: "Tell me what you need and I'll get back to you as soon as possible.",
      contactLinkedin: "Message me on LinkedIn ↗",
      contactEmail: "Send an e-mail",
      footerTagline: "Software Engineer · Joinville, Brazil",
      footerNav: "Navigation",
      footerSocial: "Social",
      footerEmail: "E-mail",
      backToTop: "Back to top ↑",
      projectIllustration: "Illustration of the project",
      photoOf: "Photo of",
    },
  },
};
