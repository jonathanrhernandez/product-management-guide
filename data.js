// Datos del Product Manager organizados por flujo de trabajo
const pmData = {
  es: {
    title: "PRODUCT MANAGER",
    sections: [
      {
        id: "strategic",
        title: "1. ESTRATÉGICO",
        description: "Trabajar en el siguiente problema, roadmap futuro, innovación",
        items: [
          {
            id: "research-strategic",
            title: "Research",
            items: [
              { id: "customer-feedback", name: "Customer feedback", detail: "Recopilar y analizar feedback de clientes para entender sus necesidades, problemas y sugerencias. Esto incluye encuestas, entrevistas, y análisis de datos de uso." },
              { id: "competitors", name: "Competitors", detail: "Investigar y analizar productos y estrategias de la competencia. Identificar fortalezas, debilidades y oportunidades en el mercado competitivo." },
              { id: "market", name: "Market", detail: "Analizar tendencias del mercado, tamaño del mercado, crecimiento y oportunidades. Entender el contexto del mercado para tomar decisiones estratégicas." }
            ]
          },
          {
            id: "company-priorities",
            title: "Company Priorities",
            items: [
              { id: "company-priorities-item", name: "Alineación con prioridades", detail: "Asegurar que las iniciativas del producto estén alineadas con las prioridades estratégicas de la empresa. Balancear objetivos del producto con objetivos organizacionales." }
            ]
          },
          {
            id: "roadmap",
            title: "Roadmap",
            items: [
              { id: "review-dependencies", name: "Review dependencies", detail: "Revisar y gestionar dependencias entre features, equipos y recursos. Identificar bloqueadores y coordinar soluciones." },
              { id: "socialise-present", name: "Socialise / Present", detail: "Comunicar y presentar el roadmap a stakeholders, equipos y liderazgo. Obtener feedback y alineación antes de la ejecución." },
              { id: "engineering-tech-tasks", name: "Engineering / tech tasks", detail: "Identificar y priorizar tareas técnicas necesarias para el roadmap. Coordinar con ingeniería sobre trabajo técnico requerido." }
            ]
          },
          {
            id: "quarterly-planning",
            title: "QUARTERLY PLANNING",
            items: [
              { id: "quarterly-planning-item", name: "Planificación trimestral", detail: "Planificar objetivos, iniciativas y métricas para el trimestre. Balancear trabajo estratégico y táctico, y establecer expectativas claras." }
            ]
          }
        ]
      },
      {
        id: "tactical",
        title: "2. TÁCTICO",
        description: "Trabajar en problemas actuales, productos actuales",
        items: [
          {
            id: "research-tactical",
            title: "Research",
            items: [
              { id: "customer-calls-research", name: "Customer calls", detail: "Realizar llamadas con clientes para entender sus necesidades, problemas y casos de uso. Recopilar insights directos de los usuarios." },
              { id: "competitor-tactical", name: "Competitor", detail: "Monitorear continuamente a la competencia. Analizar nuevos lanzamientos, features y cambios en estrategia que puedan afectar nuestro producto." },
              { id: "market-tactical", name: "Market", detail: "Mantener conocimiento actualizado sobre tendencias del mercado, cambios en regulaciones, y oportunidades emergentes." },
              { id: "backlog-tactical", name: "Backlog", detail: "Gestionar y priorizar el backlog de producto. Mantener una lista organizada de features, mejoras y tareas pendientes basadas en valor y estrategia." }
            ]
          },
          {
            id: "requirements",
            title: "Requirements",
            items: [
              { id: "draft-requirements", name: "Draft requirements", detail: "Escribir y documentar requerimientos de producto. Definir funcionalidades, criterios de aceptación y especificaciones técnicas." },
              { id: "gather-feedback", name: "Gather feedback", detail: "Recopilar feedback de stakeholders, usuarios, y equipos sobre requerimientos propuestos. Iterar basándose en el feedback recibido." },
              { id: "release-plan", name: "Release plan", detail: "Planificar releases de producto. Definir qué features se incluirán en cada release, fechas objetivo y criterios de éxito." },
              { id: "engineering-review", name: "Engineering review", detail: "Revisar requerimientos con el equipo de ingeniería. Asegurar viabilidad técnica, estimaciones precisas y claridad en la implementación." }
            ]
          },
          {
            id: "design",
            title: "Design",
            items: [
              { id: "design-reviews", name: "Design reviews", detail: "Revisar diseños de producto con el equipo de diseño. Asegurar que los diseños cumplan con los objetivos del producto y la experiencia del usuario." },
              { id: "feature-mockups", name: "Feature mockups", detail: "Crear o revisar mockups de features. Visualizar cómo se verán y funcionarán las nuevas funcionalidades antes del desarrollo." },
              { id: "user-journeys", name: "User journeys", detail: "Mapear y diseñar user journeys. Entender cómo los usuarios interactúan con el producto y optimizar su experiencia." },
              { id: "customer-calls-design", name: "Customer calls", detail: "Realizar llamadas con clientes para validar diseños y obtener feedback sobre prototipos antes del desarrollo." }
            ]
          },
          {
            id: "development",
            title: "Development",
            items: [
              { id: "translate-requirements", name: "Translate requirements", detail: "Traducir requerimientos de producto a especificaciones técnicas. Colaborar con ingeniería para convertir ideas en código." },
              { id: "user-stories", name: "User Stories", detail: "Escribir user stories claras y completas. Definir quién, qué y por qué para cada feature, con criterios de aceptación." },
              { id: "prioritise-stories", name: "Prioritise stories", detail: "Priorizar user stories en el backlog. Decidir qué features se desarrollarán primero basándose en valor, dependencias y estrategia." },
              { id: "sprint-planning", name: "Sprint planning", detail: "Participar en la planificación de sprints. Definir qué trabajo se completará en el sprint y establecer expectativas claras." },
              {
                id: "software-development-lifecycle-dev",
                title: "SOFTWARE DEVELOPMENT LIFECYCLE",
                items: [
                  { id: "understand-implementation-dev", name: "Understand and review implementation, trade-offs, timelines", detail: "Entender cómo se implementan las features, revisar trade-offs técnicos, y gestionar timelines. Balancear perfección técnica con velocidad de entrega." },
                  { id: "technical-solution-design-dev", name: "Technical Solution Design", detail: "Diseñar soluciones técnicas para problemas de producto. Colaborar con ingeniería para encontrar la mejor arquitectura y enfoque." },
                  { id: "development-delivery-estimation-dev", name: "Development + Delivery estimation", detail: "Estimar esfuerzo de desarrollo y tiempo de entrega. Trabajar con ingeniería para crear estimaciones realistas y gestionar expectativas." }
                ]
              },
              { id: "test-features", name: "Test features", detail: "Probar features durante el desarrollo. Asegurar que cumplan con los requerimientos y proporcionar feedback al equipo de desarrollo." }
            ]
          },
          {
            id: "launch",
            title: "Launch",
            items: [
              { id: "pre-launch-readiness", name: "Pre-launch readiness", detail: "Asegurar que todo esté listo para el lanzamiento. Verificar features, documentación, marketing, y soporte están preparados." },
              { id: "documentation", name: "Documentation", detail: "Crear y mantener documentación del producto. Incluye guías de usuario, documentación técnica, y materiales de marketing." }
            ]
          },
          {
            id: "go-to-market",
            title: "Go-to-Market Strategy",
            items: [
              { id: "branding-positioning", name: "Branding / Positioning", detail: "Definir el posicionamiento del producto en el mercado. Desarrollar mensajes clave y estrategia de marca para el lanzamiento." },
              { id: "availability", name: "Availability", detail: "Planificar la disponibilidad del producto. Decidir canales de distribución, regiones de lanzamiento, y estrategia de rollout." },
              { id: "pricing", name: "Pricing $$", detail: "Desarrollar estrategia de precios. Analizar mercado, competencia, y valor del producto para establecer precios óptimos." }
            ]
          },
          {
            id: "customer-management",
            title: "Customer Management",
            items: [
              { id: "monitor-usage", name: "Monitor usage", detail: "Monitorear cómo los usuarios utilizan el producto. Analizar métricas de uso, engagement, y comportamiento para identificar oportunidades de mejora." },
              {
                id: "review-feedback",
                title: "Review feedback",
                items: [
                  { id: "public-forum", name: "Public forum", detail: "Monitorear y participar en foros públicos donde los usuarios discuten el producto. Recopilar feedback, responder preguntas, y construir comunidad." },
                  { id: "backlog-customer", name: "Backlog", detail: "Gestionar el backlog basado en feedback de clientes. Priorizar mejoras y features solicitadas por los usuarios." },
                  { id: "bugs", name: "Bugs", detail: "Gestionar reportes de bugs de clientes. Priorizar bugs críticos, coordinar con ingeniería para fixes, y comunicar resoluciones a los usuarios." }
                ]
              },
              {
                id: "customer-calls",
                title: "Customer calls",
                items: [
                  { id: "strategic-customers", name: "Strategic customers", detail: "Mantener relaciones con clientes estratégicos. Entender sus necesidades a largo plazo y asegurar que el producto evolucione para servirles mejor." },
                  { id: "happy-customers", name: "Happy customers", detail: "Conectar con clientes satisfechos. Recopilar testimonios, casos de uso exitosos, y entender qué hace que el producto sea valioso para ellos." },
                  { id: "frustrated-customers", name: "Frustrated customers", detail: "Trabajar con clientes frustrados. Entender sus problemas, encontrar soluciones, y convertir experiencias negativas en positivas." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "meetings",
        title: "3. REUNIONES (MEETINGS)",
        description: "Coordinación y comunicación con equipos y stakeholders",
        items: [
          {
            id: "product-meetings",
            title: "PRODUCT",
            items: [
              { id: "product-roadmap-presentations", name: "Product roadmap presentations", detail: "Presentar el roadmap del producto a stakeholders y equipos. Comunicar visión, prioridades y planes futuros." },
              { id: "adhoc-customer-calls", name: "Adhoc customer calls", detail: "Llamadas espontáneas con clientes para resolver problemas urgentes, recopilar feedback rápido, o mantener relaciones." },
              { id: "roadmap-discussions", name: "Roadmap discussions", detail: "Discutir y debatir el roadmap con el equipo de producto. Priorizar features, balancear recursos, y tomar decisiones estratégicas." },
              { id: "requirements-discussions", name: "Requirements discussions", detail: "Discutir requerimientos con stakeholders y equipos. Clarificar necesidades, resolver ambigüedades, y obtener alineación." },
              { id: "product-strategy-discussions", name: "Product Strategy discussions", detail: "Discutir estrategia de producto a alto nivel. Definir dirección, objetivos a largo plazo, y posicionamiento en el mercado." },
              { id: "product-area-syncs", name: "Product Area syncs", detail: "Sincronizar con otros Product Managers en diferentes áreas. Coordinar trabajo, compartir aprendizajes, y asegurar coherencia." },
              { id: "product-town-halls", name: "Product town halls", detail: "Reuniones abiertas con toda la organización para compartir actualizaciones de producto, responder preguntas, y construir transparencia." }
            ]
          },
          {
            id: "cross-functional",
            title: "CROSS-FUNCTIONAL",
            items: [
              { id: "product-marketing", name: "Product marketing", detail: "Colaborar con marketing para desarrollar estrategias de lanzamiento, mensajes, y materiales promocionales." },
              { id: "product-translation", name: "Product translation", detail: "Coordinar la traducción del producto a diferentes idiomas. Asegurar calidad y consistencia en localización." },
              { id: "product-security", name: "Product security", detail: "Trabajar con el equipo de seguridad para asegurar que el producto cumpla con estándares de seguridad y privacidad." },
              { id: "technical-writers", name: "Technical writers", detail: "Colaborar con escritores técnicos para crear documentación clara y completa del producto." },
              { id: "customer-support", name: "Customer support", detail: "Trabajar con soporte al cliente para entender problemas comunes, mejorar el producto, y crear recursos de ayuda." },
              { id: "ux-research", name: "UX Research", detail: "Colaborar con investigadores de UX para entender usuarios, validar hipótesis, y tomar decisiones basadas en datos." },
              { id: "sales", name: "Sales", detail: "Apoyar al equipo de ventas con información del producto, casos de uso, y materiales de venta." }
            ]
          },
          {
            id: "engineering-team",
            title: "ENGINEERING TEAM",
            items: [
              { id: "epic-kickoffs", name: "Epic Kickoffs", detail: "Iniciar epics grandes con el equipo de ingeniería. Explicar contexto, objetivos, y responder preguntas antes de comenzar el desarrollo." },
              { id: "sprint-planning-meeting", name: "Sprint planning", detail: "Planificar sprints con el equipo de ingeniería. Decidir qué trabajo se completará y establecer expectativas claras." },
              { id: "standups", name: "Standups", detail: "Participar en standups diarios. Compartir progreso, identificar bloqueadores, y mantener alineación con el equipo." },
              { id: "retro", name: "Retro", detail: "Participar en retrospectivas. Reflexionar sobre qué funcionó bien, qué mejorar, y cómo optimizar el proceso." },
              { id: "adhoc-team-discussions", name: "Adhoc team discussions", detail: "Discusiones espontáneas con el equipo para resolver problemas, aclarar dudas, o tomar decisiones rápidas." },
              { id: "adhoc-1-1s-eng", name: "Adhoc 1:1s with eng.", detail: "Reuniones individuales con ingenieros para discutir trabajo específico, resolver problemas técnicos, o proporcionar contexto." }
            ]
          },
          {
            id: "one-on-ones",
            title: "1:1's",
            items: [
              { id: "manager-1-1", name: "Manager", detail: "Reuniones regulares con tu manager para alineación, feedback, desarrollo profesional, y planificación de carrera." },
              { id: "product-designer-1-1", name: "Product Designer", detail: "Reuniones con diseñadores para colaborar en features, revisar diseños, y asegurar coherencia en la experiencia del usuario." },
              { id: "engineering-managers-1-1", name: "Engineering Managers", detail: "Reuniones con managers de ingeniería para coordinar trabajo, discutir recursos, y resolver problemas organizacionales." },
              { id: "tech-lead-1-1", name: "Tech lead", detail: "Reuniones con tech leads para discutir arquitectura, decisiones técnicas, y asegurar que el producto se construya correctamente." },
              { id: "design-director-1-1", name: "Design Director", detail: "Reuniones con el director de diseño para alineación estratégica, revisión de diseño a alto nivel, y desarrollo de la visión de diseño." },
              { id: "various-product-managers-1-1", name: "Various Product Managers", detail: "Reuniones con otros Product Managers para compartir aprendizajes, coordinar trabajo, y construir una comunidad de práctica." }
            ]
          },
          {
            id: "projects",
            title: "PROJECTS",
            items: [
              { id: "design-reviews-projects", name: "Design reviews", detail: "Revisar diseños en el contexto de proyectos específicos. Asegurar que los diseños cumplan con objetivos del proyecto." },
              { id: "various-product-engg-discussions", name: "Various product / engg discussions", detail: "Discusiones variadas sobre producto e ingeniería. Resolver problemas, tomar decisiones, y mantener alineación." },
              { id: "program-update", name: "Program Update", detail: "Actualizar el estado de programas grandes. Comunicar progreso, riesgos, y cambios a stakeholders." },
              { id: "design-jams", name: "Design jams", detail: "Sesiones colaborativas de diseño donde equipos trabajan juntos para resolver problemas de diseño y generar ideas." },
              { id: "delivery-planning", name: "Delivery planning", detail: "Planificar entregas de producto. Coordinar timelines, recursos, y dependencias para asegurar entregas exitosas." },
              { id: "other-workshops", name: "Other workshops", detail: "Talleres diversos para resolver problemas, generar ideas, o desarrollar habilidades del equipo." }
            ]
          },
          {
            id: "company",
            title: "COMPANY",
            items: [
              { id: "town-halls", name: "Town halls", detail: "Reuniones de toda la compañía donde el liderazgo comparte actualizaciones, visión, y responde preguntas de empleados." },
              { id: "q-as", name: "Q+As", detail: "Sesiones de preguntas y respuestas con liderazgo, equipos, o stakeholders. Oportunidad para clarificar dudas y construir transparencia." },
              { id: "kickoffs", name: "Kickoffs", detail: "Eventos de inicio de proyectos, trimestres, o iniciativas. Establecer contexto, objetivos, y energizar al equipo." },
              { id: "announcements", name: "Announcements", detail: "Comunicar anuncios importantes sobre producto, empresa, o cambios organizacionales a stakeholders y equipos." }
            ]
          }
        ]
      },
      {
        id: "knowledge",
        title: "4. GANANDO Y COMPARTIENDO CONOCIMIENTO",
        description: "Desarrollo continuo de expertise técnico y de producto",
        items: [
          {
            id: "knowledge-items",
            title: "Conocimientos",
            items: [
              { id: "understand-implementation", name: "Understand and review implementation, trade-offs, timelines", detail: "Entender cómo se implementan las features, revisar trade-offs técnicos, y gestionar timelines. Balancear perfección técnica con velocidad de entrega." },
              { id: "technical-solution-design", name: "Technical Solution Design", detail: "Diseñar soluciones técnicas para problemas de producto. Colaborar con ingeniería para encontrar la mejor arquitectura y enfoque." },
              { id: "development-delivery-estimation", name: "Development + Delivery estimation", detail: "Estimar esfuerzo de desarrollo y tiempo de entrega. Trabajar con ingeniería para crear estimaciones realistas y gestionar expectativas." },
              { id: "software-development-lifecycle", name: "SOFTWARE DEVELOPMENT LIFECYCLE", detail: "Entender y participar en el ciclo de vida del desarrollo de software. Desde planificación hasta mantenimiento, asegurar que el proceso sea eficiente y efectivo." }
            ]
          }
        ]
      }
    ]
  },
  en: {
    title: "PRODUCT MANAGER",
    sections: [
      {
        id: "strategic",
        title: "1. STRATEGIC",
        description: "Spending time on the next problem, future roadmap, innovation",
        items: [
          {
            id: "research-strategic",
            title: "Research",
            items: [
              { id: "customer-feedback", name: "Customer feedback", detail: "Collect and analyze customer feedback to understand their needs, problems, and suggestions. This includes surveys, interviews, and usage data analysis." },
              { id: "competitors", name: "Competitors", detail: "Research and analyze competitor products and strategies. Identify strengths, weaknesses, and opportunities in the competitive landscape." },
              { id: "market", name: "Market", detail: "Analyze market trends, market size, growth, and opportunities. Understand market context to make strategic decisions." }
            ]
          },
          {
            id: "company-priorities",
            title: "Company Priorities",
            items: [
              { id: "company-priorities-item", name: "Alignment with priorities", detail: "Ensure product initiatives align with company strategic priorities. Balance product goals with organizational objectives." }
            ]
          },
          {
            id: "roadmap",
            title: "Roadmap",
            items: [
              { id: "review-dependencies", name: "Review dependencies", detail: "Review and manage dependencies between features, teams, and resources. Identify blockers and coordinate solutions." },
              { id: "socialise-present", name: "Socialise / Present", detail: "Communicate and present the roadmap to stakeholders, teams, and leadership. Get feedback and alignment before execution." },
              { id: "engineering-tech-tasks", name: "Engineering / tech tasks", detail: "Identify and prioritize technical tasks needed for the roadmap. Coordinate with engineering on required technical work." }
            ]
          },
          {
            id: "quarterly-planning",
            title: "QUARTERLY PLANNING",
            items: [
              { id: "quarterly-planning-item", name: "Quarterly planning", detail: "Plan objectives, initiatives, and metrics for the quarter. Balance strategic and tactical work, and set clear expectations." }
            ]
          }
        ]
      },
      {
        id: "tactical",
        title: "2. TACTICAL",
        description: "Spending time on current problems, current products",
        items: [
          {
            id: "research-tactical",
            title: "Research",
            items: [
              { id: "customer-calls-research", name: "Customer calls", detail: "Conduct calls with customers to understand their needs, problems, and use cases. Gather direct insights from users." },
              { id: "competitor-tactical", name: "Competitor", detail: "Continuously monitor competitors. Analyze new launches, features, and strategy changes that might affect our product." },
              { id: "market-tactical", name: "Market", detail: "Stay updated on market trends, regulatory changes, and emerging opportunities." },
              { id: "backlog-tactical", name: "Backlog", detail: "Manage and prioritize the product backlog. Maintain an organized list of features, improvements, and pending tasks based on value and strategy." }
            ]
          },
          {
            id: "requirements",
            title: "Requirements",
            items: [
              { id: "draft-requirements", name: "Draft requirements", detail: "Write and document product requirements. Define functionalities, acceptance criteria, and technical specifications." },
              { id: "gather-feedback", name: "Gather feedback", detail: "Collect feedback from stakeholders, users, and teams on proposed requirements. Iterate based on received feedback." },
              { id: "release-plan", name: "Release plan", detail: "Plan product releases. Define which features will be included in each release, target dates, and success criteria." },
              { id: "engineering-review", name: "Engineering review", detail: "Review requirements with the engineering team. Ensure technical feasibility, accurate estimates, and clarity in implementation." }
            ]
          },
          {
            id: "design",
            title: "Design",
            items: [
              { id: "design-reviews", name: "Design reviews", detail: "Review product designs with the design team. Ensure designs meet product objectives and user experience goals." },
              { id: "feature-mockups", name: "Feature mockups", detail: "Create or review feature mockups. Visualize how new functionalities will look and work before development." },
              { id: "user-journeys", name: "User journeys", detail: "Map and design user journeys. Understand how users interact with the product and optimize their experience." },
              { id: "customer-calls-design", name: "Customer calls", detail: "Conduct calls with customers to validate designs and get feedback on prototypes before development." }
            ]
          },
          {
            id: "development",
            title: "Development",
            items: [
              { id: "translate-requirements", name: "Translate requirements", detail: "Translate product requirements into technical specifications. Collaborate with engineering to turn ideas into code." },
              { id: "user-stories", name: "User Stories", detail: "Write clear and complete user stories. Define who, what, and why for each feature, with acceptance criteria." },
              { id: "prioritise-stories", name: "Prioritise stories", detail: "Prioritize user stories in the backlog. Decide which features will be developed first based on value, dependencies, and strategy." },
              { id: "sprint-planning", name: "Sprint planning", detail: "Participate in sprint planning. Define what work will be completed in the sprint and set clear expectations." },
              {
                id: "software-development-lifecycle-dev",
                title: "SOFTWARE DEVELOPMENT LIFECYCLE",
                items: [
                  { id: "understand-implementation-dev", name: "Understand and review implementation, trade-offs, timelines", detail: "Understand how features are implemented, review technical trade-offs, and manage timelines. Balance technical perfection with delivery speed." },
                  { id: "technical-solution-design-dev", name: "Technical Solution Design", detail: "Design technical solutions for product problems. Collaborate with engineering to find the best architecture and approach." },
                  { id: "development-delivery-estimation-dev", name: "Development + Delivery estimation", detail: "Estimate development effort and delivery time. Work with engineering to create realistic estimates and manage expectations." }
                ]
              },
              { id: "test-features", name: "Test features", detail: "Test features during development. Ensure they meet requirements and provide feedback to the development team." }
            ]
          },
          {
            id: "launch",
            title: "Launch",
            items: [
              { id: "pre-launch-readiness", name: "Pre-launch readiness", detail: "Ensure everything is ready for launch. Verify features, documentation, marketing, and support are prepared." },
              { id: "documentation", name: "Documentation", detail: "Create and maintain product documentation. Includes user guides, technical documentation, and marketing materials." }
            ]
          },
          {
            id: "go-to-market",
            title: "Go-to-Market Strategy",
            items: [
              { id: "branding-positioning", name: "Branding / Positioning", detail: "Define product positioning in the market. Develop key messages and brand strategy for launch." },
              { id: "availability", name: "Availability", detail: "Plan product availability. Decide distribution channels, launch regions, and rollout strategy." },
              { id: "pricing", name: "Pricing $$", detail: "Develop pricing strategy. Analyze market, competition, and product value to set optimal prices." }
            ]
          },
          {
            id: "customer-management",
            title: "Customer Management",
            items: [
              { id: "monitor-usage", name: "Monitor usage", detail: "Monitor how users use the product. Analyze usage metrics, engagement, and behavior to identify improvement opportunities." },
              {
                id: "review-feedback",
                title: "Review feedback",
                items: [
                  { id: "public-forum", name: "Public forum", detail: "Monitor and participate in public forums where users discuss the product. Collect feedback, answer questions, and build community." },
                  { id: "backlog-customer", name: "Backlog", detail: "Manage backlog based on customer feedback. Prioritize improvements and features requested by users." },
                  { id: "bugs", name: "Bugs", detail: "Manage customer bug reports. Prioritize critical bugs, coordinate with engineering for fixes, and communicate resolutions to users." }
                ]
              },
              {
                id: "customer-calls",
                title: "Customer calls",
                items: [
                  { id: "strategic-customers", name: "Strategic customers", detail: "Maintain relationships with strategic customers. Understand their long-term needs and ensure the product evolves to serve them better." },
                  { id: "happy-customers", name: "Happy customers", detail: "Connect with satisfied customers. Collect testimonials, successful use cases, and understand what makes the product valuable to them." },
                  { id: "frustrated-customers", name: "Frustrated customers", detail: "Work with frustrated customers. Understand their problems, find solutions, and turn negative experiences into positive ones." }
                ]
              }
            ]
          }
        ]
      },
      {
        id: "meetings",
        title: "3. MEETINGS",
        description: "Coordination and communication with teams and stakeholders",
        items: [
          {
            id: "product-meetings",
            title: "PRODUCT",
            items: [
              { id: "product-roadmap-presentations", name: "Product roadmap presentations", detail: "Present the product roadmap to stakeholders and teams. Communicate vision, priorities, and future plans." },
              { id: "adhoc-customer-calls", name: "Adhoc customer calls", detail: "Spontaneous calls with customers to resolve urgent issues, gather quick feedback, or maintain relationships." },
              { id: "roadmap-discussions", name: "Roadmap discussions", detail: "Discuss and debate the roadmap with the product team. Prioritize features, balance resources, and make strategic decisions." },
              { id: "requirements-discussions", name: "Requirements discussions", detail: "Discuss requirements with stakeholders and teams. Clarify needs, resolve ambiguities, and get alignment." },
              { id: "product-strategy-discussions", name: "Product Strategy discussions", detail: "Discuss product strategy at a high level. Define direction, long-term objectives, and market positioning." },
              { id: "product-area-syncs", name: "Product Area syncs", detail: "Sync with other Product Managers in different areas. Coordinate work, share learnings, and ensure coherence." },
              { id: "product-town-halls", name: "Product town halls", detail: "Open meetings with the entire organization to share product updates, answer questions, and build transparency." }
            ]
          },
          {
            id: "cross-functional",
            title: "CROSS-FUNCTIONAL",
            items: [
              { id: "product-marketing", name: "Product marketing", detail: "Collaborate with marketing to develop launch strategies, messages, and promotional materials." },
              { id: "product-translation", name: "Product translation", detail: "Coordinate product translation to different languages. Ensure quality and consistency in localization." },
              { id: "product-security", name: "Product security", detail: "Work with the security team to ensure the product meets security and privacy standards." },
              { id: "technical-writers", name: "Technical writers", detail: "Collaborate with technical writers to create clear and complete product documentation." },
              { id: "customer-support", name: "Customer support", detail: "Work with customer support to understand common issues, improve the product, and create help resources." },
              { id: "ux-research", name: "UX Research", detail: "Collaborate with UX researchers to understand users, validate hypotheses, and make data-driven decisions." },
              { id: "sales", name: "Sales", detail: "Support the sales team with product information, use cases, and sales materials." }
            ]
          },
          {
            id: "engineering-team",
            title: "ENGINEERING TEAM",
            items: [
              { id: "epic-kickoffs", name: "Epic Kickoffs", detail: "Kick off large epics with the engineering team. Explain context, objectives, and answer questions before starting development." },
              { id: "sprint-planning-meeting", name: "Sprint planning", detail: "Plan sprints with the engineering team. Decide what work will be completed and set clear expectations." },
              { id: "standups", name: "Standups", detail: "Participate in daily standups. Share progress, identify blockers, and maintain alignment with the team." },
              { id: "retro", name: "Retro", detail: "Participate in retrospectives. Reflect on what worked well, what to improve, and how to optimize the process." },
              { id: "adhoc-team-discussions", name: "Adhoc team discussions", detail: "Spontaneous discussions with the team to resolve problems, clarify doubts, or make quick decisions." },
              { id: "adhoc-1-1s-eng", name: "Adhoc 1:1s with eng.", detail: "Individual meetings with engineers to discuss specific work, resolve technical problems, or provide context." }
            ]
          },
          {
            id: "one-on-ones",
            title: "1:1's",
            items: [
              { id: "manager-1-1", name: "Manager", detail: "Regular meetings with your manager for alignment, feedback, professional development, and career planning." },
              { id: "product-designer-1-1", name: "Product Designer", detail: "Meetings with designers to collaborate on features, review designs, and ensure coherence in user experience." },
              { id: "engineering-managers-1-1", name: "Engineering Managers", detail: "Meetings with engineering managers to coordinate work, discuss resources, and resolve organizational issues." },
              { id: "tech-lead-1-1", name: "Tech lead", detail: "Meetings with tech leads to discuss architecture, technical decisions, and ensure the product is built correctly." },
              { id: "design-director-1-1", name: "Design Director", detail: "Meetings with the design director for strategic alignment, high-level design review, and development of design vision." },
              { id: "various-product-managers-1-1", name: "Various Product Managers", detail: "Meetings with other Product Managers to share learnings, coordinate work, and build a community of practice." }
            ]
          },
          {
            id: "projects",
            title: "PROJECTS",
            items: [
              { id: "design-reviews-projects", name: "Design reviews", detail: "Review designs in the context of specific projects. Ensure designs meet project objectives." },
              { id: "various-product-engg-discussions", name: "Various product / engg discussions", detail: "Various discussions about product and engineering. Resolve problems, make decisions, and maintain alignment." },
              { id: "program-update", name: "Program Update", detail: "Update the status of large programs. Communicate progress, risks, and changes to stakeholders." },
              { id: "design-jams", name: "Design jams", detail: "Collaborative design sessions where teams work together to solve design problems and generate ideas." },
              { id: "delivery-planning", name: "Delivery planning", detail: "Plan product deliveries. Coordinate timelines, resources, and dependencies to ensure successful deliveries." },
              { id: "other-workshops", name: "Other workshops", detail: "Various workshops to solve problems, generate ideas, or develop team skills." }
            ]
          },
          {
            id: "company",
            title: "COMPANY",
            items: [
              { id: "town-halls", name: "Town halls", detail: "Company-wide meetings where leadership shares updates, vision, and answers employee questions." },
              { id: "q-as", name: "Q+As", detail: "Question and answer sessions with leadership, teams, or stakeholders. Opportunity to clarify doubts and build transparency." },
              { id: "kickoffs", name: "Kickoffs", detail: "Project, quarter, or initiative kickoff events. Set context, objectives, and energize the team." },
              { id: "announcements", name: "Announcements", detail: "Communicate important announcements about product, company, or organizational changes to stakeholders and teams." }
            ]
          }
        ]
      },
      {
        id: "knowledge",
        title: "4. GAINING + SHARING KNOWLEDGE",
        description: "Continuous development of technical and product expertise",
        items: [
          {
            id: "knowledge-items",
            title: "Knowledge",
            items: [
              { id: "understand-implementation", name: "Understand and review implementation, trade-offs, timelines", detail: "Understand how features are implemented, review technical trade-offs, and manage timelines. Balance technical perfection with delivery speed." },
              { id: "technical-solution-design", name: "Technical Solution Design", detail: "Design technical solutions for product problems. Collaborate with engineering to find the best architecture and approach." },
              { id: "development-delivery-estimation", name: "Development + Delivery estimation", detail: "Estimate development effort and delivery time. Work with engineering to create realistic estimates and manage expectations." },
              { id: "software-development-lifecycle", name: "SOFTWARE DEVELOPMENT LIFECYCLE", detail: "Understand and participate in the software development lifecycle. From planning to maintenance, ensure the process is efficient and effective." }
            ]
          }
        ]
      }
    ]
  }
};
