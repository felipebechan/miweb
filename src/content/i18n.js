import { useEffect, useMemo, useState } from "react";

// ------------------------------------------------------------------
// LÓGICA DE DETECCIÓN DE IDIOMA
// ------------------------------------------------------------------

export const DOMAIN_DEFAULT_LANG = (hostnameRaw) => {
  const host = (hostnameRaw || "").toLowerCase().replace(/\.$/, "");
  // elimina ewl www
  const domain = host.startsWith("www.") ? host.slice(4) : host;

  // mapp
  const domainMap = {
    "felipe.bechan.cl": "es",
    "felipebechan.cl": "es",
    "bechan.de": "de",
    "bechan.cn": "zh", // aun no lo tengo
    "becken.cl": "en",
  };

  return domainMap[domain] || "en"; // Fallback a inglés
};


export const LANG_LABELS_EN = {
  es: "Español",
  en: "English",
  de: "Deutsch",
  zh: "中文 (Mandarin)",
};

export const PROFILE = {
  languages: [
    { name: "Spanish", level: "Native" },
    { name: "English", level: "C1" },
    { name: "German", level: "A2" },
    { name: "Chinese (Mandarin)", level: "HSK 3" },
  ],
};

// ------------------------------------------------------------------
// CONTENIDO TRADUCIDO (PROFESIONAL & DATA-DRIVEN)
// ------------------------------------------------------------------

