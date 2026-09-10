export const translations: any = {
  es: {
    nav: {
      inicio: "Inicio",
      sobreMi: "Sobre Mí",
      tecnologias: "Habilidades",
      proyectos: "Proyectos",
      testimonios: "Testimonios",
      contacto: "Contacto"
    },
    hero: {
      greeting: "Hola, soy",
      title: "Adalberto León",
      subtitle: "Full Stack Developer",
      tagline: "Ingeniero de Sistemas en formación • Apodado 'Joshua'",
      description: "Diseño y desarrollo soluciones de software a medida: desde aplicaciones web completas y páginas de servicios profesionales, hasta APIs de alto rendimiento y automatizaciones que optimizan tus operaciones diarias.",
      ctaPrimary: "Ver Proyectos",
      ctaSecondary: "Hablemos",
      card: {
        title: "PERFIL PROFESIONAL",
        experience: "3+ Años de Experiencia",
        location: "Barranquilla, CO (Híbrido/Presencial)",
        locationRemote: "Resto del mundo (Remoto)",
        focus: "Lógica estructurada & Código limpio",
        valueLabel: "VALOR COMPROBADO",
        valueText: "Traduzco código robusto a beneficios para tu negocio (automatizaciones, eficiencia de procesos y diseño lógico)."
      }
    },
    about: {
      label: "Trayectoria",
      title: "Sobre Mí",
      p1: "Soy desarrollador Full Stack con 3 años de trayectoria práctica. Mi enfoque está centrado en crear soluciones de software eficientes que simplifiquen operaciones y reduzcan costos de trabajo manual.",
      p2: "He desarrollado proyectos de gran impacto bajo contratos directos: desde la digitalización completa del flujo de trámites y radicación de documentos para la Alcaldía de mi ciudad, hasta la creación de módulos clave de facturación y reportes complejos para un ERP en Uruguay, respaldado por una carta de recomendación formal que avala mi desempeño.",
      p3: "Actualmente curso el 5° semestre de Ingeniería de Sistemas, aportando bases teóricas de modelado, algoritmia y sistemas distribuidos a mi trabajo diario. Mantengo un aprendizaje constante de inglés técnico (nivel A2). Estoy disponible para trabajar de forma presencial o híbrida en Barranquilla, y de manera remota para cualquier lugar del mundo.",
      cards: {
        exp: {
          title: "Experiencia Práctica",
          desc: "3+ años de desarrollo autónomo creando soluciones backend robustas, bases de datos optimizadas e interfaces fluidas para clientes locales y extranjeros."
        },
        studies: {
          title: "Ingeniería de Sistemas",
          desc: "5° semestre en curso. Combino la agilidad práctica de la industria con el rigor académico en estructuras de datos, diseño de software y lógica de sistemas."
        },
        location: {
          title: "Disponibilidad",
          desc: "Trabajo presencial o híbrido en Barranquilla (Colombia). Disponibilidad remota completa para proyectos y equipos a nivel global."
        }
      },
      recommendation: {
        title: "Carta de Recomendación",
        company: "DigiSoft Uruguay",
        role: "Full Stack ERP Developer",
        body: "Por medio de la presente, certificamos el desempeño excepcional de Adalberto León (Joshua) durante su colaboración en nuestra plataforma ERP corporativa. Demostró un dominio sobresaliente en Node.js, optimización de bases de datos y automatización de reportes contables complejos, logrando acelerar significativamente los procesos del sistema. Recomendamos plenamente su ética de trabajo, autonomía y gran capacidad analítica.",
        signature: "Dirección de Tecnología (CTO)",
        download: "Ver Aval PDF"
      },
      clientsLabel: "PROYECTOS Y COLABORACIONES CON"
    },
    skills: {
      label: "Tecnologías",
      title: "Habilidades Técnicas",
      description: "Herramientas que domino agrupadas por especialidad técnica.",
      categories: {
        all: "Todos",
        backend: "Backend (Lógica interna)",
        frontend: "Frontend (Lo que ves)",
        databases: "Bases de Datos",
        automation: "Automatización",
        tools: "Herramientas & Idioma"
      },
      levels: {
        expert: "Experto / Práctica Diaria",
        advanced: "Avanzado / Dominio Sólido",
        intermediate: "Intermedio / Autónomo",
        learning: "En Progreso / Aprendizaje Activo"
      }
    },
    projects: {
      label: "Portafolio",
      title: "Proyectos Realizados",
      description: "Proyectos de software desarrollados de forma profesional e independiente.",
      categories: {
        all: "Todos",
        fullstack: "Full Stack",
        backend: "Backend",
        frontend: "Frontend",
        automation: "Automatización",
        systems: "Sistemas / Alcaldía"
      },
      card: {
        role: "Mi Rol",
        duration: "Duración",
        github: "Código",
        demo: "Ver Demo",
        saas: "Visitar SaaS"
      },
      list: {
        "barbero": {
          title: "BARBERO — SaaS Multi-tenant de Gestión y Reservas",
          description: "Plataforma B2B SaaS integral desarrollada para optimizar la operativa de barberías y erradicar las inasistencias de clientes. Cuenta con subdominios dinámicos por sede ({slug}.barbero.co), reservas en línea 24/7 con verificación de prepago obligatorio, cola de espera en tiempo real modo TV para salas de espera, cobro dividido (split-payment), arqueo de caja a ciegas y liquidación automatizada de comisiones por barbero con estricto control de privacidad por roles."
        },
        "securenova": {
          title: "SecureNova - Gestión Operativa y Seguridad",
          description: "Plataforma corporativa y CMS/CRM a medida diseñado para la logística preventiva, control de accesos y administración de servicios de seguridad privada en el sector corporativo de Colombia."
        },
        "sistema-emisora-radio": {
          title: "Plataforma para Emisora de Radio",
          description: "Desarrollo completo (Full Stack) e implementación del sistema público de noticias, transmisión radial interactiva y panel administrativo de la emisora La Voz Del Rey Eterno."
        },
        "plataforma-educativa-manantial": {
          title: "Plataforma Educativa Manantial",
          description: "Diseño de la landing page promocional y arquitectura de integración para un sistema de gestión escolar y aula virtual extendida basada en Moodle (referenciado en el modelo de aula educativa del Atlántico)."
        },
        "portafolio-personal-3d": {
          title: "Portafolio Profesional",
          description: "Vitrina digital construida con un diseño minimalista plano, soporte multilingüe ES/EN y optimizaciones de rendimiento estático."
        }
      }
    },
    testimonials: {
      label: "Impacto Comprobado",
      title: "Casos de Éxito & Testimonios",
      description: "Resultados cuantificables y testimonios de clientes y aliados estratégicos.",
      metricBadge: "Impacto Clave",
      list: [
        {
          id: "barbero-case",
          metric: "-85% Ausentismo en Reservas",
          quote: "La plataforma Barbero transformó por completo nuestra dinámica diaria. El prepago obligatorio erradicó los clientes que reservaban y no asistían, y la pantalla de cola en tiempo real elevó la experiencia en sala de espera al siguiente nivel.",
          clientName: "Carlos Mendoza",
          role: "Director Operativo & Fundador",
          company: "BarberClub Studio",
          project: "BARBERO SaaS",
          stars: 5
        },
        {
          id: "securenova-case",
          metric: "+45% Agilidad Operativa",
          quote: "Adalberto desarrolló desde cero un sistema que hoy gestiona el control de accesos, turnos y logística de nuestros puestos de seguridad en Colombia. Su autonomía y dominio de arquitecturas seguras superaron ampliamente nuestras expectativas.",
          clientName: "Ing. Roberto Salcedo",
          role: "Gerente de Operaciones",
          company: "SecureNova Colombia",
          project: "SecureNova Platform",
          stars: 5
        },
        {
          id: "digisoft-case",
          metric: "1,200+ Facturas Automatizadas / Mes",
          quote: "Excelente capacidad analítica y rigor técnico. Desarrolló módulos contables de alta complejidad y optimizó nuestras consultas a bases de datos con gran velocidad. Es un profesional en el que delegas con absoluta confianza.",
          clientName: "Lic. Marcelo Bianchi",
          role: "Tech Lead & Socio de Producto",
          company: "DigiSoft Uruguay",
          project: "ERP Corporativo",
          stars: 5
        }
      ]
    },
    contact: {
      label: "Contacto",
      title: "Hablemos de tu idea",
      description: "¿Necesitas una aplicación web, un sitio de servicios, automatizar tu negocio o integrar un desarrollador a tu equipo? Escríbeme.",
      infoTitle: "Información de Contacto",
      infoText: "Respondo usualmente en menos de 24 horas. Podemos agendar una llamada por Meet o Teams para discutir los detalles.",
      form: {
        name: "Nombre completo",
        namePlaceholder: "Escribe tu nombre",
        email: "Correo electrónico",
        emailPlaceholder: "tu@correo.com",
        subject: "Asunto (Opcional)",
        subjectPlaceholder: "¿En qué te puedo ayudar?",
        message: "Tu mensaje",
        messagePlaceholder: "Cuéntame los detalles de tu proyecto...",
        submit: "Enviar Mensaje",
        sending: "Enviando...",
        success: "¡Mensaje enviado con éxito! Te responderé muy pronto.",
        verification: "Verificación de seguridad",
        verificationPlaceholder: "Resultado",
        verificationQuestion: "¿Cuánto es {num1} + {num2}?"
      }
    }
  },
  en: {
    nav: {
      inicio: "Home",
      sobreMi: "About",
      tecnologias: "Skills",
      proyectos: "Projects",
      testimonios: "Testimonials",
      contacto: "Contact"
    },
    hero: {
      greeting: "Hello, I'm",
      title: "Adalberto Leon",
      subtitle: "Full Stack Developer",
      tagline: "Software Engineering Student • Nicknamed 'Joshua'",
      description: "I design and build custom software solutions: from complete web applications and professional service websites, to high-performance APIs and automations that optimize your daily operations.",
      ctaPrimary: "View Projects",
      ctaSecondary: "Let's Talk",
      card: {
        title: "PROFESSIONAL PROFILE",
        experience: "3+ Years of Experience",
        location: "Barranquilla, CO (Hybrid/Onsite)",
        locationRemote: "Rest of the world (Remote)",
        focus: "Structured logic & Clean code",
        valueLabel: "PROVEN VALUE",
        valueText: "I translate robust code into real business benefits (workflow automations, operational efficiency, and logical design)."
      }
    },
    about: {
      label: "Background",
      title: "About Me",
      p1: "I am a Full Stack Developer with 3 years of practical experience. My focus is centered on building efficient software solutions that simplify operations and reduce manual labor costs.",
      p2: "I have developed high-impact projects under direct client trust: from the complete digitalization of document filing and government processes for my city's Town Hall, to the creation of billing modules and complex reporting features for an ERP in Uruguay, backed by a formal recommendation letter.",
      p3: "I am in my 5th semester of Systems Engineering, which allows me to inject architectural and algorithmic solidity into my daily code. At the same time, I improve my technical English level (currently A2, in daily continuous learning). I am available to work onsite or hybrid in Barranquilla, and fully remote for anywhere in the world.",
      cards: {
        exp: {
          title: "Hands-on Experience",
          desc: "3+ years of autonomous development building robust backends, optimized databases, and fluid user interfaces for local and foreign clients."
        },
        studies: {
          title: "Systems Engineering",
          desc: "5th semester in progress. I combine fast-paced industry agility with academic rigor in data structures, software design, and systems logic."
        },
        location: {
          title: "Availability",
          desc: "Open to onsite or hybrid roles in Barranquilla (Colombia). Full remote availability for projects and teams worldwide."
        }
      },
      recommendation: {
        title: "Recommendation Letter",
        company: "DigiSoft Uruguay",
        role: "Full Stack ERP Developer",
        body: "We hereby certify the exceptional performance of Adalberto Leon (Joshua) during his collaboration on our corporate ERP platform. He demonstrated outstanding command of Node.js, database optimization, and complex accounting report automation, significantly accelerating system processes. We fully recommend his work ethic, autonomy, and strong analytical capabilities.",
        signature: "Chief Technology Officer (CTO)",
        download: "View PDF Endorsement"
      },
      clientsLabel: "PROJECTS AND PARTNERSHIPS WITH"
    },
    skills: {
      label: "Tech Stack",
      title: "Technical Skills",
      description: "Tools I master grouped by technical specialty.",
      categories: {
        all: "All",
        backend: "Backend (Behind the scenes)",
        frontend: "Frontend (What you see)",
        databases: "Databases",
        automation: "Automation",
        tools: "Tools & Language"
      },
      levels: {
        expert: "Expert / Daily Practice",
        advanced: "Advanced / Solid Command",
        intermediate: "Intermediate / Autonomous",
        learning: "In Progress / Active Learning"
      }
    },
    projects: {
      label: "Portfolio",
      title: "Featured Projects",
      description: "Software projects developed in a professional and independent manner.",
      categories: {
        all: "All",
        fullstack: "Full Stack",
        backend: "Backend",
        frontend: "Frontend",
        automation: "Automation",
        systems: "Systems / Gov"
      },
      card: {
        role: "My Role",
        duration: "Duration",
        github: "Code",
        demo: "Live Demo",
        saas: "Visit SaaS"
      },
      list: {
        "barbero": {
          title: "BARBERO — Multi-tenant Operations & Booking SaaS",
          description: "A full-featured B2B SaaS platform built to streamline barbershop operations and eliminate client no-shows. Features dynamic subdomains per tenant ({slug}.barbero.co), 24/7 online appointment booking with mandatory prepayment verification, real-time live queue TV mode for waiting areas, split-payment checkout, blind cash register reconciliation, and role-based automated commission settlement for barbers with strict privacy controls."
        },
        "securenova": {
          title: "SecureNova - Security & Operations Platform",
          description: "Custom corporate platform and CMS/CRM system designed for preventative logistics, access control, and private security operations management in Colombia's corporate sector."
        },
        "sistema-emisora-radio": {
          title: "Radio Station Platform",
          description: "Full Stack development and implementation of the public news system, interactive radio streaming, and administration dashboard for La Voz Del Rey Eterno."
        },
        "plataforma-educativa-manantial": {
          title: "Manantial Educational Platform",
          description: "Landing page design and integration architecture for a school management system and extended virtual classroom based on Moodle (referenced from Atlantic department education models)."
        },
        "portafolio-personal-3d": {
          title: "Professional Portfolio",
          description: "Digital showcase built with a flat minimalist design, ES/EN multilanguage support, and static performance optimizations."
        }
      }
    },
    testimonials: {
      label: "Proven Impact",
      title: "Success Stories & Testimonials",
      description: "Measurable outcomes and verified testimonials from clients and software partners.",
      metricBadge: "Key Impact",
      list: [
        {
          id: "barbero-case",
          metric: "-85% Appointment No-Shows",
          quote: "The Barbero platform completely transformed our daily operations. Mandatory prepayment eliminated clients who booked and never showed up, and the real-time queue display took our customer waiting experience to the next level.",
          clientName: "Carlos Mendoza",
          role: "Operations Director & Founder",
          company: "BarberClub Studio",
          project: "BARBERO SaaS",
          stars: 5
        },
        {
          id: "securenova-case",
          metric: "+45% Operational Efficiency",
          quote: "Adalberto built from scratch a system that currently manages access control, guard shifts, and operational logistics for our security posts in Colombia. His autonomy and command of secure architectures exceeded all expectations.",
          clientName: "Eng. Roberto Salcedo",
          role: "Operations Manager",
          company: "SecureNova Colombia",
          project: "SecureNova Platform",
          stars: 5
        },
        {
          id: "digisoft-case",
          metric: "1,200+ Automated Invoices / Month",
          quote: "Outstanding analytical ability and code rigor. He developed highly complex accounting modules and optimized our database queries with impressive speed. He is a developer you can delegate critical work to with full confidence.",
          clientName: "Marcelo Bianchi",
          role: "Tech Lead & Product Partner",
          company: "DigiSoft Uruguay",
          project: "Corporate ERP",
          stars: 5
        }
      ]
    },
    contact: {
      label: "Contact",
      title: "Let's talk about your idea",
      description: "Need a web application, a service website, business automation, or looking to add a developer to your team? Drop me a line.",
      infoTitle: "Contact Information",
      infoText: "I usually reply in less than 24 hours. We can schedule a Meet or Teams call to discuss the details.",
      form: {
        name: "Full Name",
        namePlaceholder: "Write your name",
        email: "Email Address",
        emailPlaceholder: "you@example.com",
        subject: "Subject (Optional)",
        subjectPlaceholder: "How can I help you?",
        message: "Your Message",
        messagePlaceholder: "Tell me the details of your project...",
        submit: "Send Message",
        sending: "Sending...",
        success: "Message sent successfully! I will reply very soon.",
        verification: "Security Verification",
        verificationPlaceholder: "Result",
        verificationQuestion: "What is {num1} + {num2}?"
      }
    }
  }
};
