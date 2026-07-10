/**
 * Mock Database — linkedinTandemMatch
 * Base de datos simulada con perfiles Senior organizados por disciplina.
 * El sistema de match es estricto: un Junior solo hace match con Seniors de su misma área.
 */

export const seniorDB = {
  "Desarrollo Frontend": [
    {
      id: 1,
      name: "Alejandra Ríos",
      role: "Senior Frontend Engineer",
      company: "Google",
      rating: 4.9,
      reviews: 127,
      experience: "8 años de experiencia",
      initials: "AR",
      color: "#4285f4",
      skills: ["React", "TypeScript", "Next.js", "CSS Architecture", "Performance"],
      bio: "Especialista en arquitectura frontend escalable y design systems."
    },
    {
      id: 2,
      name: "Carlos Mendoza",
      role: "Lead Frontend Developer",
      company: "Mercado Libre",
      rating: 4.8,
      reviews: 98,
      experience: "10 años de experiencia",
      initials: "CM",
      color: "#34a853",
      skills: ["Vue.js", "JavaScript", "Webpack", "Testing", "Accessibility"],
      bio: "Apasionado por la web accesible y el rendimiento óptimo."
    }
  ],
  "Economía y Finanzas": [
    {
      id: 3,
      name: "Valeria Torres",
      role: "Senior Financial Analyst",
      company: "J.P. Morgan",
      rating: 5.0,
      reviews: 84,
      experience: "12 años de experiencia",
      initials: "VT",
      color: "#ea4335",
      skills: ["Análisis Financiero", "Valoración", "M&A", "Excel Avanzado", "Python"],
      bio: "Experta en modelado financiero y valoración de empresas."
    },
    {
      id: 4,
      name: "Roberto García",
      role: "Director de Estrategia Financiera",
      company: "BBVA",
      rating: 4.9,
      reviews: 63,
      experience: "15 años de experiencia",
      initials: "RG",
      color: "#fbbc05",
      skills: ["Banca de Inversión", "Risk Management", "Fintech", "Regulación", "Blockchain"],
      bio: "Especialista en estrategia financiera y gestión de riesgos."
    }
  ],
  "Diseño UX/UI": [
    {
      id: 5,
      name: "Mariana López",
      role: "Principal UX Designer",
      company: "Spotify",
      rating: 4.9,
      reviews: 112,
      experience: "9 años de experiencia",
      initials: "ML",
      color: "#1db954",
      skills: ["User Research", "Figma", "Design Systems", "Prototyping", "A/B Testing"],
      bio: "Diseño centrado en datos y experiencias que enamoran."
    },
    {
      id: 6,
      name: "Diego Fernández",
      role: "Head of Design",
      company: "Rappi",
      rating: 4.7,
      reviews: 76,
      experience: "11 años de experiencia",
      initials: "DF",
      color: "#ff6b35",
      skills: ["UI Design", "Motion Design", "Branding", "Design Thinking", "Accessibility"],
      bio: "Construyendo productos digitales con impacto en Latam."
    }
  ],
  "Arquitectura de Software": [
    {
      id: 7,
      name: "Fernando Castillo",
      role: "Staff Software Architect",
      company: "Amazon Web Services",
      rating: 5.0,
      reviews: 145,
      experience: "14 años de experiencia",
      initials: "FC",
      color: "#ff9900",
      skills: ["Microservicios", "AWS", "System Design", "DDD", "Event-Driven"],
      bio: "Arquitecto de soluciones cloud-native a gran escala."
    },
    {
      id: 8,
      name: "Patricia Navarro",
      role: "Principal Engineer",
      company: "Microsoft",
      rating: 4.8,
      reviews: 91,
      experience: "13 años de experiencia",
      initials: "PN",
      color: "#0078d4",
      skills: ["Cloud Architecture", "Azure", "DevOps", "Kubernetes", "CI/CD"],
      bio: "Especialista en infraestructura y plataformas distribuidas."
    }
  ]
};

export const areaIcons = {
  "Desarrollo Frontend": "💻",
  "Economía y Finanzas": "📊",
  "Diseño UX/UI": "🎨",
  "Arquitectura de Software": "🏗️"
};

export const seniorResponses = [
  "¡Hola! Claro que sí, encantado/a de ayudarte. Cuéntame exactamente en qué estás bloqueado/a y vemos cómo destrabar tu día. 💪",
  "¡Hola! Vi tu solicitud y justo tengo unos minutos libres. Dime, ¿qué problema específico tienes? Vamos a resolverlo juntos.",
  "¡Bienvenido/a! Me encanta que uses TandemMatch. Cuéntame los detalles de tu bloqueo y buscamos una solución rápida. 🚀"
];

export const chatReplies = [
  "Entiendo tu situación. Déjame compartirte un enfoque que me ha funcionado en casos similares...",
  "Buena pregunta. Lo que suelo recomendar en estos casos es empezar por aislar el problema. ¿Ya intentaste...?",
  "He visto esto muchas veces. La solución suele estar en revisar la base del problema. Te sugiero que...",
  "¡Interesante! Creo que puedo ayudarte. En mi experiencia, el mejor camino suele ser...",
  "Perfecto, ya tengo claro el contexto. Vamos paso a paso para resolverlo. Primero..."
];