export const TEXT = {
  // -------------------------
  // ESPAÑOL (Perfil: Ingeniero Full Stack & Data)
  // -------------------------
  es: {
    nav: { about: "Perfil", exp: "Trayectoria", projects: "Proyectos", contact: "Contacto" },
    sections: { languages: "Idiomas" },

    header: {
      name: "Felipe Bechan",
      role: "Ingeniero Full Stack & Data Science",
      location: "Chile · Remoto",
      tagline: "Arquitectura de software, dashboards analíticos y soluciones data-driven. Código limpio para decisiones complejas.",
    },

    about: {
      title: "Perfil Profesional",
      body:
        "Ingeniero de software con formación en Ciencia de Datos. Me especializo en construir el puente entre datos crudos y toma de decisiones: desarrollo plataformas web (React/FastAPI) que integran dashboards, definición de KPIs y reportes automatizados. Priorizo la arquitectura mantenible y la claridad en la visualización de datos.",
    },

    exp: {
      title: "Experiencia Profesional",
      items: [
        {
          title: "Desarrollador Full Stack — AdInfluence",
          meta: "Python · FastAPI · React · Dashboards Analíticos",
          body:
            "Liderazgo en el desarrollo de la plataforma 'OnDemand'. Implementación de arquitectura full stack para gestión de campañas de marketing e integración de pipelines de datos para visualización de KPIs en tiempo real, permitiendo a los clientes prescindir de reportes manuales.",
        },
        {
          title: "Desarrollador Web — Asistencia EnRuta.cl",
          meta: "Optimización Logística · Monitoreo de KPIs · APIs RESTful",
          body:
            "Desarrollo de interfaces para la optimización logística de vehículos de asistencia. Creación de sistemas de monitoreo en tiempo real y APIs para mejorar la eficiencia operativa y la respuesta ante incidentes.",
        },
        {
          title: "Ayudante de Investigación y Cátedra — PUCV",
          meta: "Ciencia de Datos · Análisis Estadístico · Docencia",
          body:
            "Colaboración en investigación académica (Dr. Rodrigo Alfaro) y docencia en Teoría de Sistemas. Enfoque en procesamiento de datos con Python, análisis estadístico y fortalecimiento de fundamentos de ingeniería en estudiantes.",
        },
      ],
    },

    projects: {
      title: "Proyectos Destacados",
      items: [
        {
          title: "AdInfluence — OnDemand",
          linkLabel: "ondemand.adinfluence.cl",
          href: "https://ondemand.adinfluence.cl",
          body:
            "Portal de inteligencia de negocios en producción. Permite seguimiento de campañas, comparativas históricas y generación automática de reportes. Stack: React, FastAPI, PostgreSQL.",
        },
        {
          title: "Sistema de Automatización (Bot Universitario)",
          body:
            "Demo técnica de extracción de datos robusta (Web Scraping). Simula navegación de usuario segura para obtener información académica sin acceso directo a BD, con manejo avanzado de fallos.",
        },
        {
          title: "Motor de Simulación y Visualización (Java / OpenGL)",
          body:
            "Framework modular para simulaciones matemáticas y renderizado (2D/3D). Proyecto de ingeniería enfocado en patrones de diseño, separación de lógica/vista y optimización de rendimiento.",
        },
      ],
    },

    contact: {
      title: "Contacto",
      emailLabel: "Correo",
      websiteLabel: "Web",
      notes: "Disponible para proyectos de desarrollo full stack, analítica y visualización de datos.",
    },
  },

  // -------------------------
  // ENGLISH (International Standard - Action Oriented)
  // -------------------------
  en: {
    nav: { about: "About", exp: "Experience", projects: "Projects", contact: "Contact" },
    sections: { languages: "Languages" },

    header: {
      name: "Felipe Bechan",
      role: "Full Stack Engineer & Data Scientist",
      location: "Chile · Remote",
      tagline: "Data-driven products, KPI architecture, and Analytics Dashboards. Clean UX for clear metrics.",
    },

    about: {
      title: "Professional Profile",
      body:
        "I am a Software Engineer bridging the gap between raw data and actionable insights. I specialize in building performance-oriented web applications (React/FastAPI) featuring custom analytics dashboards and automated reporting systems. My focus is on data integrity, maintainable architecture, and clear visualization.",
    },

    exp: {
      title: "Experience",
      items: [
        {
          title: "Full Stack Developer — AdInfluence",
          meta: "Python · FastAPI · React · Analytics Dashboards",
          body:
            "Engineered the 'OnDemand' marketing analytics platform. Integrated complex data pipelines with a reactive frontend to visualize real-time KPIs, enabling clients to track campaign ROI independently of manual reporting.",
        },
        {
          title: "Web Developer — Asistencia EnRuta.cl",
          meta: "Logistics Optimization · KPI Monitoring · RESTful APIs",
          body:
            "Developed web solutions for logistics optimization and vehicle assistance tracking. Designed intuitive interfaces for real-time operational monitoring and implemented RESTful APIs to streamline dispatch processes.",
        },
        {
          title: "Research & Teaching Assistant — PUCV",
          meta: "Data Science · Statistical Analysis · Academic Research",
          body:
            "Assisted in academic research involving statistical analysis and data processing with Python. Provided technical mentorship to students in Systems Theory and Computer Science fundamentals.",
        },
      ],
    },

    projects: {
      title: "Key Projects",
      items: [
        {
          title: "AdInfluence — OnDemand",
          linkLabel: "ondemand.adinfluence.cl",
          href: "https://ondemand.adinfluence.cl",
          body:
            "Production business intelligence portal. Features campaign tracking, historical performance comparison, and automated reporting. Built with React, FastAPI, and PostgreSQL.",
        },
        {
          title: "Automation System (University Bot)",
          body:
            "Technical demo for robust data extraction (Web Scraping). Automates secure user navigation to retrieve academic data without direct DB access, featuring fault-tolerant error handling.",
        },
        {
          title: "Simulation & Visualization Engine (Java / OpenGL)",
          body:
            "Modular framework for mathematical simulations and rendering (2D/3D). An engineering project focused on design patterns, logic/view separation, and performance optimization.",
        },
      ],
    },

    contact: {
      title: "Contact",
      emailLabel: "Email",
      websiteLabel: "Website",
      notes: "Open to remote opportunities in Full Stack development and Data Analytics.",
    },
  },

  // -------------------------
  // GERMAN (Formal & Technical - DACH Region Standard)
  // -------------------------
  de: {
    nav: { about: "Profil", exp: "Erfahrung", projects: "Projekte", contact: "Kontakt" },
    sections: { languages: "Sprachen" },

    header: {
      name: "Felipe Bechan",
      role: "Full Stack Engineer & Data Scientist",
      location: "Chile · Remote",
      tagline: "Datengetriebene Softwarelösungen, Dashboards und KPI-Architektur. Klarer Code für komplexe Daten.",
    },

    about: {
      title: "Über mich",
      body:
        "Softwareingenieur mit Schwerpunkt auf Data Science. Ich entwickle Webanwendungen (React/FastAPI), die Datenanalyse und operative Entscheidungsfindung verbinden. Mein Fokus liegt auf automatisiertem Reporting, KPI-Definitionen und wartbarer Softwarearchitektur.",
    },

    exp: {
      title: "Berufserfahrung",
      items: [
        {
          title: "Full Stack Developer — AdInfluence",
          meta: "Python · FastAPI · React · Analytics Dashboards",
          body:
            "Entwicklung der Plattform 'OnDemand'. Implementierung von Daten-Pipelines und Dashboards zur Echtzeit-Visualisierung von Marketing-KPIs. Automatisierung manueller Reporting-Prozesse für Endkunden.",
        },
        {
          title: "Web Developer — Asistencia EnRuta.cl",
          meta: "Logistikoptimierung · Echtzeit-Monitoring · REST-APIs",
          body:
            "Entwicklung von Web-Lösungen für die Logistikoptimierung und Pannenhilfe. Design intuitiver Schnittstellen für das operative Monitoring und Implementierung von RESTful APIs.",
        },
        {
          title: "Wissenschaftliche Hilfskraft — PUCV",
          meta: "Data Science · Statistische Analyse · Forschung",
          body:
            "Unterstützung bei akademischen Forschungsprojekten (Datenverarbeitung mit Python). Tutor für Systemtheorie und Grundlagen der Informatik an der Pontificia Universidad Católica de Valparaíso.",
        },
      ],
    },

    projects: {
      title: "Projekte",
      items: [
        {
          title: "AdInfluence — OnDemand",
          linkLabel: "ondemand.adinfluence.cl",
          href: "https://ondemand.adinfluence.cl",
          body:
            "Business-Intelligence-Portal für Kampagnenmanagement. Ermöglicht Historienvergleiche und automatisiertes Reporting. Tech Stack: React, FastAPI, PostgreSQL.",
        },
        {
          title: "Automatisierungs-Bot (University Scraper)",
          body:
            "Technische Demo zur robusten Datenextraktion. Simuliert sichere Benutzernavigation zum Abruf akademischer Daten ohne direkten Datenbankzugriff, inklusive Fehlerbehandlung.",
        },
        {
          title: "Simulations- & Visualisierungs-Engine (Java / OpenGL)",
          body:
            "Modulares Framework für mathematische Simulationen und Rendering (2D/3D). Fokus auf Software-Design-Patterns und Performance-Optimierung.",
        },
      ],
    },

    contact: {
      title: "Kontakt",
      emailLabel: "E-Mail",
      websiteLabel: "Webseite",
      notes: "Verfügbar für Remote-Positionen in Full Stack Entwicklung und Data Analytics.",
    },
  },

  // -------------------------
  // CHINESE (Standard Tech Terminology)
  // -------------------------
  zh: {
    nav: { about: "简介", exp: "工作经历", projects: "项目经验", contact: "联系方式" },
    sections: { languages: "语言能力" },

    header: {
      name: "Felipe Bechan",
      role: "全栈工程师 & 数据科学家",
      location: "智利 · 远程 (Remote)",
      tagline: "专注于数据驱动型产品、KPI 体系架构与可视化仪表盘开发。",
    },

    about: {
      title: "个人简介",
      body:
        "我是一名拥有数据科学背景的软件工程师。致力于连接原始数据与商业决策：开发集成数据分析、KPI 定义及自动化报表的 Web 平台 (React/FastAPI)。特别重视系统的可维护性架构与数据可视化的清晰度。",
    },

    exp: {
      title: "工作经历",
      items: [
        {
          title: "全栈开发工程师 — AdInfluence",
          meta: "Python · FastAPI · React · 数据看板 (Dashboards)",
          body:
            "主导 'OnDemand' 营销分析平台的开发。整合复杂数据流与前端交互，实现 KPI 实时可视化，帮助客户摆脱手工报表，直接追踪投资回报率 (ROI)。",
        },
        {
          title: "Web 开发工程师 — Asistencia EnRuta.cl",
          meta: "物流优化 · KPI 监控 · RESTful APIs",
          body:
            "开发用于物流优化和车辆救援跟踪的 Web 解决方案。设计了直观的实时运营监控界面，并实现了 RESTful API 以优化调度流程。",
        },
        {
          title: "教学与研究助理 — PUCV (瓦尔帕莱索天主教大学)",
          meta: "数据科学 · 统计分析 · 学术研究",
          body:
            "协助进行涉及统计分析和 Python 数据处理的学术研究。担任系统理论及计算机科学基础课程的助教，指导学生进行算法实践。",
        },
      ],
    },

    projects: {
      title: "项目经验",
      items: [
        {
          title: "AdInfluence — OnDemand (商业智能门户)",
          linkLabel: "ondemand.adinfluence.cl",
          href: "https://ondemand.adinfluence.cl",
          body:
            "面向客户的商业智能门户。功能包括营销活动追踪、历史数据对比及自动化报表。技术栈：React, FastAPI, PostgreSQL。",
        },
        {
          title: "自动化系统 (高校数据爬虫)",
          body:
            "高鲁棒性数据抓取的技术演示。模拟用户安全导航以获取学术数据（无直接数据库访问），具备容错与错误处理机制。",
        },
        {
          title: "模拟与可视化引擎 (Java / OpenGL)",
          body:
            "用于数学模拟与渲染 (2D/3D) 的模块化框架。专注于设计模式、逻辑/视图分离及性能优化的工程项目。",
        },
      ],
    },

    contact: {
      title: "联系方式",
      emailLabel: "邮箱",
      websiteLabel: "网站",
      notes: "寻求全栈开发与数据分析方向的远程合作机会。",
    },
  },
};