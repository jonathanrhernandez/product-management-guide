// Templates para Product Managers ordenados por flujo de ejecución
const templatesData = {
  es: {
    title: "Plantillas de Product Management",
    description: "Plantillas y ejemplos prácticos ordenados por flujo de ejecución",
    templates: [
      {
        id: "impact-map",
        order: 1,
        name: "Impact Map",
        description: "Define el objetivo de negocio y conecta con los entregables",
        when: "Al inicio del proyecto, para definir el objetivo y entender quién puede generar impacto",
        how: "Crea un mapa visual con 4 columnas: PARA QUÉ (Why), PERSONAS (Who), IMPACTO (What), QUÉ (How)",
        example: {
          why: "Poder otorgar créditos a las mujeres que trabajan en el Fonacot",
          who: "Analistas de ventanilla del módulo de Originación",
          what: "Módulo de Originación",
          how: "Ofrecer siempre el producto 319 a mujeres empleadas del Fonacot"
        },
        template: `
          <div class="impact-map-template">
            <div class="impact-column">
              <h4>PARA QUÉ (Why)</h4>
              <div class="goal-box">
                <strong>Meta (SMART):</strong>
                <ul>
                  <li>Specific - Específico</li>
                  <li>Measurable - Medible</li>
                  <li>Attainable - Alcanzable</li>
                  <li>Relevant - Relevante</li>
                  <li>Time Based - Temporal</li>
                </ul>
                <p><strong>Objetivo:</strong> [Tu objetivo aquí]</p>
              </div>
            </div>
            <div class="impact-column">
              <h4>PERSONAS (Who)</h4>
              <div class="actor-box">
                <p>Actores que pueden tener un impacto en el resultado</p>
                <p><strong>Actor 1:</strong> [Nombre del actor]</p>
                <p><strong>Actor 2:</strong> [Nombre del actor]</p>
              </div>
            </div>
            <div class="impact-column">
              <h4>IMPACTO (What)</h4>
              <div class="impact-box">
                <p>El objetivo de negocio tiene un impacto (positivo/negativo) en el comportamiento del actor</p>
                <p><strong>Impacto deseado:</strong> [Cómo queremos que cambie el comportamiento]</p>
              </div>
            </div>
            <div class="impact-column">
              <h4>QUÉ (How)</h4>
              <div class="deliverable-box">
                <p>Entregables para generar impacto: Épicas, características, historias de usuario</p>
                <p><strong>Épica 1:</strong> [Nombre de la épica]</p>
                <p><strong>Feature 1:</strong> [Nombre de la feature]</p>
              </div>
            </div>
          </div>
        `
      },
      {
        id: "design-thinking",
        order: 2,
        name: "Design Thinking",
        description: "Metodología centrada en el usuario para resolver problemas complejos",
        when: "Durante la fase de descubrimiento y definición de problemas, antes de crear soluciones",
        how: "Sigue el proceso de 5 fases: Empatizar, Definir, Idear, Prototipar, Probar",
        example: {
          problem: "Usuarios abandonan el proceso de registro porque es muy largo",
          empathize: "Entrevistas con usuarios, observación, mapas de empatía",
          define: "El problema es que el formulario tiene 15 campos y toma 10 minutos",
          ideate: "Reducir a 5 campos esenciales, registro social, guardar progreso",
          prototype: "Crear wireframes de formulario simplificado",
          test: "Probar con 10 usuarios, medir tiempo de registro"
        },
        template: `
          <div class="design-thinking-template">
            <h3>Design Thinking - Proceso de 5 Fases</h3>
            
            <div class="dt-phase">
              <h4>1. Empatizar (Empathize)</h4>
              <p><strong>Objetivo:</strong> Entender profundamente a los usuarios y sus necesidades</p>
              <p><strong>Actividades:</strong></p>
              <ul>
                <li>Entrevistas con usuarios</li>
                <li>Observación de comportamiento</li>
                <li>Mapas de empatía</li>
                <li>User personas</li>
                <li>Inmersión en el contexto del usuario</li>
              </ul>
              <p><strong>Resultado:</strong> Insights profundos sobre necesidades, deseos y frustraciones del usuario</p>
            </div>
            
            <div class="dt-phase">
              <h4>2. Definir (Define)</h4>
              <p><strong>Objetivo:</strong> Sintetizar información y definir el problema real</p>
              <p><strong>Actividades:</strong></p>
              <ul>
                <li>Sintetizar insights de la fase de empatía</li>
                <li>Definir el problema desde la perspectiva del usuario</li>
                <li>Crear punto de vista (POV): "El usuario necesita... porque..."</li>
                <li>Identificar oportunidades de diseño</li>
              </ul>
              <p><strong>Resultado:</strong> Problema claramente definido y punto de vista del usuario</p>
            </div>
            
            <div class="dt-phase">
              <h4>3. Idear (Ideate)</h4>
              <p><strong>Objetivo:</strong> Generar la mayor cantidad de ideas posibles sin juzgar</p>
              <p><strong>Actividades:</strong></p>
              <ul>
                <li>Brainstorming</li>
                <li>Brainwriting</li>
                <li>SCAMPER (Sustituir, Combinar, Adaptar, Modificar, Proponer otros usos, Eliminar, Reorganizar)</li>
                <li>Worst possible idea (para romper bloqueos mentales)</li>
                <li>Sketching rápido</li>
              </ul>
              <p><strong>Resultado:</strong> Múltiples ideas y conceptos de solución</p>
            </div>
            
            <div class="dt-phase">
              <h4>4. Prototipar (Prototype)</h4>
              <p><strong>Objetivo:</strong> Crear versiones tangibles de las mejores ideas</p>
              <p><strong>Actividades:</strong></p>
              <ul>
                <li>Prototipos de baja fidelidad (papel, wireframes)</li>
                <li>Prototipos de alta fidelidad (mockups, prototipos interactivos)</li>
                <li>Prototipos físicos (si aplica)</li>
                <li>Storyboards</li>
                <li>Role-playing</li>
              </ul>
              <p><strong>Resultado:</strong> Prototipos que permiten probar y refinar ideas</p>
            </div>
            
            <div class="dt-phase">
              <h4>5. Probar (Test)</h4>
              <p><strong>Objetivo:</strong> Validar prototipos con usuarios reales y aprender</p>
              <p><strong>Actividades:</strong></p>
              <ul>
                <li>Testing con usuarios</li>
                <li>Observar reacciones y comportamientos</li>
                <li>Recopilar feedback</li>
                <li>Iterar basándose en aprendizajes</li>
                <li>Refinar o pivotar según resultados</li>
              </ul>
              <p><strong>Resultado:</strong> Validación o aprendizaje para iterar</p>
            </div>
            
            <div class="dt-note">
              <h4>💡 Principios Clave del Design Thinking</h4>
              <ul>
                <li><strong>Centrado en el usuario:</strong> Todo comienza y termina con el usuario</li>
                <li><strong>Iterativo:</strong> No es lineal, puedes volver a fases anteriores</li>
                <li><strong>Colaborativo:</strong> Involucra múltiples perspectivas</li>
                <li><strong>Experimental:</strong> Falla rápido y aprende rápido</li>
                <li><strong>Visual:</strong> Usa diagramas, sketches y prototipos</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "empathy-map",
        order: 3,
        name: "Empathy Map (Mapa de Empatía)",
        description: "Herramienta visual para entender profundamente a los usuarios desde su perspectiva",
        when: "Durante la fase de Empatizar del Design Thinking, antes de crear User Personas",
        how: "Crea un mapa con 4 cuadrantes: DICE, HACE, PIENSA, SIENTE, más DOLORES y GANANCIAS",
        example: {
          persona: "María González - Analista de ventanilla",
          says: ["El sistema es muy lento", "Necesito información más rápida", "Los clientes se impacientan"],
          does: "Usa el sistema 6 horas al día, consulta manuales frecuentemente, llama a soporte técnico",
          thinks: "¿Por qué el sistema no tiene toda la información? Debería ser más eficiente",
          feels: "Frustrada con la lentitud. Preocupada por no poder ayudar bien a los clientes",
          pains: "Sistema lento, falta de información, clientes impacientes",
          gains: "Ayudar más clientes, ser más eficiente, sentirse competente"
        },
        template: `
          <div class="empathy-map-template">
            <h3>Empathy Map - [Nombre del Persona/Usuario]</h3>
            
            <div class="empathy-grid">
              <div class="empathy-quadrant">
                <h4>💬 DICE (Says)</h4>
                <p>¿Qué dice el usuario? Citas directas de entrevistas</p>
                <ul>
                  <li>[Cita 1]</li>
                  <li>[Cita 2]</li>
                  <li>[Cita 3]</li>
                </ul>
              </div>
              
              <div class="empathy-quadrant">
                <h4>🎭 HACE (Does)</h4>
                <p>¿Qué acciones observamos? Comportamientos observables</p>
                <ul>
                  <li>[Acción 1]</li>
                  <li>[Acción 2]</li>
                  <li>[Acción 3]</li>
                </ul>
              </div>
              
              <div class="empathy-quadrant">
                <h4>🧠 PIENSA (Thinks)</h4>
                <p>¿Qué piensa el usuario? Pensamientos que no expresa abiertamente</p>
                <ul>
                  <li>[Pensamiento 1]</li>
                  <li>[Pensamiento 2]</li>
                  <li>[Pensamiento 3]</li>
                </ul>
              </div>
              
              <div class="empathy-quadrant">
                <h4>❤️ SIENTE (Feels)</h4>
                <p>¿Qué emociones experimenta? Estados emocionales</p>
                <ul>
                  <li>[Emoción 1]</li>
                  <li>[Emoción 2]</li>
                  <li>[Emoción 3]</li>
                </ul>
              </div>
            </div>
            
            <div class="empathy-bottom">
              <div class="empathy-section pains">
                <h4>😣 DOLORES (Pains)</h4>
                <p>Frustraciones, miedos, obstáculos, preocupaciones</p>
                <ul>
                  <li>[Dolor 1]</li>
                  <li>[Dolor 2]</li>
                  <li>[Dolor 3]</li>
                </ul>
              </div>
              
              <div class="empathy-section gains">
                <h4>🎯 GANANCIAS (Gains)</h4>
                <p>Necesidades, deseos, medidas de éxito, objetivos</p>
                <ul>
                  <li>[Ganancia 1]</li>
                  <li>[Ganancia 2]</li>
                  <li>[Ganancia 3]</li>
                </ul>
              </div>
            </div>
            
            <div class="empathy-note">
              <p><strong>💡 Cómo usar este mapa:</strong></p>
              <ul>
                <li>Completa cada sección basándote en entrevistas, observación y datos reales</li>
                <li>Usa este mapa para crear User Personas más precisas</li>
                <li>Identifica oportunidades de diseño en las brechas entre lo que dice y lo que hace</li>
                <li>Los dolores y ganancias ayudan a definir el problema (fase Definir del Design Thinking)</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "user-persona",
        order: 4,
        name: "User Persona",
        description: "Representación arquetípica de usuarios basada en datos reales",
        when: "Después del Empathy Map, para crear perfiles de usuario estructurados",
        how: "Crea un perfil semificticio basado en entrevistas y datos reales",
        example: {
          name: "María González",
          role: "Analista de ventanilla",
          age: 32,
          goals: "Procesar créditos de manera eficiente y ayudar a más clientes",
          painPoints: "Sistema lento, falta de información de productos disponibles",
          behaviors: "Usa el sistema 6 horas al día, prefiere procesos rápidos"
        },
        template: `
          <div class="persona-template">
            <div class="persona-header">
              <h3>[Nombre del Persona]</h3>
              <p><strong>Rol:</strong> [Rol/Posición]</p>
              <p><strong>Edad:</strong> [Rango de edad]</p>
            </div>
            <div class="persona-section">
              <h4>Objetivos (Goals)</h4>
              <ul>
                <li>[Objetivo 1]</li>
                <li>[Objetivo 2]</li>
                <li>[Objetivo 3]</li>
              </ul>
            </div>
            <div class="persona-section">
              <h4>Puntos de Dolor (Pain Points)</h4>
              <ul>
                <li>[Dolor 1]</li>
                <li>[Dolor 2]</li>
                <li>[Dolor 3]</li>
              </ul>
            </div>
            <div class="persona-section">
              <h4>Comportamientos</h4>
              <ul>
                <li>[Comportamiento 1]</li>
                <li>[Comportamiento 2]</li>
              </ul>
            </div>
            <div class="persona-section">
              <h4>Frustraciones</h4>
              <ul>
                <li>[Frustración 1]</li>
                <li>[Frustración 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "user-journey",
        order: 5,
        name: "User Journey",
        description: "Mapea la experiencia del usuario a través de todas las fases",
        when: "Después de definir User Personas, para entender el flujo completo",
        how: "Crea un diagrama con fases personalizadas según tu producto y documenta acciones, pensamientos, emociones y touchpoints. Las fases NO son fijas, adáptalas a tu contexto.",
        example: {
          note: "Las fases son flexibles. Aquí ejemplos según el tipo de producto:",
          commonPhases: {
            title: "Framework común (e-commerce, apps):",
            phases: ["Conciencia", "Consideración", "Decisión", "Uso", "Lealtad"]
          },
          b2bPhases: {
            title: "Productos B2B:",
            phases: ["Descubrimiento", "Evaluación", "Prueba", "Compra", "Implementación", "Renovación"]
          },
          saasPhases: {
            title: "SaaS:",
            phases: ["Descubrimiento", "Prueba gratuita", "Conversión", "Onboarding", "Uso", "Expansión"]
          },
          mobileAppPhases: {
            title: "Apps móviles:",
            phases: ["Descarga", "Primer uso", "Activación", "Uso regular", "Compartir"]
          }
        },
        template: `
          <div class="journey-template">
            <div class="journey-note">
              <p><strong>💡 Importante:</strong> Las fases NO son fijas. Debes adaptarlas según el flujo real de tus usuarios y el tipo de producto.</p>
              <p><strong>Ejemplos de fases según contexto:</strong></p>
              <ul>
                <li><strong>Framework común:</strong> Conciencia → Consideración → Decisión → Uso → Lealtad</li>
                <li><strong>B2B:</strong> Descubrimiento → Evaluación → Prueba → Compra → Implementación → Renovación</li>
                <li><strong>SaaS:</strong> Descubrimiento → Prueba gratuita → Conversión → Onboarding → Uso → Expansión</li>
                <li><strong>Apps móviles:</strong> Descarga → Primer uso → Activación → Uso regular → Compartir</li>
                <li><strong>E-commerce:</strong> Búsqueda → Comparación → Selección → Compra → Entrega → Post-compra</li>
              </ul>
            </div>
            <table class="journey-table">
              <thead>
                <tr>
                  <th>Fase (Personaliza según tu producto)</th>
                  <th>Acciones</th>
                  <th>Pensamientos</th>
                  <th>Emociones</th>
                  <th>Touchpoints</th>
                  <th>Pain Points</th>
                  <th>Oportunidades</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>[Fase 1: Ej. Conciencia/Descubrimiento]</td>
                  <td>[Qué hace el usuario]</td>
                  <td>[Qué piensa]</td>
                  <td>[Cómo se siente]</td>
                  <td>[Dónde interactúa]</td>
                  <td>[Problemas]</td>
                  <td>[Mejoras posibles]</td>
                </tr>
                <tr>
                  <td>[Fase 2: Ej. Consideración/Evaluación]</td>
                  <td>[Qué hace el usuario]</td>
                  <td>[Qué piensa]</td>
                  <td>[Cómo se siente]</td>
                  <td>[Dónde interactúa]</td>
                  <td>[Problemas]</td>
                  <td>[Mejoras posibles]</td>
                </tr>
                <tr>
                  <td>[Fase 3: Ej. Decisión/Compra]</td>
                  <td>[Qué hace el usuario]</td>
                  <td>[Qué piensa]</td>
                  <td>[Cómo se siente]</td>
                  <td>[Dónde interactúa]</td>
                  <td>[Problemas]</td>
                  <td>[Mejoras posibles]</td>
                </tr>
                <tr>
                  <td>[Fase 4: Ej. Uso/Onboarding]</td>
                  <td>[Qué hace el usuario]</td>
                  <td>[Qué piensa]</td>
                  <td>[Cómo se siente]</td>
                  <td>[Dónde interactúa]</td>
                  <td>[Problemas]</td>
                  <td>[Mejoras posibles]</td>
                </tr>
                <tr>
                  <td>[Fase 5: Ej. Lealtad/Expansión]</td>
                  <td>[Qué hace el usuario]</td>
                  <td>[Qué piensa]</td>
                  <td>[Cómo se siente]</td>
                  <td>[Dónde interactúa]</td>
                  <td>[Problemas]</td>
                  <td>[Mejoras posibles]</td>
                </tr>
              </tbody>
            </table>
            <p class="template-note"><strong>Nota:</strong> Agrega o elimina filas según las fases que definas para tu producto específico.</p>
          </div>
        `
      },
      {
        id: "user-story-map",
        order: 6,
        name: "User Story Map",
        description: "Organiza User Stories en un mapa bidimensional por flujo y prioridad",
        when: "Después del User Journey, para organizar las historias de usuario",
        how: "Crea tarjetas azules para actividades de alto nivel (backbone) y amarillas para User Stories detalladas",
        example: {
          backbone: "Ofrecer siempre el producto 319 a mujeres empleadas del Fonacot",
          stories: [
            "Identificar el género del trabajador Fonacot",
            "Habilitar el producto 319 cuando esté activo",
            "Mostrar en pantalla de simulación"
          ],
          releases: {
            release1: ["Quitar validación", "Identificar género"],
            release2: ["Habilitar producto", "Mostrar en pantalla"]
          }
        },
        template: `
          <div class="story-map-template">
            <div class="backbone-section">
              <h4>Backbone (Actividades de Alto Nivel)</h4>
              <div class="backbone-cards">
                <div class="backbone-card">[Actividad 1]</div>
                <div class="backbone-card">[Actividad 2]</div>
                <div class="backbone-card">[Actividad 3]</div>
              </div>
            </div>
            <div class="releases-section">
              <h4>Release 1 (MVP)</h4>
              <div class="story-cards">
                <div class="story-card">[User Story 1]</div>
                <div class="story-card">[User Story 2]</div>
                <div class="story-card">[User Story 3]</div>
              </div>
            </div>
            <div class="releases-section">
              <h4>Release 2</h4>
              <div class="story-cards">
                <div class="story-card">[User Story 4]</div>
                <div class="story-card">[User Story 5]</div>
              </div>
            </div>
            <p class="template-note"><strong>Nota:</strong> Las tarjetas azules van arriba (backbone), las amarillas van abajo organizadas por releases</p>
          </div>
        `
      },
      {
        id: "brd",
        order: 7,
        name: "BRD (Business Requirements Document)",
        description: "Documento estratégico que define el valor de negocio",
        when: "Antes del PRD, para definir el por qué y qué valor aporta",
        how: "Enfócate en objetivos de negocio, valor, alcance y métricas de éxito",
        example: {
          objective: "Aumentar la conversión de créditos otorgados a mujeres en un 30%",
          businessValue: "Mejorar inclusión financiera y cumplir objetivos de diversidad",
          scope: "Módulo de Originación - Productos 319 y 350",
          kpis: "Tasa de conversión, número de créditos otorgados a mujeres",
          risks: "Resistencia al cambio, problemas técnicos de integración"
        },
        template: `
          <div class="brd-template">
            <h3>Business Requirements Document (BRD)</h3>
            
            <div class="brd-section">
              <h4>1. Objetivo de Negocio</h4>
              <p><strong>¿Por qué hacemos esto?</strong></p>
              <p>[Descripción del objetivo de negocio]</p>
            </div>
            
            <div class="brd-section">
              <h4>2. Valor de Negocio</h4>
              <p><strong>¿Qué valor aporta?</strong></p>
              <ul>
                <li>[Valor 1]</li>
                <li>[Valor 2]</li>
                <li>[Valor 3]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>3. Alcance del Proyecto</h4>
              <p><strong>¿Qué está incluido y qué no?</strong></p>
              <ul>
                <li><strong>Incluido:</strong> [Scope in]</li>
                <li><strong>No incluido:</strong> [Scope out]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>4. Problema a Resolver</h4>
              <p>[Descripción del problema]</p>
            </div>
            
            <div class="brd-section">
              <h4>5. KPIs y Métricas de Éxito</h4>
              <ul>
                <li><strong>KPI 1:</strong> [Métrica] - [Valor objetivo]</li>
                <li><strong>KPI 2:</strong> [Métrica] - [Valor objetivo]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>6. Riesgos</h4>
              <ul>
                <li><strong>Riesgo 1:</strong> [Descripción] - [Mitigación]</li>
                <li><strong>Riesgo 2:</strong> [Descripción] - [Mitigación]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>7. Impacto Financiero</h4>
              <p>[Estimación de impacto financiero]</p>
            </div>
          </div>
        `
      },
      {
        id: "prd",
        order: 8,
        name: "PRD (Product Requirements Document)",
        description: "Documento táctico que define qué y cómo se construirá",
        when: "Después del BRD, para definir los requisitos técnicos y funcionales",
        how: "Enfócate en funcionalidades, User Stories, criterios de aceptación y diseño",
        example: {
          feature: "Sistema de oferta automática de productos a mujeres empleadas",
          userStories: [
            "Como analista, quiero que el sistema identifique automáticamente el género para ofrecer productos relevantes",
            "Como analista, quiero ver productos 319 y 350 habilitados para mujeres"
          ],
          acceptanceCriteria: [
            "Given: Usuario es mujer empleada Fonacot",
            "When: Se accede al módulo de Originación",
            "Then: Se muestran productos 319 y 350 si están activos"
          ]
        },
        template: `
          <div class="prd-template">
            <h3>Product Requirements Document (PRD)</h3>
            
            <div class="prd-section">
              <h4>1. Resumen Ejecutivo</h4>
              <p>[Resumen breve del producto/feature]</p>
            </div>
            
            <div class="prd-section">
              <h4>2. Objetivos</h4>
              <ul>
                <li>[Objetivo 1]</li>
                <li>[Objetivo 2]</li>
              </ul>
            </div>
            
            <div class="prd-section">
              <h4>3. User Stories</h4>
              <div class="user-story-item">
                <p><strong>Como [rol], quiero [acción] para [beneficio]</strong></p>
                <p><strong>Criterios de Aceptación:</strong></p>
                <ul>
                  <li>Given: [Contexto]</li>
                  <li>When: [Acción]</li>
                  <li>Then: [Resultado esperado]</li>
                </ul>
              </div>
            </div>
            
            <div class="prd-section">
              <h4>4. Flujos de Usuario</h4>
              <p>[Descripción o diagrama del flujo]</p>
            </div>
            
            <div class="prd-section">
              <h4>5. Requisitos Funcionales</h4>
              <ul>
                <li>RF-1: [Requisito funcional]</li>
                <li>RF-2: [Requisito funcional]</li>
              </ul>
            </div>
            
            <div class="prd-section">
              <h4>6. Requisitos No Funcionales</h4>
              <ul>
                <li>RNF-1: [Requisito no funcional - performance, seguridad, etc.]</li>
                <li>RNF-2: [Requisito no funcional]</li>
              </ul>
            </div>
            
            <div class="prd-section">
              <h4>7. Diseño UX/UI</h4>
              <p>[Referencias a diseños, wireframes, mockups]</p>
            </div>
            
            <div class="prd-section">
              <h4>8. Dependencias</h4>
              <ul>
                <li>[Dependencia 1]</li>
                <li>[Dependencia 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "user-story",
        order: 9,
        name: "User Story (US)",
        description: "Formato estándar para describir funcionalidades desde la perspectiva del usuario",
        when: "Durante la refinación del backlog, para cada feature",
        how: "Usa el formato 'Como [rol], quiero [acción] para [beneficio]' y criterios INVEST",
        example: {
          story: "Como analista de ventanilla, quiero que el sistema identifique automáticamente el género del trabajador Fonacot para ofrecer productos relevantes sin validaciones manuales",
          acceptanceCriteria: [
            "Given: El trabajador es empleado de Fonacot",
            "And: El género está registrado en el sistema",
            "When: Se accede al módulo de Originación",
            "Then: El sistema identifica automáticamente el género",
            "And: Se muestran los productos correspondientes (319 para mujeres)"
          ],
          invest: {
            independent: "Puede desarrollarse independientemente",
            negotiable: "Los detalles pueden negociarse",
            valuable: "Entrega valor al usuario y negocio",
            estimable: "Puede estimarse (8 story points)",
            small: "Puede completarse en un sprint",
            testable: "Tiene criterios de aceptación claros"
          }
        },
        template: `
          <div class="user-story-template">
            <div class="story-header">
              <h3>User Story</h3>
              <p class="story-format"><strong>Como [rol], quiero [acción] para [beneficio]</strong></p>
            </div>
            
            <div class="story-section">
              <h4>Descripción</h4>
              <p>[Descripción detallada de la historia]</p>
            </div>
            
            <div class="story-section">
              <h4>Criterios de Aceptación (Given/When/Then)</h4>
              <ul>
                <li><strong>Given:</strong> [Contexto inicial]</li>
                <li><strong>And:</strong> [Contexto adicional]</li>
                <li><strong>When:</strong> [Acción que realiza el usuario]</li>
                <li><strong>Then:</strong> [Resultado esperado]</li>
                <li><strong>And:</strong> [Resultado adicional]</li>
              </ul>
            </div>
            
            <div class="story-section">
              <h4>INVEST Checklist</h4>
              <ul>
                <li><strong>I</strong>ndependent: [¿Es independiente?]</li>
                <li><strong>N</strong>egotiable: [¿Es negociable?]</li>
                <li><strong>V</strong>aluable: [¿Entrega valor?]</li>
                <li><strong>E</strong>stimable: [¿Puede estimarse?]</li>
                <li><strong>S</strong>mall: [¿Es pequeña?]</li>
                <li><strong>T</strong>estable: [¿Es testeable?]</li>
              </ul>
            </div>
            
            <div class="story-section">
              <h4>Diseño/Referencias</h4>
              <p>[Links a diseños, mockups, referencias]</p>
            </div>
            
            <div class="story-section">
              <h4>Notas Técnicas</h4>
              <p>[Notas para el equipo de desarrollo]</p>
            </div>
          </div>
        `
      },
      {
        id: "aarrr",
        order: 10,
        name: "AARRR Metrics Framework",
        description: "Framework de métricas de crecimiento del producto",
        when: "Durante la planificación y después del lanzamiento, para medir el éxito",
        how: "Define métricas específicas para cada etapa del funnel",
        example: {
          acquisition: {
            metrics: "Tráfico web: 10,000 visitas/mes, CTR: 2.5%, CPA: $50",
            tools: "Google Analytics, Facebook Ads"
          },
          activation: {
            metrics: "Tasa de registro: 25%, Tiempo en plataforma: 5 min promedio",
            tools: "Mixpanel, Hotjar"
          },
          retention: {
            metrics: "DAU: 1,000, MAU: 5,000, Churn rate: 5% mensual",
            tools: "Amplitude, cohort analysis"
          }
        },
        template: `
          <div class="aarrr-template">
            <h3>AARRR Metrics Framework</h3>
            
            <div class="aarrr-stage">
              <h4>1. Acquisition (Adquisición)</h4>
              <p><strong>Qué mide:</strong> Cómo los usuarios encuentran tu producto</p>
              <p><strong>Métricas:</strong></p>
              <ul>
                <li>Tráfico web: [valor]</li>
                <li>CTR (Click Through Rate): [valor]</li>
                <li>Costo por adquisición (CPA): [valor]</li>
                <li>Nuevos leads: [valor]</li>
              </ul>
              <p><strong>Herramientas:</strong> [Google Analytics, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>2. Activation (Activación)</h4>
              <p><strong>Qué mide:</strong> Si los usuarios tienen una primera experiencia exitosa</p>
              <p><strong>Métricas:</strong></p>
              <ul>
                <li>Tasa de conversión de registro: [valor]</li>
                <li>Tiempo en la plataforma: [valor]</li>
                <li>Uso de funcionalidad clave por primera vez: [valor]</li>
              </ul>
              <p><strong>Herramientas:</strong> [Mixpanel, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>3. Retention (Retención)</h4>
              <p><strong>Qué mide:</strong> Si los usuarios regresan y siguen usando el producto</p>
              <p><strong>Métricas:</strong></p>
              <ul>
                <li>DAU/MAU: [valor]</li>
                <li>Tasa de abandono (Churn rate): [valor]</li>
                <li>Frecuencia de uso: [valor]</li>
              </ul>
              <p><strong>Herramientas:</strong> [Amplitude, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>4. Referral (Referencia)</h4>
              <p><strong>Qué mide:</strong> Si los usuarios recomiendan el producto</p>
              <p><strong>Métricas:</strong></p>
              <ul>
                <li>Net Promoter Score (NPS): [valor]</li>
                <li>Invitaciones enviadas: [valor]</li>
                <li>Coeficiente viral: [valor]</li>
              </ul>
              <p><strong>Herramientas:</strong> [Survey tools, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>5. Revenue (Ingresos)</h4>
              <p><strong>Qué mide:</strong> Cómo el producto genera ingresos</p>
              <p><strong>Métricas:</strong></p>
              <ul>
                <li>Customer Lifetime Value (CLV): [valor]</li>
                <li>ARPU (Ingreso promedio por usuario): [valor]</li>
                <li>MRR (Ingresos recurrentes mensuales): [valor]</li>
              </ul>
              <p><strong>Herramientas:</strong> [Billing systems, etc.]</p>
            </div>
          </div>
        `
      },
      {
        id: "sprint-report",
        order: 11,
        name: "Sprint Report",
        description: "Reporte de resultados y métricas del sprint",
        when: "Al final de cada sprint, para comunicar resultados",
        how: "Incluye lo completado, métricas, bloqueadores y próximos pasos",
        example: {
          sprint: "Sprint 15 - 2 semanas",
          completed: ["US-123: Identificar género trabajador", "US-124: Habilitar producto 319"],
          metrics: {
            velocity: 23,
            burndown: "Completado a tiempo",
            cycleTime: "3.5 días promedio"
          },
          blockers: ["Esperando aprobación de diseño"],
          nextSprint: "Continuar con Release 1"
        },
        template: `
          <div class="sprint-report-template">
            <h3>Sprint Report - [Número de Sprint]</h3>
            
            <div class="report-section">
              <h4>Información del Sprint</h4>
              <ul>
                <li><strong>Duración:</strong> [X semanas]</li>
                <li><strong>Fecha inicio:</strong> [Fecha]</li>
                <li><strong>Fecha fin:</strong> [Fecha]</li>
                <li><strong>Objetivo del Sprint:</strong> [Objetivo]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Completado</h4>
              <ul>
                <li>[User Story 1] - [Estado]</li>
                <li>[User Story 2] - [Estado]</li>
                <li>[User Story 3] - [Estado]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Métricas</h4>
              <ul>
                <li><strong>Velocity:</strong> [X story points]</li>
                <li><strong>Burndown:</strong> [Estado]</li>
                <li><strong>Cycle Time:</strong> [X días promedio]</li>
                <li><strong>Throughput:</strong> [X items completados]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Bloqueadores e Impedimentos</h4>
              <ul>
                <li>[Bloqueador 1] - [Resolución]</li>
                <li>[Bloqueador 2] - [Resolución]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Próximos Pasos</h4>
              <ul>
                <li>[Acción 1]</li>
                <li>[Acción 2]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Lecciones Aprendidas</h4>
              <ul>
                <li>[Lección 1]</li>
                <li>[Lección 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "poc",
        order: 12,
        name: "POC (Proof of Concept)",
        description: "Prueba de viabilidad técnica de una idea o concepto",
        when: "Antes del MVP, para validar si algo es técnicamente posible",
        how: "Crea un prototipo técnico desechable que pruebe la viabilidad de la idea principal",
        example: {
          objective: "Probar si podemos integrar reconocimiento facial para identificación de usuarios",
          scope: "Solo la funcionalidad core, sin UI completa",
          duration: "2-4 semanas",
          successCriteria: "Sistema identifica correctamente al 90% de usuarios en menos de 3 segundos",
          risks: "Precisión del algoritmo, tiempo de respuesta"
        },
        template: `
          <div class="poc-template">
            <h3>POC (Proof of Concept)</h3>
            
            <div class="poc-section">
              <h4>1. Objetivo del POC</h4>
              <p><strong>Pregunta clave:</strong> ¿Podemos construirlo técnicamente?</p>
              <p>[Descripción del objetivo técnico a probar]</p>
            </div>
            
            <div class="poc-section">
              <h4>2. Alcance</h4>
              <ul>
                <li><strong>Incluido:</strong> [Funcionalidad core a probar]</li>
                <li><strong>No incluido:</strong> [UI completa, integraciones secundarias, etc.]</li>
              </ul>
            </div>
            
            <div class="poc-section">
              <h4>3. Duración Estimada</h4>
              <p>[X semanas/meses]</p>
            </div>
            
            <div class="poc-section">
              <h4>4. Criterios de Éxito</h4>
              <ul>
                <li>[Criterio 1: Métrica específica]</li>
                <li>[Criterio 2: Comportamiento esperado]</li>
                <li>[Criterio 3: Performance mínima]</li>
              </ul>
            </div>
            
            <div class="poc-section">
              <h4>5. Riesgos Técnicos</h4>
              <ul>
                <li><strong>Riesgo 1:</strong> [Descripción]</li>
                <li><strong>Riesgo 2:</strong> [Descripción]</li>
              </ul>
            </div>
            
            <div class="poc-section">
              <h4>6. Resultado Esperado</h4>
              <p><strong>Si es exitoso:</strong> Proceder con MVP</p>
              <p><strong>Si falla:</strong> [Alternativas o pivote]</p>
            </div>
            
            <div class="poc-section">
              <h4>7. Recursos Necesarios</h4>
              <ul>
                <li>Desarrollador(es): [X personas]</li>
                <li>Herramientas: [Lista de herramientas]</li>
                <li>Datos/APIs: [Requisitos]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "mvp",
        order: 13,
        name: "MVP (Minimum Viable Product)",
        description: "Producto mínimo funcional que entrega valor y genera feedback",
        when: "Después del POC exitoso, para lanzar la primera versión al mercado",
        how: "Define las funcionalidades mínimas necesarias para entregar valor y obtener feedback de usuarios reales",
        example: {
          goal: "Permitir que usuarios se registren y soliciten su primer crédito en menos de 5 minutos",
          features: [
            "Registro básico (email, nombre, teléfono)",
            "Solicitud de crédito simplificada",
            "Notificación de aprobación/rechazo"
          ],
          notIncluded: [
            "Dashboard completo",
            "Historial de transacciones",
            "Múltiples métodos de pago"
          ],
          successMetrics: "50 usuarios registrados, 20 solicitudes completadas, 70% tasa de completitud"
        },
        template: `
          <div class="mvp-template">
            <h3>MVP (Minimum Viable Product)</h3>
            
            <div class="mvp-section">
              <h4>1. Objetivo del MVP</h4>
              <p><strong>Pregunta clave:</strong> ¿Lo usarán los clientes?</p>
              <p>[Descripción del valor mínimo a entregar]</p>
            </div>
            
            <div class="mvp-section">
              <h4>2. Funcionalidades Core (Must Have)</h4>
              <ul>
                <li>[Feature 1: Descripción breve]</li>
                <li>[Feature 2: Descripción breve]</li>
                <li>[Feature 3: Descripción breve]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>3. Funcionalidades NO Incluidas (Nice to Have)</h4>
              <ul>
                <li>[Feature que se pospone]</li>
                <li>[Feature que se pospone]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>4. Métricas de Éxito</h4>
              <ul>
                <li><strong>Métrica 1:</strong> [Valor objetivo]</li>
                <li><strong>Métrica 2:</strong> [Valor objetivo]</li>
                <li><strong>Métrica 3:</strong> [Valor objetivo]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>5. Timeline</h4>
              <ul>
                <li><strong>Inicio:</strong> [Fecha]</li>
                <li><strong>Lanzamiento:</strong> [Fecha]</li>
                <li><strong>Duración:</strong> [X semanas/meses]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>6. Feedback a Recopilar</h4>
              <ul>
                <li>[Tipo de feedback 1]</li>
                <li>[Tipo de feedback 2]</li>
                <li>[Tipo de feedback 3]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>7. Criterios de Go/No-Go</h4>
              <p><strong>Go (Continuar):</strong> [Condiciones]</p>
              <p><strong>No-Go (Pivotar):</strong> [Condiciones]</p>
            </div>
          </div>
        `
      },
      {
        id: "figma-design",
        order: 14,
        name: "Diseño con Figma",
        description: "Guía para crear diseños de producto usando Figma",
        when: "Después de definir User Stories, antes del desarrollo",
        how: "Usa Figma para crear wireframes, mockups y prototipos interactivos",
        example: {
          workflow: [
            "1. Crear wireframes de baja fidelidad",
            "2. Iterar con stakeholders",
            "3. Crear mockups de alta fidelidad",
            "4. Agregar interacciones en prototipo",
            "5. Compartir con equipo de desarrollo"
          ],
          components: "Sistema de diseño, componentes reutilizables, estilos consistentes",
          collaboration: "Comentarios en tiempo real, versionado, handoff a desarrollo"
        },
        template: `
          <div class="figma-template">
            <h3>Guía de Diseño con Figma</h3>
            
            <div class="figma-section">
              <h4>1. Setup del Proyecto</h4>
              <ul>
                <li>Crear archivo en Figma</li>
                <li>Configurar frames para diferentes dispositivos (Desktop, Tablet, Mobile)</li>
                <li>Establecer grid system y constraints</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>2. Wireframes (Baja Fidelidad)</h4>
              <ul>
                <li>Crear estructura básica sin colores ni detalles</li>
                <li>Enfocarse en layout y jerarquía de información</li>
                <li>Usar componentes básicos (rectangles, text)</li>
                <li>Iterar rápidamente con feedback</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>3. Mockups (Alta Fidelidad)</h4>
              <ul>
                <li>Aplicar sistema de diseño (colores, tipografía, espaciado)</li>
                <li>Agregar iconos y elementos visuales</li>
                <li>Crear componentes reutilizables</li>
                <li>Mantener consistencia visual</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>4. Prototipo Interactivo</h4>
              <ul>
                <li>Conectar frames con interacciones</li>
                <li>Definir transiciones y animaciones</li>
                <li>Simular flujos de usuario completos</li>
                <li>Probar con usuarios antes del desarrollo</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>5. Handoff a Desarrollo</h4>
              <ul>
                <li>Exportar assets necesarios</li>
                <li>Documentar especificaciones (spacing, colors, fonts)</li>
                <li>Compartir link del diseño</li>
                <li>Usar Figma Dev Mode para CSS/medidas</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>6. Mejores Prácticas</h4>
              <ul>
                <li>Usar Auto Layout para componentes responsivos</li>
                <li>Crear un Design System con componentes maestros</li>
                <li>Nombrar layers de manera clara y organizada</li>
                <li>Usar variables para colores y espaciado</li>
                <li>Mantener versiones organizadas con branches</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>7. Herramientas Complementarias</h4>
              <ul>
                <li><strong>Figma Jam:</strong> Para brainstorming y user journey mapping</li>
                <li><strong>Plugins útiles:</strong> Content Reel, Unsplash, Iconify</li>
                <li><strong>Integraciones:</strong> Jira, Slack, Notion</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "ai-design",
        order: 15,
        name: "Diseño con IA",
        description: "Usar herramientas de IA para acelerar el proceso de diseño",
        when: "Durante la fase de ideación y creación de wireframes iniciales",
        how: "Usa herramientas de IA generativa para crear diseños, generar ideas y acelerar iteraciones",
        example: {
          tools: [
            "Midjourney/DALL-E: Generar imágenes y conceptos visuales",
            "Uizard: Generar wireframes desde texto",
            "Galileo AI: Crear UI designs desde descripciones",
            "Figma AI plugins: Auto-generar componentes"
          ],
          useCases: [
            "Generar moodboards y conceptos visuales",
            "Crear wireframes rápidos desde user stories",
            "Generar variaciones de diseño",
            "Crear iconos e ilustraciones"
          ]
        },
        template: `
          <div class="ai-design-template">
            <h3>Guía de Diseño con IA</h3>
            
            <div class="ai-section">
              <h4>1. Herramientas de IA para Diseño</h4>
              <ul>
                <li><strong>Midjourney / DALL-E:</strong> Generar imágenes y conceptos visuales</li>
                <li><strong>Uizard:</strong> Generar wireframes desde descripciones de texto</li>
                <li><strong>Galileo AI:</strong> Crear UI designs completos desde prompts</li>
                <li><strong>Figma AI Plugins:</strong> Magician, AI Image Generator, etc.</li>
                <li><strong>ChatGPT / Claude:</strong> Generar copy, user flows, ideas de diseño</li>
              </ul>
            </div>
            
            <div class="ai-section">
              <h4>2. Proceso de Diseño con IA</h4>
              <ol>
                <li><strong>Ideación:</strong> Usa ChatGPT para generar ideas de diseño basadas en user stories</li>
                <li><strong>Moodboard:</strong> Genera imágenes conceptuales con Midjourney usando prompts descriptivos</li>
                <li><strong>Wireframes:</strong> Usa Uizard o Galileo AI para crear wireframes desde descripciones</li>
                <li><strong>Refinamiento:</strong> Importa a Figma y refina con diseño manual</li>
                <li><strong>Variaciones:</strong> Usa IA para generar múltiples variaciones rápidamente</li>
              </ol>
            </div>
            
            <div class="ai-section">
              <h4>3. Prompts Efectivos para Diseño</h4>
              <div class="prompt-examples">
                <p><strong>Para Wireframes:</strong></p>
                <p>"Crea un wireframe de una app móvil de banca con: pantalla de login, dashboard principal con balance, lista de transacciones recientes, botón de transferencia"</p>
                
                <p><strong>Para Conceptos Visuales:</strong></p>
                <p>"Diseño moderno y minimalista de una app fintech, colores azul y blanco, estilo iOS, alta calidad, UI/UX design"</p>
                
                <p><strong>Para Iconos:</strong></p>
                <p>"Icono de tarjeta de crédito, estilo flat design, color azul #3B82F6, fondo transparente"</p>
              </div>
            </div>
            
            <div class="ai-section">
              <h4>4. Mejores Prácticas</h4>
              <ul>
                <li>Usa IA para acelerar, no reemplazar el proceso de diseño</li>
                <li>Siempre revisa y refina outputs de IA</li>
                <li>Combina múltiples herramientas según necesidad</li>
                <li>Mantén consistencia con tu design system</li>
                <li>Valida con usuarios reales, no solo confíes en IA</li>
              </ul>
            </div>
            
            <div class="ai-section">
              <h4>5. Limitaciones a Considerar</h4>
              <ul>
                <li>IA puede generar diseños genéricos sin contexto de negocio</li>
                <li>Necesita refinamiento manual para detalles específicos</li>
                <li>Puede no entender completamente las necesidades del usuario</li>
                <li>Requiere validación humana y testing</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "roadmap",
        order: 16,
        name: "Roadmap de Producto",
        description: "Plan estratégico visual del futuro del producto",
        when: "Después de definir visión y objetivos, para comunicar el plan a largo plazo",
        how: "Crea un roadmap visual con épicas, features y timeline organizados por quarters o releases",
        example: {
          q1: ["Feature: Autenticación mejorada", "Feature: Dashboard básico"],
          q2: ["Feature: Notificaciones push", "Feature: Historial de transacciones"],
          q3: ["Feature: Múltiples métodos de pago", "Feature: Análisis y reportes"],
          themes: ["Seguridad", "Experiencia de usuario", "Monetización"]
        },
        template: `
          <div class="roadmap-template">
            <h3>Product Roadmap</h3>
            
            <div class="roadmap-section">
              <h4>1. Visión del Producto</h4>
              <p>[Visión a 1-5 años]</p>
            </div>
            
            <div class="roadmap-section">
              <h4>2. Objetivos Estratégicos</h4>
              <ul>
                <li>[Objetivo 1]</li>
                <li>[Objetivo 2]</li>
                <li>[Objetivo 3]</li>
              </ul>
            </div>
            
            <div class="roadmap-section">
              <h4>3. Timeline por Quarters/Releases</h4>
              <div class="timeline-grid">
                <div class="timeline-item">
                  <h5>Q1 [Año]</h5>
                  <ul>
                    <li>[Épica/Feature 1]</li>
                    <li>[Épica/Feature 2]</li>
                  </ul>
                </div>
                <div class="timeline-item">
                  <h5>Q2 [Año]</h5>
                  <ul>
                    <li>[Épica/Feature 1]</li>
                    <li>[Épica/Feature 2]</li>
                  </ul>
                </div>
                <div class="timeline-item">
                  <h5>Q3 [Año]</h5>
                  <ul>
                    <li>[Épica/Feature 1]</li>
                    <li>[Épica/Feature 2]</li>
                  </ul>
                </div>
                <div class="timeline-item">
                  <h5>Q4 [Año]</h5>
                  <ul>
                    <li>[Épica/Feature 1]</li>
                    <li>[Épica/Feature 2]</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div class="roadmap-section">
              <h4>4. Temas Estratégicos</h4>
              <ul>
                <li><strong>Tema 1:</strong> [Descripción]</li>
                <li><strong>Tema 2:</strong> [Descripción]</li>
              </ul>
            </div>
            
            <div class="roadmap-section">
              <h4>5. Métricas de Éxito por Quarter</h4>
              <ul>
                <li><strong>Q1:</strong> [KPI objetivo]</li>
                <li><strong>Q2:</strong> [KPI objetivo]</li>
              </ul>
            </div>
            
            <div class="roadmap-section">
              <h4>6. Dependencias y Riesgos</h4>
              <ul>
                <li>[Dependencia/Riesgo 1]</li>
                <li>[Dependencia/Riesgo 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "release-plan",
        order: 17,
        name: "Release Plan",
        description: "Plan detallado para un release específico",
        when: "Antes de cada release, para planificar features, timeline y recursos",
        how: "Define scope, timeline, recursos, criterios de éxito y plan de lanzamiento",
        example: {
          release: "Release 1.0 - MVP",
          features: ["Registro de usuarios", "Solicitud de crédito básica"],
          timeline: "6 semanas",
          team: "2 desarrolladores, 1 diseñador, 1 QA",
          launchDate: "15 de marzo 2024"
        },
        template: `
          <div class="release-plan-template">
            <h3>Release Plan - [Nombre del Release]</h3>
            
            <div class="release-section">
              <h4>1. Información del Release</h4>
              <ul>
                <li><strong>Versión:</strong> [X.Y.Z]</li>
                <li><strong>Nombre:</strong> [Nombre descriptivo]</li>
                <li><strong>Fecha de lanzamiento objetivo:</strong> [Fecha]</li>
                <li><strong>Duración:</strong> [X semanas]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>2. Objetivos del Release</h4>
              <ul>
                <li>[Objetivo 1]</li>
                <li>[Objetivo 2]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>3. Features Incluidas</h4>
              <ul>
                <li><strong>Feature 1:</strong> [Descripción] - [Story points]</li>
                <li><strong>Feature 2:</strong> [Descripción] - [Story points]</li>
                <li><strong>Feature 3:</strong> [Descripción] - [Story points]</li>
              </ul>
              <p><strong>Total Story Points:</strong> [X]</p>
            </div>
            
            <div class="release-section">
              <h4>4. Timeline</h4>
              <ul>
                <li><strong>Sprint 1:</strong> [Features] - [Fechas]</li>
                <li><strong>Sprint 2:</strong> [Features] - [Fechas]</li>
                <li><strong>QA/UAT:</strong> [Fechas]</li>
                <li><strong>Lanzamiento:</strong> [Fecha]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>5. Equipo y Recursos</h4>
              <ul>
                <li>Desarrolladores: [X personas]</li>
                <li>Diseñadores: [X personas]</li>
                <li>QA: [X personas]</li>
                <li>Otros recursos: [Especificar]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>6. Criterios de Éxito</h4>
              <ul>
                <li>[Criterio 1 con métrica]</li>
                <li>[Criterio 2 con métrica]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>7. Plan de Lanzamiento</h4>
              <ul>
                <li><strong>Pre-lanzamiento:</strong> [Actividades]</li>
                <li><strong>Lanzamiento:</strong> [Actividades]</li>
                <li><strong>Post-lanzamiento:</strong> [Actividades]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>8. Riesgos y Mitigación</h4>
              <ul>
                <li><strong>Riesgo 1:</strong> [Descripción] - Mitigación: [Acción]</li>
                <li><strong>Riesgo 2:</strong> [Descripción] - Mitigación: [Acción]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "feature-spec",
        order: 18,
        name: "Feature Specification",
        description: "Especificación detallada de una feature individual",
        when: "Para cada feature importante, antes del desarrollo",
        how: "Documenta funcionalidad, comportamiento, edge cases, y criterios de aceptación",
        example: {
          feature: "Sistema de notificaciones push",
          userStories: ["Como usuario, quiero recibir notificaciones cuando mi crédito sea aprobado"],
          behavior: "Notificación se envía inmediatamente después de aprobación, con opción de desactivar",
          edgeCases: ["Usuario sin permisos de notificación", "Múltiples aprobaciones simultáneas"]
        },
        template: `
          <div class="feature-spec-template">
            <h3>Feature Specification - [Nombre de Feature]</h3>
            
            <div class="spec-section">
              <h4>1. Resumen</h4>
              <p>[Descripción breve de la feature]</p>
            </div>
            
            <div class="spec-section">
              <h4>2. Objetivo</h4>
              <p>[Por qué estamos construyendo esta feature]</p>
            </div>
            
            <div class="spec-section">
              <h4>3. User Stories</h4>
              <ul>
                <li>Como [rol], quiero [acción] para [beneficio]</li>
                <li>Como [rol], quiero [acción] para [beneficio]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>4. Comportamiento Esperado</h4>
              <ul>
                <li><strong>Flujo principal:</strong> [Descripción paso a paso]</li>
                <li><strong>Flujos alternativos:</strong> [Descripción]</li>
                <li><strong>Errores:</strong> [Cómo se manejan]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>5. Edge Cases</h4>
              <ul>
                <li>[Caso edge 1]</li>
                <li>[Caso edge 2]</li>
                <li>[Caso edge 3]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>6. Criterios de Aceptación</h4>
              <ul>
                <li>Given [contexto], When [acción], Then [resultado]</li>
                <li>Given [contexto], When [acción], Then [resultado]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>7. Diseño/UI</h4>
              <p>[Links a Figma, mockups, wireframes]</p>
            </div>
            
            <div class="spec-section">
              <h4>8. Consideraciones Técnicas</h4>
              <ul>
                <li>[Consideración 1]</li>
                <li>[Consideración 2]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>9. Métricas de Éxito</h4>
              <ul>
                <li>[Métrica 1]</li>
                <li>[Métrica 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "uat-plan",
        order: 19,
        name: "UAT Plan (User Acceptance Testing)",
        description: "Plan de pruebas de aceptación de usuario",
        when: "Antes del lanzamiento, para validar que el producto cumple con las expectativas del usuario",
        how: "Define escenarios de prueba, usuarios de prueba, criterios de aprobación y proceso de feedback",
        example: {
          scenarios: [
            "Usuario completa registro y solicita crédito",
            "Usuario revisa estado de su solicitud",
            "Usuario recibe notificación de aprobación"
          ],
          testUsers: "5-10 usuarios representativos del target",
          duration: "1-2 semanas",
          successCriteria: "80% de usuarios completan flujos principales sin problemas"
        },
        template: `
          <div class="uat-plan-template">
            <h3>UAT Plan (User Acceptance Testing)</h3>
            
            <div class="uat-section">
              <h4>1. Objetivo del UAT</h4>
              <p>[Validar que el producto cumple con las expectativas y necesidades del usuario]</p>
            </div>
            
            <div class="uat-section">
              <h4>2. Usuarios de Prueba</h4>
              <ul>
                <li><strong>Cantidad:</strong> [X usuarios]</li>
                <li><strong>Perfil:</strong> [Descripción del perfil ideal]</li>
                <li><strong>Reclutamiento:</strong> [Cómo se reclutarán]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>3. Escenarios de Prueba</h4>
              <div class="scenario-item">
                <h5>Escenario 1: [Nombre]</h5>
                <p><strong>Objetivo:</strong> [Qué se prueba]</p>
                <p><strong>Pasos:</strong></p>
                <ol>
                  <li>[Paso 1]</li>
                  <li>[Paso 2]</li>
                  <li>[Paso 3]</li>
                </ol>
                <p><strong>Resultado esperado:</strong> [Qué debe pasar]</p>
              </div>
              <div class="scenario-item">
                <h5>Escenario 2: [Nombre]</h5>
                <p><strong>Objetivo:</strong> [Qué se prueba]</p>
                <p><strong>Pasos:</strong></p>
                <ol>
                  <li>[Paso 1]</li>
                  <li>[Paso 2]</li>
                </ol>
                <p><strong>Resultado esperado:</strong> [Qué debe pasar]</p>
              </div>
            </div>
            
            <div class="uat-section">
              <h4>4. Timeline</h4>
              <ul>
                <li><strong>Preparación:</strong> [Fechas]</li>
                <li><strong>Ejecución:</strong> [Fechas]</li>
                <li><strong>Análisis y reporte:</strong> [Fechas]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>5. Criterios de Aprobación</h4>
              <ul>
                <li>[Criterio 1: X% de usuarios completan escenario]</li>
                <li>[Criterio 2: NPS > X]</li>
                <li>[Criterio 3: Sin bugs críticos]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>6. Proceso de Feedback</h4>
              <ul>
                <li><strong>Recopilación:</strong> [Cómo se recopila feedback]</li>
                <li><strong>Priorización:</strong> [Cómo se priorizan issues]</li>
                <li><strong>Seguimiento:</strong> [Cómo se da seguimiento]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>7. Herramientas</h4>
              <ul>
                <li>[Herramienta de testing]</li>
                <li>[Herramienta de feedback]</li>
                <li>[Herramienta de análisis]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "launch-plan",
        order: 20,
        name: "Product Launch Plan",
        description: "Plan completo para el lanzamiento de un producto o feature",
        when: "Antes del lanzamiento, para coordinar todas las actividades",
        how: "Define estrategia de comunicación, marketing, soporte, monitoreo y rollback",
        example: {
          launchDate: "15 de marzo 2024",
          channels: ["Email marketing", "Redes sociales", "Blog post", "Webinar"],
          support: "Equipo de soporte preparado, FAQ actualizado, documentación lista",
          monitoring: "Dashboard de métricas, alertas configuradas, on-call team"
        },
        template: `
          <div class="launch-plan-template">
            <h3>Product Launch Plan - [Nombre del Producto/Feature]</h3>
            
            <div class="launch-section">
              <h4>1. Información del Lanzamiento</h4>
              <ul>
                <li><strong>Fecha de lanzamiento:</strong> [Fecha]</li>
                <li><strong>Hora:</strong> [Hora]</li>
                <li><strong>Tipo:</strong> [Soft launch / Hard launch / Beta]</li>
                <li><strong>Audiencia objetivo:</strong> [Descripción]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>2. Pre-Lanzamiento (T-2 semanas)</h4>
              <ul>
                <li>[ ] Preparar materiales de marketing</li>
                <li>[ ] Configurar analytics y tracking</li>
                <li>[ ] Preparar equipo de soporte</li>
                <li>[ ] Crear documentación y FAQs</li>
                <li>[ ] Realizar pruebas finales</li>
                <li>[ ] Preparar plan de comunicación</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>3. Estrategia de Comunicación</h4>
              <ul>
                <li><strong>Email:</strong> [Plan de emails]</li>
                <li><strong>Redes Sociales:</strong> [Plan de posts]</li>
                <li><strong>Blog/Website:</strong> [Contenido a publicar]</li>
                <li><strong>Comunicación Interna:</strong> [Mensaje a equipo]</li>
                <li><strong>Stakeholders:</strong> [Comunicación a stakeholders]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>4. Día del Lanzamiento</h4>
              <ul>
                <li><strong>Checklist:</strong></li>
                <li>[ ] Deploy a producción</li>
                <li>[ ] Verificar funcionalidad core</li>
                <li>[ ] Activar comunicación/marketing</li>
                <li>[ ] Monitorear métricas en tiempo real</li>
                <li>[ ] Equipo on-call disponible</li>
                <li>[ ] Comunicar a usuarios</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>5. Post-Lanzamiento (Primera semana)</h4>
              <ul>
                <li><strong>Monitoreo:</strong> [Métricas a revisar diariamente]</li>
                <li><strong>Soporte:</strong> [Proceso de atención a issues]</li>
                <li><strong>Feedback:</strong> [Cómo recopilar feedback inicial]</li>
                <li><strong>Ajustes:</strong> [Hotfixes rápidos si es necesario]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>6. Plan de Rollback</h4>
              <ul>
                <li><strong>Condiciones para rollback:</strong> [Cuándo hacer rollback]</li>
                <li><strong>Proceso:</strong> [Pasos para rollback]</li>
                <li><strong>Comunicación:</strong> [Cómo comunicar rollback]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>7. Métricas de Éxito</h4>
              <ul>
                <li><strong>Día 1:</strong> [Métricas objetivo]</li>
                <li><strong>Semana 1:</strong> [Métricas objetivo]</li>
                <li><strong>Mes 1:</strong> [Métricas objetivo]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "stakeholder-communication",
        order: 21,
        name: "Stakeholder Communication",
        description: "Plan de comunicación con stakeholders",
        when: "Continuamente, para mantener a stakeholders informados",
        how: "Define frecuencia, canales, contenido y formato de comunicaciones",
        example: {
          stakeholders: ["C-Level", "Equipo de desarrollo", "Marketing", "Ventas"],
          frequency: "Semanal para updates, mensual para roadmap review",
          channels: ["Email", "Slack", "Presentaciones", "Dashboard"],
          content: "Progreso, métricas, bloqueadores, próximos pasos"
        },
        template: `
          <div class="stakeholder-template">
            <h3>Stakeholder Communication Plan</h3>
            
            <div class="stakeholder-section">
              <h4>1. Stakeholders Identificados</h4>
              <ul>
                <li><strong>Stakeholder 1:</strong> [Nombre/Rol] - [Interés/Influencia]</li>
                <li><strong>Stakeholder 2:</strong> [Nombre/Rol] - [Interés/Influencia]</li>
                <li><strong>Stakeholder 3:</strong> [Nombre/Rol] - [Interés/Influencia]</li>
              </ul>
            </div>
            
            <div class="stakeholder-section">
              <h4>2. Matriz de Comunicación</h4>
              <table class="stakeholder-table">
                <thead>
                  <tr>
                    <th>Stakeholder</th>
                    <th>Frecuencia</th>
                    <th>Canal</th>
                    <th>Contenido</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>[Stakeholder 1]</td>
                    <td>[Semanal/Mensual]</td>
                    <td>[Email/Slack/Reunión]</td>
                    <td>[Tipo de información]</td>
                  </tr>
                  <tr>
                    <td>[Stakeholder 2]</td>
                    <td>[Semanal/Mensual]</td>
                    <td>[Email/Slack/Reunión]</td>
                    <td>[Tipo de información]</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div class="stakeholder-section">
              <h4>3. Template de Update Semanal</h4>
              <div class="update-template">
                <h5>Product Update - [Fecha]</h5>
                <ul>
                  <li><strong>✅ Completado esta semana:</strong>
                    <ul>
                      <li>[Item 1]</li>
                      <li>[Item 2]</li>
                    </ul>
                  </li>
                  <li><strong>🚧 En progreso:</strong>
                    <ul>
                      <li>[Item 1]</li>
                    </ul>
                  </li>
                  <li><strong>📊 Métricas:</strong>
                    <ul>
                      <li>[Métrica 1: valor]</li>
                      <li>[Métrica 2: valor]</li>
                    </ul>
                  </li>
                  <li><strong>⚠️ Bloqueadores:</strong>
                    <ul>
                      <li>[Bloqueador 1]</li>
                    </ul>
                  </li>
                  <li><strong>📅 Próximos pasos:</strong>
                    <ul>
                      <li>[Próximo paso 1]</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
            
            <div class="stakeholder-section">
              <h4>4. Reuniones Regulares</h4>
              <ul>
                <li><strong>Reunión 1:</strong> [Stakeholders] - [Frecuencia] - [Agenda]</li>
                <li><strong>Reunión 2:</strong> [Stakeholders] - [Frecuencia] - [Agenda]</li>
              </ul>
            </div>
            
            <div class="stakeholder-section">
              <h4>5. Canales de Comunicación</h4>
              <ul>
                <li><strong>Email:</strong> Para updates formales y documentación</li>
                <li><strong>Slack/Teams:</strong> Para comunicación diaria y rápida</li>
                <li><strong>Dashboard:</strong> Para métricas en tiempo real</li>
                <li><strong>Presentaciones:</strong> Para reviews estratégicos</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "retrospective",
        order: 22,
        name: "Sprint Retrospective Template",
        description: "Template para retrospectivas de sprint",
        when: "Al final de cada sprint, para mejorar continuamente",
        how: "Usa formatos como Start/Stop/Continue, 4Ls, o Mad/Sad/Glad para estructurar la retro",
        example: {
          format: "Start/Stop/Continue",
          start: ["Implementar code reviews", "Usar pair programming"],
          stop: ["Reuniones sin agenda", "Deploy en viernes"],
          continue: ["Daily standups", "Sprint planning detallado"]
        },
        template: `
          <div class="retrospective-template">
            <h3>Sprint Retrospective - [Sprint X]</h3>
            
            <div class="retro-section">
              <h4>1. Información del Sprint</h4>
              <ul>
                <li><strong>Sprint:</strong> [Número]</li>
                <li><strong>Fecha:</strong> [Fecha]</li>
                <li><strong>Duración:</strong> [X semanas]</li>
                <li><strong>Participantes:</strong> [Lista]</li>
              </ul>
            </div>
            
            <div class="retro-section">
              <h4>2. Start / Stop / Continue</h4>
              <div class="retro-columns">
                <div class="retro-column">
                  <h5>🚀 Start (Empezar a hacer)</h5>
                  <ul>
                    <li>[Acción 1]</li>
                    <li>[Acción 2]</li>
                    <li>[Acción 3]</li>
                  </ul>
                </div>
                <div class="retro-column">
                  <h5>🛑 Stop (Dejar de hacer)</h5>
                  <ul>
                    <li>[Acción 1]</li>
                    <li>[Acción 2]</li>
                    <li>[Acción 3]</li>
                  </ul>
                </div>
                <div class="retro-column">
                  <h5>✅ Continue (Seguir haciendo)</h5>
                  <ul>
                    <li>[Acción 1]</li>
                    <li>[Acción 2]</li>
                    <li>[Acción 3]</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div class="retro-section">
              <h4>3. Métricas del Sprint</h4>
              <ul>
                <li><strong>Velocity:</strong> [X story points]</li>
                <li><strong>Completado:</strong> [X/Y user stories]</li>
                <li><strong>Cycle Time:</strong> [X días promedio]</li>
                <li><strong>Bloqueadores:</strong> [X bloqueadores resueltos]</li>
              </ul>
            </div>
            
            <div class="retro-section">
              <h4>4. Acciones de Mejora</h4>
              <ul>
                <li><strong>Acción 1:</strong> [Descripción] - Owner: [Persona] - Due: [Fecha]</li>
                <li><strong>Acción 2:</strong> [Descripción] - Owner: [Persona] - Due: [Fecha]</li>
              </ul>
            </div>
            
            <div class="retro-section">
              <h4>5. Notas Adicionales</h4>
              <p>[Cualquier observación o comentario adicional]</p>
            </div>
          </div>
        `
      }
    ]
  },
  en: {
    title: "Product Management Templates",
    description: "Templates and practical examples ordered by execution flow",
    templates: [
      {
        id: "impact-map",
        order: 1,
        name: "Impact Map",
        description: "Define business objective and connect with deliverables",
        when: "At project start, to define objective and understand who can generate impact",
        how: "Create a visual map with 4 columns: WHY, WHO, WHAT, HOW",
        example: {
          why: "To be able to grant credits to women who work at Fonacot",
          who: "Window analysts of the Origination module",
          what: "Origination Module",
          how: "Always offer product 319 to female Fonacot employees"
        },
        template: `
          <div class="impact-map-template">
            <div class="impact-column">
              <h4>WHY (Goal)</h4>
              <div class="goal-box">
                <strong>Goal (SMART):</strong>
                <ul>
                  <li>Specific</li>
                  <li>Measurable</li>
                  <li>Attainable</li>
                  <li>Relevant</li>
                  <li>Time Based</li>
                </ul>
                <p><strong>Objective:</strong> [Your objective here]</p>
              </div>
            </div>
            <div class="impact-column">
              <h4>WHO (Actors)</h4>
              <div class="actor-box">
                <p>Actors who can have an impact on the result</p>
                <p><strong>Actor 1:</strong> [Actor name]</p>
                <p><strong>Actor 2:</strong> [Actor name]</p>
              </div>
            </div>
            <div class="impact-column">
              <h4>WHAT (Impact)</h4>
              <div class="impact-box">
                <p>The business objective has an impact (positive/negative) on actor behavior</p>
                <p><strong>Desired impact:</strong> [How we want behavior to change]</p>
              </div>
            </div>
            <div class="impact-column">
              <h4>HOW (Deliverables)</h4>
              <div class="deliverable-box">
                <p>Deliverables to generate impact: Epics, features, user stories</p>
                <p><strong>Epic 1:</strong> [Epic name]</p>
                <p><strong>Feature 1:</strong> [Feature name]</p>
              </div>
            </div>
          </div>
        `
      },
      {
        id: "design-thinking",
        order: 2,
        name: "Design Thinking",
        description: "User-centered methodology to solve complex problems",
        when: "During discovery and problem definition phase, before creating solutions",
        how: "Follow the 5-phase process: Empathize, Define, Ideate, Prototype, Test",
        example: {
          problem: "Users abandon registration process because it's too long",
          empathize: "User interviews, observation, empathy maps",
          define: "Problem is that form has 15 fields and takes 10 minutes",
          ideate: "Reduce to 5 essential fields, social registration, save progress",
          prototype: "Create wireframes of simplified form",
          test: "Test with 10 users, measure registration time"
        },
        template: `
          <div class="design-thinking-template">
            <h3>Design Thinking - 5 Phase Process</h3>
            
            <div class="dt-phase">
              <h4>1. Empathize</h4>
              <p><strong>Objective:</strong> Deeply understand users and their needs</p>
              <p><strong>Activities:</strong></p>
              <ul>
                <li>User interviews</li>
                <li>Behavior observation</li>
                <li>Empathy maps</li>
                <li>User personas</li>
                <li>Immersion in user context</li>
              </ul>
              <p><strong>Result:</strong> Deep insights about user needs, desires and frustrations</p>
            </div>
            
            <div class="dt-phase">
              <h4>2. Define</h4>
              <p><strong>Objective:</strong> Synthesize information and define the real problem</p>
              <p><strong>Activities:</strong></p>
              <ul>
                <li>Synthesize insights from empathy phase</li>
                <li>Define problem from user perspective</li>
                <li>Create point of view (POV): "User needs... because..."</li>
                <li>Identify design opportunities</li>
              </ul>
              <p><strong>Result:</strong> Clearly defined problem and user point of view</p>
            </div>
            
            <div class="dt-phase">
              <h4>3. Ideate</h4>
              <p><strong>Objective:</strong> Generate as many ideas as possible without judging</p>
              <p><strong>Activities:</strong></p>
              <ul>
                <li>Brainstorming</li>
                <li>Brainwriting</li>
                <li>SCAMPER (Substitute, Combine, Adapt, Modify, Put to other uses, Eliminate, Rearrange)</li>
                <li>Worst possible idea (to break mental blocks)</li>
                <li>Quick sketching</li>
              </ul>
              <p><strong>Result:</strong> Multiple ideas and solution concepts</p>
            </div>
            
            <div class="dt-phase">
              <h4>4. Prototype</h4>
              <p><strong>Objective:</strong> Create tangible versions of best ideas</p>
              <p><strong>Activities:</strong></p>
              <ul>
                <li>Low-fidelity prototypes (paper, wireframes)</li>
                <li>High-fidelity prototypes (mockups, interactive prototypes)</li>
                <li>Physical prototypes (if applicable)</li>
                <li>Storyboards</li>
                <li>Role-playing</li>
              </ul>
              <p><strong>Result:</strong> Prototypes that allow testing and refining ideas</p>
            </div>
            
            <div class="dt-phase">
              <h4>5. Test</h4>
              <p><strong>Objective:</strong> Validate prototypes with real users and learn</p>
              <p><strong>Activities:</strong></p>
              <ul>
                <li>User testing</li>
                <li>Observe reactions and behaviors</li>
                <li>Collect feedback</li>
                <li>Iterate based on learnings</li>
                <li>Refine or pivot based on results</li>
              </ul>
              <p><strong>Result:</strong> Validation or learning to iterate</p>
            </div>
            
            <div class="dt-note">
              <h4>💡 Key Principles of Design Thinking</h4>
              <ul>
                <li><strong>User-centered:</strong> Everything starts and ends with the user</li>
                <li><strong>Iterative:</strong> Not linear, you can go back to previous phases</li>
                <li><strong>Collaborative:</strong> Involves multiple perspectives</li>
                <li><strong>Experimental:</strong> Fail fast and learn fast</li>
                <li><strong>Visual:</strong> Use diagrams, sketches and prototypes</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "empathy-map",
        order: 3,
        name: "Empathy Map",
        description: "Visual tool to deeply understand users from their perspective",
        when: "During the Empathize phase of Design Thinking, before creating User Personas",
        how: "Create a map with 4 quadrants: SAYS, DOES, THINKS, FEELS, plus PAINS and GAINS",
        example: {
          persona: "Maria Gonzalez - Window analyst",
          says: ["The system is very slow", "I need faster information", "Customers get impatient"],
          does: "Uses the system 6 hours a day, consults manuals frequently, calls technical support",
          thinks: "Why doesn't the system have all the information? It should be more efficient",
          feels: "Frustrated with slowness. Worried about not being able to help customers well",
          pains: "Slow system, lack of information, impatient customers",
          gains: "Help more customers, be more efficient, feel competent"
        },
        template: `
          <div class="empathy-map-template">
            <h3>Empathy Map - [Persona/User Name]</h3>
            
            <div class="empathy-grid">
              <div class="empathy-quadrant">
                <h4>💬 SAYS</h4>
                <p>What does the user say? Direct quotes from interviews</p>
                <ul>
                  <li>[Quote 1]</li>
                  <li>[Quote 2]</li>
                  <li>[Quote 3]</li>
                </ul>
              </div>
              
              <div class="empathy-quadrant">
                <h4>🎭 DOES</h4>
                <p>What actions do we observe? Observable behaviors</p>
                <ul>
                  <li>[Action 1]</li>
                  <li>[Action 2]</li>
                  <li>[Action 3]</li>
                </ul>
              </div>
              
              <div class="empathy-quadrant">
                <h4>🧠 THINKS</h4>
                <p>What does the user think? Thoughts they don't express openly</p>
                <ul>
                  <li>[Thought 1]</li>
                  <li>[Thought 2]</li>
                  <li>[Thought 3]</li>
                </ul>
              </div>
              
              <div class="empathy-quadrant">
                <h4>❤️ FEELS</h4>
                <p>What emotions do they experience? Emotional states</p>
                <ul>
                  <li>[Emotion 1]</li>
                  <li>[Emotion 2]</li>
                  <li>[Emotion 3]</li>
                </ul>
              </div>
            </div>
            
            <div class="empathy-bottom">
              <div class="empathy-section pains">
                <h4>😣 PAINS</h4>
                <p>Frustrations, fears, obstacles, concerns</p>
                <ul>
                  <li>[Pain 1]</li>
                  <li>[Pain 2]</li>
                  <li>[Pain 3]</li>
                </ul>
              </div>
              
              <div class="empathy-section gains">
                <h4>🎯 GAINS</h4>
                <p>Needs, desires, success measures, goals</p>
                <ul>
                  <li>[Gain 1]</li>
                  <li>[Gain 2]</li>
                  <li>[Gain 3]</li>
                </ul>
              </div>
            </div>
            
            <div class="empathy-note">
              <p><strong>💡 How to use this map:</strong></p>
              <ul>
                <li>Complete each section based on interviews, observation and real data</li>
                <li>Use this map to create more accurate User Personas</li>
                <li>Identify design opportunities in gaps between what they say and what they do</li>
                <li>Pains and gains help define the problem (Define phase of Design Thinking)</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "user-persona",
        order: 4,
        name: "User Persona",
        description: "Archetypal representation of users based on real data",
        when: "After Empathy Map, to create structured user profiles",
        how: "Create a semi-fictional profile based on interviews and real data",
        example: {
          name: "Maria Gonzalez",
          role: "Window analyst",
          age: 32,
          goals: "Process credits efficiently and help more clients",
          painPoints: "Slow system, lack of information on available products",
          behaviors: "Uses system 6 hours/day, prefers fast processes"
        },
        template: `
          <div class="persona-template">
            <div class="persona-header">
              <h3>[Persona Name]</h3>
              <p><strong>Role:</strong> [Role/Position]</p>
              <p><strong>Age:</strong> [Age range]</p>
            </div>
            <div class="persona-section">
              <h4>Goals</h4>
              <ul>
                <li>[Goal 1]</li>
                <li>[Goal 2]</li>
                <li>[Goal 3]</li>
              </ul>
            </div>
            <div class="persona-section">
              <h4>Pain Points</h4>
              <ul>
                <li>[Pain 1]</li>
                <li>[Pain 2]</li>
                <li>[Pain 3]</li>
              </ul>
            </div>
            <div class="persona-section">
              <h4>Behaviors</h4>
              <ul>
                <li>[Behavior 1]</li>
                <li>[Behavior 2]</li>
              </ul>
            </div>
            <div class="persona-section">
              <h4>Frustrations</h4>
              <ul>
                <li>[Frustration 1]</li>
                <li>[Frustration 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "user-journey",
        order: 5,
        name: "User Journey",
        description: "Map user experience through all phases",
        when: "After defining User Personas, to understand complete flow",
        how: "Create diagram with customized phases based on your product and document actions, thoughts, emotions and touchpoints. Phases are NOT fixed, adapt them to your context.",
        example: {
          note: "Phases are flexible. Here are examples by product type:",
          commonPhases: {
            title: "Common framework (e-commerce, apps):",
            phases: ["Awareness", "Consideration", "Decision", "Use", "Loyalty"]
          },
          b2bPhases: {
            title: "B2B Products:",
            phases: ["Discovery", "Evaluation", "Trial", "Purchase", "Implementation", "Renewal"]
          },
          saasPhases: {
            title: "SaaS:",
            phases: ["Discovery", "Free Trial", "Conversion", "Onboarding", "Usage", "Expansion"]
          },
          mobileAppPhases: {
            title: "Mobile Apps:",
            phases: ["Download", "First Use", "Activation", "Regular Use", "Sharing"]
          }
        },
        template: `
          <div class="journey-template">
            <div class="journey-note">
              <p><strong>💡 Important:</strong> Phases are NOT fixed. You must adapt them based on your users' actual flow and product type.</p>
              <p><strong>Examples of phases by context:</strong></p>
              <ul>
                <li><strong>Common framework:</strong> Awareness → Consideration → Decision → Use → Loyalty</li>
                <li><strong>B2B:</strong> Discovery → Evaluation → Trial → Purchase → Implementation → Renewal</li>
                <li><strong>SaaS:</strong> Discovery → Free Trial → Conversion → Onboarding → Usage → Expansion</li>
                <li><strong>Mobile Apps:</strong> Download → First Use → Activation → Regular Use → Sharing</li>
                <li><strong>E-commerce:</strong> Search → Comparison → Selection → Purchase → Delivery → Post-purchase</li>
              </ul>
            </div>
            <table class="journey-table">
              <thead>
                <tr>
                  <th>Phase (Customize based on your product)</th>
                  <th>Actions</th>
                  <th>Thoughts</th>
                  <th>Emotions</th>
                  <th>Touchpoints</th>
                  <th>Pain Points</th>
                  <th>Opportunities</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>[Phase 1: E.g. Awareness/Discovery]</td>
                  <td>[What user does]</td>
                  <td>[What they think]</td>
                  <td>[How they feel]</td>
                  <td>[Where they interact]</td>
                  <td>[Problems]</td>
                  <td>[Possible improvements]</td>
                </tr>
                <tr>
                  <td>[Phase 2: E.g. Consideration/Evaluation]</td>
                  <td>[What user does]</td>
                  <td>[What they think]</td>
                  <td>[How they feel]</td>
                  <td>[Where they interact]</td>
                  <td>[Problems]</td>
                  <td>[Possible improvements]</td>
                </tr>
                <tr>
                  <td>[Phase 3: E.g. Decision/Purchase]</td>
                  <td>[What user does]</td>
                  <td>[What they think]</td>
                  <td>[How they feel]</td>
                  <td>[Where they interact]</td>
                  <td>[Problems]</td>
                  <td>[Possible improvements]</td>
                </tr>
                <tr>
                  <td>[Phase 4: E.g. Use/Onboarding]</td>
                  <td>[What user does]</td>
                  <td>[What they think]</td>
                  <td>[How they feel]</td>
                  <td>[Where they interact]</td>
                  <td>[Problems]</td>
                  <td>[Possible improvements]</td>
                </tr>
                <tr>
                  <td>[Phase 5: E.g. Loyalty/Expansion]</td>
                  <td>[What user does]</td>
                  <td>[What they think]</td>
                  <td>[How they feel]</td>
                  <td>[Where they interact]</td>
                  <td>[Problems]</td>
                  <td>[Possible improvements]</td>
                </tr>
              </tbody>
            </table>
            <p class="template-note"><strong>Note:</strong> Add or remove rows based on the phases you define for your specific product.</p>
          </div>
        `
      },
      {
        id: "user-story-map",
        order: 6,
        name: "User Story Map",
        description: "Organize User Stories in a two-dimensional map by flow and priority",
        when: "After User Journey, to organize user stories",
        how: "Create blue cards for high-level activities (backbone) and yellow cards for detailed User Stories",
        example: {
          backbone: "Always offer product 319 to female Fonacot employees",
          stories: [
            "Identify Fonacot worker gender",
            "Enable product 319 when active",
            "Show on simulation screen"
          ]
        },
        template: `
          <div class="story-map-template">
            <div class="backbone-section">
              <h4>Backbone (High-Level Activities)</h4>
              <div class="backbone-cards">
                <div class="backbone-card">[Activity 1]</div>
                <div class="backbone-card">[Activity 2]</div>
                <div class="backbone-card">[Activity 3]</div>
              </div>
            </div>
            <div class="releases-section">
              <h4>Release 1 (MVP)</h4>
              <div class="story-cards">
                <div class="story-card">[User Story 1]</div>
                <div class="story-card">[User Story 2]</div>
                <div class="story-card">[User Story 3]</div>
              </div>
            </div>
            <div class="releases-section">
              <h4>Release 2</h4>
              <div class="story-cards">
                <div class="story-card">[User Story 4]</div>
                <div class="story-card">[User Story 5]</div>
              </div>
            </div>
            <p class="template-note"><strong>Note:</strong> Blue cards go on top (backbone), yellow cards go below organized by releases</p>
          </div>
        `
      },
      {
        id: "brd",
        order: 7,
        name: "BRD (Business Requirements Document)",
        description: "Strategic document that defines business value",
        when: "Before PRD, to define why and what value it provides",
        how: "Focus on business objectives, value, scope and success metrics",
        example: {
          objective: "Increase credit conversion for women by 30%",
          businessValue: "Improve financial inclusion and meet diversity objectives",
          scope: "Origination Module - Products 319 and 350",
          kpis: "Conversion rate, number of credits granted to women"
        },
        template: `
          <div class="brd-template">
            <h3>Business Requirements Document (BRD)</h3>
            
            <div class="brd-section">
              <h4>1. Business Objective</h4>
              <p><strong>Why are we doing this?</strong></p>
              <p>[Business objective description]</p>
            </div>
            
            <div class="brd-section">
              <h4>2. Business Value</h4>
              <p><strong>What value does it provide?</strong></p>
              <ul>
                <li>[Value 1]</li>
                <li>[Value 2]</li>
                <li>[Value 3]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>3. Project Scope</h4>
              <p><strong>What is included and what is not?</strong></p>
              <ul>
                <li><strong>Included:</strong> [Scope in]</li>
                <li><strong>Not included:</strong> [Scope out]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>4. Problem to Solve</h4>
              <p>[Problem description]</p>
            </div>
            
            <div class="brd-section">
              <h4>5. KPIs and Success Metrics</h4>
              <ul>
                <li><strong>KPI 1:</strong> [Metric] - [Target value]</li>
                <li><strong>KPI 2:</strong> [Metric] - [Target value]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>6. Risks</h4>
              <ul>
                <li><strong>Risk 1:</strong> [Description] - [Mitigation]</li>
                <li><strong>Risk 2:</strong> [Description] - [Mitigation]</li>
              </ul>
            </div>
            
            <div class="brd-section">
              <h4>7. Financial Impact</h4>
              <p>[Financial impact estimation]</p>
            </div>
          </div>
        `
      },
      {
        id: "prd",
        order: 8,
        name: "PRD (Product Requirements Document)",
        description: "Tactical document that defines what and how it will be built",
        when: "After BRD, to define technical and functional requirements",
        how: "Focus on features, User Stories, acceptance criteria and design",
        example: {
          feature: "Automatic product offering system for female employees",
          userStories: [
            "As an analyst, I want the system to automatically identify gender to offer relevant products",
            "As an analyst, I want to see products 319 and 350 enabled for women"
          ]
        },
        template: `
          <div class="prd-template">
            <h3>Product Requirements Document (PRD)</h3>
            
            <div class="prd-section">
              <h4>1. Executive Summary</h4>
              <p>[Brief product/feature summary]</p>
            </div>
            
            <div class="prd-section">
              <h4>2. Objectives</h4>
              <ul>
                <li>[Objective 1]</li>
                <li>[Objective 2]</li>
              </ul>
            </div>
            
            <div class="prd-section">
              <h4>3. User Stories</h4>
              <div class="user-story-item">
                <p><strong>As [role], I want [action] to [benefit]</strong></p>
                <p><strong>Acceptance Criteria:</strong></p>
                <ul>
                  <li>Given: [Context]</li>
                  <li>When: [Action]</li>
                  <li>Then: [Expected result]</li>
                </ul>
              </div>
            </div>
            
            <div class="prd-section">
              <h4>4. User Flows</h4>
              <p>[Flow description or diagram]</p>
            </div>
            
            <div class="prd-section">
              <h4>5. Functional Requirements</h4>
              <ul>
                <li>FR-1: [Functional requirement]</li>
                <li>FR-2: [Functional requirement]</li>
              </ul>
            </div>
            
            <div class="prd-section">
              <h4>6. Non-Functional Requirements</h4>
              <ul>
                <li>NFR-1: [Non-functional requirement - performance, security, etc.]</li>
                <li>NFR-2: [Non-functional requirement]</li>
              </ul>
            </div>
            
            <div class="prd-section">
              <h4>7. UX/UI Design</h4>
              <p>[References to designs, wireframes, mockups]</p>
            </div>
            
            <div class="prd-section">
              <h4>8. Dependencies</h4>
              <ul>
                <li>[Dependency 1]</li>
                <li>[Dependency 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "user-story",
        order: 9,
        name: "User Story (US)",
        description: "Standard format to describe features from user perspective",
        when: "During backlog refinement, for each feature",
        how: "Use format 'As [role], I want [action] to [benefit]' and INVEST criteria",
        example: {
          story: "As a window analyst, I want the system to automatically identify the Fonacot worker's gender to offer relevant products without manual validations",
          acceptanceCriteria: [
            "Given: Worker is Fonacot employee",
            "And: Gender is registered in system",
            "When: Accessing Origination module",
            "Then: System automatically identifies gender",
            "And: Shows corresponding products (319 for women)"
          ]
        },
        template: `
          <div class="user-story-template">
            <div class="story-header">
              <h3>User Story</h3>
              <p class="story-format"><strong>As [role], I want [action] to [benefit]</strong></p>
            </div>
            
            <div class="story-section">
              <h4>Description</h4>
              <p>[Detailed story description]</p>
            </div>
            
            <div class="story-section">
              <h4>Acceptance Criteria (Given/When/Then)</h4>
              <ul>
                <li><strong>Given:</strong> [Initial context]</li>
                <li><strong>And:</strong> [Additional context]</li>
                <li><strong>When:</strong> [User action]</li>
                <li><strong>Then:</strong> [Expected result]</li>
                <li><strong>And:</strong> [Additional result]</li>
              </ul>
            </div>
            
            <div class="story-section">
              <h4>INVEST Checklist</h4>
              <ul>
                <li><strong>I</strong>ndependent: [Is it independent?]</li>
                <li><strong>N</strong>egotiable: [Is it negotiable?]</li>
                <li><strong>V</strong>aluable: [Does it deliver value?]</li>
                <li><strong>E</strong>stimable: [Can it be estimated?]</li>
                <li><strong>S</strong>mall: [Is it small?]</li>
                <li><strong>T</strong>estable: [Is it testable?]</li>
              </ul>
            </div>
            
            <div class="story-section">
              <h4>Design/References</h4>
              <p>[Links to designs, mockups, references]</p>
            </div>
            
            <div class="story-section">
              <h4>Technical Notes</h4>
              <p>[Notes for development team]</p>
            </div>
          </div>
        `
      },
      {
        id: "aarrr",
        order: 10,
        name: "AARRR Metrics Framework",
        description: "Product growth metrics framework",
        when: "During planning and after launch, to measure success",
        how: "Define specific metrics for each funnel stage",
        example: {
          acquisition: {
            metrics: "Web traffic: 10,000 visits/month, CTR: 2.5%, CPA: $50",
            tools: "Google Analytics, Facebook Ads"
          }
        },
        template: `
          <div class="aarrr-template">
            <h3>AARRR Metrics Framework</h3>
            
            <div class="aarrr-stage">
              <h4>1. Acquisition</h4>
              <p><strong>What it measures:</strong> How users find your product</p>
              <p><strong>Metrics:</strong></p>
              <ul>
                <li>Web traffic: [value]</li>
                <li>CTR (Click Through Rate): [value]</li>
                <li>Cost per acquisition (CPA): [value]</li>
                <li>New leads: [value]</li>
              </ul>
              <p><strong>Tools:</strong> [Google Analytics, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>2. Activation</h4>
              <p><strong>What it measures:</strong> Whether users have a successful first experience</p>
              <p><strong>Metrics:</strong></p>
              <ul>
                <li>Registration conversion rate: [value]</li>
                <li>Time on platform: [value]</li>
                <li>First-time use of key feature: [value]</li>
              </ul>
              <p><strong>Tools:</strong> [Mixpanel, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>3. Retention</h4>
              <p><strong>What it measures:</strong> Whether users return and continue using the product</p>
              <p><strong>Metrics:</strong></p>
              <ul>
                <li>DAU/MAU: [value]</li>
                <li>Churn rate: [value]</li>
                <li>Usage frequency: [value]</li>
              </ul>
              <p><strong>Tools:</strong> [Amplitude, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>4. Referral</h4>
              <p><strong>What it measures:</strong> Whether users recommend the product</p>
              <p><strong>Metrics:</strong></p>
              <ul>
                <li>Net Promoter Score (NPS): [value]</li>
                <li>Invitations sent: [value]</li>
                <li>Viral coefficient: [value]</li>
              </ul>
              <p><strong>Tools:</strong> [Survey tools, etc.]</p>
            </div>
            
            <div class="aarrr-stage">
              <h4>5. Revenue</h4>
              <p><strong>What it measures:</strong> How the product generates revenue</p>
              <p><strong>Metrics:</strong></p>
              <ul>
                <li>Customer Lifetime Value (CLV): [value]</li>
                <li>ARPU (Average Revenue Per User): [value]</li>
                <li>MRR (Monthly Recurring Revenue): [value]</li>
              </ul>
              <p><strong>Tools:</strong> [Billing systems, etc.]</p>
            </div>
          </div>
        `
      },
      {
        id: "sprint-report",
        order: 11,
        name: "Sprint Report",
        description: "Sprint results and metrics report",
        when: "At the end of each sprint, to communicate results",
        how: "Include completed items, metrics, blockers and next steps",
        example: {
          sprint: "Sprint 15 - 2 weeks",
          completed: ["US-123: Identify worker gender", "US-124: Enable product 319"],
          metrics: {
            velocity: 23,
            burndown: "Completed on time",
            cycleTime: "3.5 days average"
          }
        },
        template: `
          <div class="sprint-report-template">
            <h3>Sprint Report - [Sprint Number]</h3>
            
            <div class="report-section">
              <h4>Sprint Information</h4>
              <ul>
                <li><strong>Duration:</strong> [X weeks]</li>
                <li><strong>Start date:</strong> [Date]</li>
                <li><strong>End date:</strong> [Date]</li>
                <li><strong>Sprint Goal:</strong> [Goal]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Completed</h4>
              <ul>
                <li>[User Story 1] - [Status]</li>
                <li>[User Story 2] - [Status]</li>
                <li>[User Story 3] - [Status]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Metrics</h4>
              <ul>
                <li><strong>Velocity:</strong> [X story points]</li>
                <li><strong>Burndown:</strong> [Status]</li>
                <li><strong>Cycle Time:</strong> [X days average]</li>
                <li><strong>Throughput:</strong> [X items completed]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Blockers and Impediments</h4>
              <ul>
                <li>[Blocker 1] - [Resolution]</li>
                <li>[Blocker 2] - [Resolution]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Next Steps</h4>
              <ul>
                <li>[Action 1]</li>
                <li>[Action 2]</li>
              </ul>
            </div>
            
            <div class="report-section">
              <h4>Lessons Learned</h4>
              <ul>
                <li>[Lesson 1]</li>
                <li>[Lesson 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "poc",
        order: 12,
        name: "POC (Proof of Concept)",
        description: "Technical feasibility test of an idea or concept",
        when: "Before MVP, to validate if something is technically possible",
        how: "Create a disposable technical prototype that tests the feasibility of the core idea",
        example: {
          objective: "Test if we can integrate facial recognition for user identification",
          scope: "Only core functionality, no complete UI",
          duration: "2-4 weeks",
          successCriteria: "System correctly identifies 90% of users in less than 3 seconds",
          risks: "Algorithm accuracy, response time"
        },
        template: `
          <div class="poc-template">
            <h3>POC (Proof of Concept)</h3>
            
            <div class="poc-section">
              <h4>1. POC Objective</h4>
              <p><strong>Key question:</strong> Can we build it technically?</p>
              <p>[Description of technical objective to test]</p>
            </div>
            
            <div class="poc-section">
              <h4>2. Scope</h4>
              <ul>
                <li><strong>Included:</strong> [Core functionality to test]</li>
                <li><strong>Not included:</strong> [Complete UI, secondary integrations, etc.]</li>
              </ul>
            </div>
            
            <div class="poc-section">
              <h4>3. Estimated Duration</h4>
              <p>[X weeks/months]</p>
            </div>
            
            <div class="poc-section">
              <h4>4. Success Criteria</h4>
              <ul>
                <li>[Criterion 1: Specific metric]</li>
                <li>[Criterion 2: Expected behavior]</li>
                <li>[Criterion 3: Minimum performance]</li>
              </ul>
            </div>
            
            <div class="poc-section">
              <h4>5. Technical Risks</h4>
              <ul>
                <li><strong>Risk 1:</strong> [Description]</li>
                <li><strong>Risk 2:</strong> [Description]</li>
              </ul>
            </div>
            
            <div class="poc-section">
              <h4>6. Expected Outcome</h4>
              <p><strong>If successful:</strong> Proceed with MVP</p>
              <p><strong>If fails:</strong> [Alternatives or pivot]</p>
            </div>
            
            <div class="poc-section">
              <h4>7. Required Resources</h4>
              <ul>
                <li>Developer(s): [X people]</li>
                <li>Tools: [List of tools]</li>
                <li>Data/APIs: [Requirements]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "mvp",
        order: 13,
        name: "MVP (Minimum Viable Product)",
        description: "Minimum functional product that delivers value and generates feedback",
        when: "After successful POC, to launch first version to market",
        how: "Define minimum features necessary to deliver value and get feedback from real users",
        example: {
          goal: "Allow users to register and request their first credit in less than 5 minutes",
          features: [
            "Basic registration (email, name, phone)",
            "Simplified credit request",
            "Approval/rejection notification"
          ],
          notIncluded: [
            "Complete dashboard",
            "Transaction history",
            "Multiple payment methods"
          ],
          successMetrics: "50 registered users, 20 completed requests, 70% completion rate"
        },
        template: `
          <div class="mvp-template">
            <h3>MVP (Minimum Viable Product)</h3>
            
            <div class="mvp-section">
              <h4>1. MVP Objective</h4>
              <p><strong>Key question:</strong> Will customers use it?</p>
              <p>[Description of minimum value to deliver]</p>
            </div>
            
            <div class="mvp-section">
              <h4>2. Core Features (Must Have)</h4>
              <ul>
                <li>[Feature 1: Brief description]</li>
                <li>[Feature 2: Brief description]</li>
                <li>[Feature 3: Brief description]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>3. Features NOT Included (Nice to Have)</h4>
              <ul>
                <li>[Feature to postpone]</li>
                <li>[Feature to postpone]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>4. Success Metrics</h4>
              <ul>
                <li><strong>Metric 1:</strong> [Target value]</li>
                <li><strong>Metric 2:</strong> [Target value]</li>
                <li><strong>Metric 3:</strong> [Target value]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>5. Timeline</h4>
              <ul>
                <li><strong>Start:</strong> [Date]</li>
                <li><strong>Launch:</strong> [Date]</li>
                <li><strong>Duration:</strong> [X weeks/months]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>6. Feedback to Collect</h4>
              <ul>
                <li>[Feedback type 1]</li>
                <li>[Feedback type 2]</li>
                <li>[Feedback type 3]</li>
              </ul>
            </div>
            
            <div class="mvp-section">
              <h4>7. Go/No-Go Criteria</h4>
              <p><strong>Go (Continue):</strong> [Conditions]</p>
              <p><strong>No-Go (Pivot):</strong> [Conditions]</p>
            </div>
          </div>
        `
      },
      {
        id: "figma-design",
        order: 14,
        name: "Figma Design",
        description: "Guide for creating product designs using Figma",
        when: "After defining User Stories, before development",
        how: "Use Figma to create wireframes, mockups and interactive prototypes",
        example: {
          workflow: [
            "1. Create low-fidelity wireframes",
            "2. Iterate with stakeholders",
            "3. Create high-fidelity mockups",
            "4. Add interactions in prototype",
            "5. Share with development team"
          ],
          components: "Design system, reusable components, consistent styles",
          collaboration: "Real-time comments, versioning, handoff to development"
        },
        template: `
          <div class="figma-template">
            <h3>Figma Design Guide</h3>
            
            <div class="figma-section">
              <h4>1. Project Setup</h4>
              <ul>
                <li>Create file in Figma</li>
                <li>Configure frames for different devices (Desktop, Tablet, Mobile)</li>
                <li>Establish grid system and constraints</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>2. Wireframes (Low Fidelity)</h4>
              <ul>
                <li>Create basic structure without colors or details</li>
                <li>Focus on layout and information hierarchy</li>
                <li>Use basic components (rectangles, text)</li>
                <li>Iterate quickly with feedback</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>3. Mockups (High Fidelity)</h4>
              <ul>
                <li>Apply design system (colors, typography, spacing)</li>
                <li>Add icons and visual elements</li>
                <li>Create reusable components</li>
                <li>Maintain visual consistency</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>4. Interactive Prototype</h4>
              <ul>
                <li>Connect frames with interactions</li>
                <li>Define transitions and animations</li>
                <li>Simulate complete user flows</li>
                <li>Test with users before development</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>5. Handoff to Development</h4>
              <ul>
                <li>Export necessary assets</li>
                <li>Document specifications (spacing, colors, fonts)</li>
                <li>Share design link</li>
                <li>Use Figma Dev Mode for CSS/measurements</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>6. Best Practices</h4>
              <ul>
                <li>Use Auto Layout for responsive components</li>
                <li>Create a Design System with master components</li>
                <li>Name layers clearly and organized</li>
                <li>Use variables for colors and spacing</li>
                <li>Keep versions organized with branches</li>
              </ul>
            </div>
            
            <div class="figma-section">
              <h4>7. Complementary Tools</h4>
              <ul>
                <li><strong>Figma Jam:</strong> For brainstorming and user journey mapping</li>
                <li><strong>Useful plugins:</strong> Content Reel, Unsplash, Iconify</li>
                <li><strong>Integrations:</strong> Jira, Slack, Notion</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "ai-design",
        order: 15,
        name: "AI Design",
        description: "Use AI tools to accelerate the design process",
        when: "During ideation phase and initial wireframe creation",
        how: "Use generative AI tools to create designs, generate ideas and accelerate iterations",
        example: {
          tools: [
            "Midjourney/DALL-E: Generate images and visual concepts",
            "Uizard: Generate wireframes from text",
            "Galileo AI: Create UI designs from descriptions",
            "Figma AI plugins: Auto-generate components"
          ],
          useCases: [
            "Generate moodboards and visual concepts",
            "Create quick wireframes from user stories",
            "Generate design variations",
            "Create icons and illustrations"
          ]
        },
        template: `
          <div class="ai-design-template">
            <h3>AI Design Guide</h3>
            
            <div class="ai-section">
              <h4>1. AI Tools for Design</h4>
              <ul>
                <li><strong>Midjourney / DALL-E:</strong> Generate images and visual concepts</li>
                <li><strong>Uizard:</strong> Generate wireframes from text descriptions</li>
                <li><strong>Galileo AI:</strong> Create complete UI designs from prompts</li>
                <li><strong>Figma AI Plugins:</strong> Magician, AI Image Generator, etc.</li>
                <li><strong>ChatGPT / Claude:</strong> Generate copy, user flows, design ideas</li>
              </ul>
            </div>
            
            <div class="ai-section">
              <h4>2. Design Process with AI</h4>
              <ol>
                <li><strong>Ideation:</strong> Use ChatGPT to generate design ideas based on user stories</li>
                <li><strong>Moodboard:</strong> Generate conceptual images with Midjourney using descriptive prompts</li>
                <li><strong>Wireframes:</strong> Use Uizard or Galileo AI to create wireframes from descriptions</li>
                <li><strong>Refinement:</strong> Import to Figma and refine with manual design</li>
                <li><strong>Variations:</strong> Use AI to generate multiple variations quickly</li>
              </ol>
            </div>
            
            <div class="ai-section">
              <h4>3. Effective Prompts for Design</h4>
              <div class="prompt-examples">
                <p><strong>For Wireframes:</strong></p>
                <p>"Create a wireframe of a mobile banking app with: login screen, main dashboard with balance, recent transactions list, transfer button"</p>
                
                <p><strong>For Visual Concepts:</strong></p>
                <p>"Modern and minimalist design of a fintech app, blue and white colors, iOS style, high quality, UI/UX design"</p>
                
                <p><strong>For Icons:</strong></p>
                <p>"Credit card icon, flat design style, blue color #3B82F6, transparent background"</p>
              </div>
            </div>
            
            <div class="ai-section">
              <h4>4. Best Practices</h4>
              <ul>
                <li>Use AI to accelerate, not replace the design process</li>
                <li>Always review and refine AI outputs</li>
                <li>Combine multiple tools as needed</li>
                <li>Maintain consistency with your design system</li>
                <li>Validate with real users, don't just trust AI</li>
              </ul>
            </div>
            
            <div class="ai-section">
              <h4>5. Limitations to Consider</h4>
              <ul>
                <li>AI can generate generic designs without business context</li>
                <li>Needs manual refinement for specific details</li>
                <li>May not fully understand user needs</li>
                <li>Requires human validation and testing</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "roadmap",
        order: 16,
        name: "Product Roadmap",
        description: "Strategic visual plan of product future",
        when: "After defining vision and objectives, to communicate long-term plan",
        how: "Create a visual roadmap with epics, features and timeline organized by quarters or releases",
        example: {
          q1: ["Feature: Improved authentication", "Feature: Basic dashboard"],
          q2: ["Feature: Push notifications", "Feature: Transaction history"],
          q3: ["Feature: Multiple payment methods", "Feature: Analytics and reports"],
          themes: ["Security", "User experience", "Monetization"]
        },
        template: `
          <div class="roadmap-template">
            <h3>Product Roadmap</h3>
            
            <div class="roadmap-section">
              <h4>1. Product Vision</h4>
              <p>[Vision for 1-5 years]</p>
            </div>
            
            <div class="roadmap-section">
              <h4>2. Strategic Objectives</h4>
              <ul>
                <li>[Objective 1]</li>
                <li>[Objective 2]</li>
                <li>[Objective 3]</li>
              </ul>
            </div>
            
            <div class="roadmap-section">
              <h4>3. Timeline by Quarters/Releases</h4>
              <div class="timeline-grid">
                <div class="timeline-item">
                  <h5>Q1 [Year]</h5>
                  <ul>
                    <li>[Epic/Feature 1]</li>
                    <li>[Epic/Feature 2]</li>
                  </ul>
                </div>
                <div class="timeline-item">
                  <h5>Q2 [Year]</h5>
                  <ul>
                    <li>[Epic/Feature 1]</li>
                    <li>[Epic/Feature 2]</li>
                  </ul>
                </div>
                <div class="timeline-item">
                  <h5>Q3 [Year]</h5>
                  <ul>
                    <li>[Epic/Feature 1]</li>
                    <li>[Epic/Feature 2]</li>
                  </ul>
                </div>
                <div class="timeline-item">
                  <h5>Q4 [Year]</h5>
                  <ul>
                    <li>[Epic/Feature 1]</li>
                    <li>[Epic/Feature 2]</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div class="roadmap-section">
              <h4>4. Strategic Themes</h4>
              <ul>
                <li><strong>Theme 1:</strong> [Description]</li>
                <li><strong>Theme 2:</strong> [Description]</li>
              </ul>
            </div>
            
            <div class="roadmap-section">
              <h4>5. Success Metrics by Quarter</h4>
              <ul>
                <li><strong>Q1:</strong> [Target KPI]</li>
                <li><strong>Q2:</strong> [Target KPI]</li>
              </ul>
            </div>
            
            <div class="roadmap-section">
              <h4>6. Dependencies and Risks</h4>
              <ul>
                <li>[Dependency/Risk 1]</li>
                <li>[Dependency/Risk 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "release-plan",
        order: 17,
        name: "Release Plan",
        description: "Detailed plan for a specific release",
        when: "Before each release, to plan features, timeline and resources",
        how: "Define scope, timeline, resources, success criteria and launch plan",
        example: {
          release: "Release 1.0 - MVP",
          features: ["User registration", "Basic credit request"],
          timeline: "6 weeks",
          team: "2 developers, 1 designer, 1 QA",
          launchDate: "March 15, 2024"
        },
        template: `
          <div class="release-plan-template">
            <h3>Release Plan - [Release Name]</h3>
            
            <div class="release-section">
              <h4>1. Release Information</h4>
              <ul>
                <li><strong>Version:</strong> [X.Y.Z]</li>
                <li><strong>Name:</strong> [Descriptive name]</li>
                <li><strong>Target launch date:</strong> [Date]</li>
                <li><strong>Duration:</strong> [X weeks]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>2. Release Objectives</h4>
              <ul>
                <li>[Objective 1]</li>
                <li>[Objective 2]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>3. Included Features</h4>
              <ul>
                <li><strong>Feature 1:</strong> [Description] - [Story points]</li>
                <li><strong>Feature 2:</strong> [Description] - [Story points]</li>
                <li><strong>Feature 3:</strong> [Description] - [Story points]</li>
              </ul>
              <p><strong>Total Story Points:</strong> [X]</p>
            </div>
            
            <div class="release-section">
              <h4>4. Timeline</h4>
              <ul>
                <li><strong>Sprint 1:</strong> [Features] - [Dates]</li>
                <li><strong>Sprint 2:</strong> [Features] - [Dates]</li>
                <li><strong>QA/UAT:</strong> [Dates]</li>
                <li><strong>Launch:</strong> [Date]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>5. Team and Resources</h4>
              <ul>
                <li>Developers: [X people]</li>
                <li>Designers: [X people]</li>
                <li>QA: [X people]</li>
                <li>Other resources: [Specify]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>6. Success Criteria</h4>
              <ul>
                <li>[Criterion 1 with metric]</li>
                <li>[Criterion 2 with metric]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>7. Launch Plan</h4>
              <ul>
                <li><strong>Pre-launch:</strong> [Activities]</li>
                <li><strong>Launch:</strong> [Activities]</li>
                <li><strong>Post-launch:</strong> [Activities]</li>
              </ul>
            </div>
            
            <div class="release-section">
              <h4>8. Risks and Mitigation</h4>
              <ul>
                <li><strong>Risk 1:</strong> [Description] - Mitigation: [Action]</li>
                <li><strong>Risk 2:</strong> [Description] - Mitigation: [Action]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "feature-spec",
        order: 18,
        name: "Feature Specification",
        description: "Detailed specification of an individual feature",
        when: "For each important feature, before development",
        how: "Document functionality, behavior, edge cases, and acceptance criteria",
        example: {
          feature: "Push notification system",
          userStories: ["As a user, I want to receive notifications when my credit is approved"],
          behavior: "Notification sent immediately after approval, with option to disable",
          edgeCases: ["User without notification permissions", "Multiple simultaneous approvals"]
        },
        template: `
          <div class="feature-spec-template">
            <h3>Feature Specification - [Feature Name]</h3>
            
            <div class="spec-section">
              <h4>1. Summary</h4>
              <p>[Brief feature description]</p>
            </div>
            
            <div class="spec-section">
              <h4>2. Objective</h4>
              <p>[Why we're building this feature]</p>
            </div>
            
            <div class="spec-section">
              <h4>3. User Stories</h4>
              <ul>
                <li>As [role], I want [action] to [benefit]</li>
                <li>As [role], I want [action] to [benefit]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>4. Expected Behavior</h4>
              <ul>
                <li><strong>Main flow:</strong> [Step-by-step description]</li>
                <li><strong>Alternative flows:</strong> [Description]</li>
                <li><strong>Errors:</strong> [How they're handled]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>5. Edge Cases</h4>
              <ul>
                <li>[Edge case 1]</li>
                <li>[Edge case 2]</li>
                <li>[Edge case 3]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>6. Acceptance Criteria</h4>
              <ul>
                <li>Given [context], When [action], Then [result]</li>
                <li>Given [context], When [action], Then [result]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>7. Design/UI</h4>
              <p>[Links to Figma, mockups, wireframes]</p>
            </div>
            
            <div class="spec-section">
              <h4>8. Technical Considerations</h4>
              <ul>
                <li>[Consideration 1]</li>
                <li>[Consideration 2]</li>
              </ul>
            </div>
            
            <div class="spec-section">
              <h4>9. Success Metrics</h4>
              <ul>
                <li>[Metric 1]</li>
                <li>[Metric 2]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "uat-plan",
        order: 19,
        name: "UAT Plan (User Acceptance Testing)",
        description: "User acceptance testing plan",
        when: "Before launch, to validate product meets user expectations",
        how: "Define test scenarios, test users, approval criteria and feedback process",
        example: {
          scenarios: [
            "User completes registration and requests credit",
            "User reviews status of their request",
            "User receives approval notification"
          ],
          testUsers: "5-10 representative users from target",
          duration: "1-2 weeks",
          successCriteria: "80% of users complete main flows without issues"
        },
        template: `
          <div class="uat-plan-template">
            <h3>UAT Plan (User Acceptance Testing)</h3>
            
            <div class="uat-section">
              <h4>1. UAT Objective</h4>
              <p>[Validate that product meets user expectations and needs]</p>
            </div>
            
            <div class="uat-section">
              <h4>2. Test Users</h4>
              <ul>
                <li><strong>Quantity:</strong> [X users]</li>
                <li><strong>Profile:</strong> [Description of ideal profile]</li>
                <li><strong>Recruitment:</strong> [How they'll be recruited]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>3. Test Scenarios</h4>
              <div class="scenario-item">
                <h5>Scenario 1: [Name]</h5>
                <p><strong>Objective:</strong> [What is being tested]</p>
                <p><strong>Steps:</strong></p>
                <ol>
                  <li>[Step 1]</li>
                  <li>[Step 2]</li>
                  <li>[Step 3]</li>
                </ol>
                <p><strong>Expected result:</strong> [What should happen]</p>
              </div>
              <div class="scenario-item">
                <h5>Scenario 2: [Name]</h5>
                <p><strong>Objective:</strong> [What is being tested]</p>
                <p><strong>Steps:</strong></p>
                <ol>
                  <li>[Step 1]</li>
                  <li>[Step 2]</li>
                </ol>
                <p><strong>Expected result:</strong> [What should happen]</p>
              </div>
            </div>
            
            <div class="uat-section">
              <h4>4. Timeline</h4>
              <ul>
                <li><strong>Preparation:</strong> [Dates]</li>
                <li><strong>Execution:</strong> [Dates]</li>
                <li><strong>Analysis and reporting:</strong> [Dates]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>5. Approval Criteria</h4>
              <ul>
                <li>[Criterion 1: X% of users complete scenario]</li>
                <li>[Criterion 2: NPS > X]</li>
                <li>[Criterion 3: No critical bugs]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>6. Feedback Process</h4>
              <ul>
                <li><strong>Collection:</strong> [How feedback is collected]</li>
                <li><strong>Prioritization:</strong> [How issues are prioritized]</li>
                <li><strong>Follow-up:</strong> [How follow-up is done]</li>
              </ul>
            </div>
            
            <div class="uat-section">
              <h4>7. Tools</h4>
              <ul>
                <li>[Testing tool]</li>
                <li>[Feedback tool]</li>
                <li>[Analysis tool]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "launch-plan",
        order: 20,
        name: "Product Launch Plan",
        description: "Complete plan for product or feature launch",
        when: "Before launch, to coordinate all activities",
        how: "Define communication strategy, marketing, support, monitoring and rollback",
        example: {
          launchDate: "March 15, 2024",
          channels: ["Email marketing", "Social media", "Blog post", "Webinar"],
          support: "Support team prepared, FAQ updated, documentation ready",
          monitoring: "Metrics dashboard, alerts configured, on-call team"
        },
        template: `
          <div class="launch-plan-template">
            <h3>Product Launch Plan - [Product/Feature Name]</h3>
            
            <div class="launch-section">
              <h4>1. Launch Information</h4>
              <ul>
                <li><strong>Launch date:</strong> [Date]</li>
                <li><strong>Time:</strong> [Time]</li>
                <li><strong>Type:</strong> [Soft launch / Hard launch / Beta]</li>
                <li><strong>Target audience:</strong> [Description]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>2. Pre-Launch (T-2 weeks)</h4>
              <ul>
                <li>[ ] Prepare marketing materials</li>
                <li>[ ] Configure analytics and tracking</li>
                <li>[ ] Prepare support team</li>
                <li>[ ] Create documentation and FAQs</li>
                <li>[ ] Perform final tests</li>
                <li>[ ] Prepare communication plan</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>3. Communication Strategy</h4>
              <ul>
                <li><strong>Email:</strong> [Email plan]</li>
                <li><strong>Social Media:</strong> [Post plan]</li>
                <li><strong>Blog/Website:</strong> [Content to publish]</li>
                <li><strong>Internal Communication:</strong> [Message to team]</li>
                <li><strong>Stakeholders:</strong> [Communication to stakeholders]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>4. Launch Day</h4>
              <ul>
                <li><strong>Checklist:</strong></li>
                <li>[ ] Deploy to production</li>
                <li>[ ] Verify core functionality</li>
                <li>[ ] Activate communication/marketing</li>
                <li>[ ] Monitor real-time metrics</li>
                <li>[ ] On-call team available</li>
                <li>[ ] Communicate to users</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>5. Post-Launch (First week)</h4>
              <ul>
                <li><strong>Monitoring:</strong> [Metrics to review daily]</li>
                <li><strong>Support:</strong> [Process for addressing issues]</li>
                <li><strong>Feedback:</strong> [How to collect initial feedback]</li>
                <li><strong>Adjustments:</strong> [Quick hotfixes if needed]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>6. Rollback Plan</h4>
              <ul>
                <li><strong>Conditions for rollback:</strong> [When to rollback]</li>
                <li><strong>Process:</strong> [Steps for rollback]</li>
                <li><strong>Communication:</strong> [How to communicate rollback]</li>
              </ul>
            </div>
            
            <div class="launch-section">
              <h4>7. Success Metrics</h4>
              <ul>
                <li><strong>Day 1:</strong> [Target metrics]</li>
                <li><strong>Week 1:</strong> [Target metrics]</li>
                <li><strong>Month 1:</strong> [Target metrics]</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "stakeholder-communication",
        order: 21,
        name: "Stakeholder Communication",
        description: "Stakeholder communication plan",
        when: "Continuously, to keep stakeholders informed",
        how: "Define frequency, channels, content and format of communications",
        example: {
          stakeholders: ["C-Level", "Development team", "Marketing", "Sales"],
          frequency: "Weekly for updates, monthly for roadmap review",
          channels: ["Email", "Slack", "Presentations", "Dashboard"],
          content: "Progress, metrics, blockers, next steps"
        },
        template: `
          <div class="stakeholder-template">
            <h3>Stakeholder Communication Plan</h3>
            
            <div class="stakeholder-section">
              <h4>1. Identified Stakeholders</h4>
              <ul>
                <li><strong>Stakeholder 1:</strong> [Name/Role] - [Interest/Influence]</li>
                <li><strong>Stakeholder 2:</strong> [Name/Role] - [Interest/Influence]</li>
                <li><strong>Stakeholder 3:</strong> [Name/Role] - [Interest/Influence]</li>
              </ul>
            </div>
            
            <div class="stakeholder-section">
              <h4>2. Communication Matrix</h4>
              <table class="stakeholder-table">
                <thead>
                  <tr>
                    <th>Stakeholder</th>
                    <th>Frequency</th>
                    <th>Channel</th>
                    <th>Content</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>[Stakeholder 1]</td>
                    <td>[Weekly/Monthly]</td>
                    <td>[Email/Slack/Meeting]</td>
                    <td>[Type of information]</td>
                  </tr>
                  <tr>
                    <td>[Stakeholder 2]</td>
                    <td>[Weekly/Monthly]</td>
                    <td>[Email/Slack/Meeting]</td>
                    <td>[Type of information]</td>
                  </tr>
                </tbody>
              </table>
            </div>
            
            <div class="stakeholder-section">
              <h4>3. Weekly Update Template</h4>
              <div class="update-template">
                <h5>Product Update - [Date]</h5>
                <ul>
                  <li><strong>✅ Completed this week:</strong>
                    <ul>
                      <li>[Item 1]</li>
                      <li>[Item 2]</li>
                    </ul>
                  </li>
                  <li><strong>🚧 In progress:</strong>
                    <ul>
                      <li>[Item 1]</li>
                    </ul>
                  </li>
                  <li><strong>📊 Metrics:</strong>
                    <ul>
                      <li>[Metric 1: value]</li>
                      <li>[Metric 2: value]</li>
                    </ul>
                  </li>
                  <li><strong>⚠️ Blockers:</strong>
                    <ul>
                      <li>[Blocker 1]</li>
                    </ul>
                  </li>
                  <li><strong>📅 Next steps:</strong>
                    <ul>
                      <li>[Next step 1]</li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
            
            <div class="stakeholder-section">
              <h4>4. Regular Meetings</h4>
              <ul>
                <li><strong>Meeting 1:</strong> [Stakeholders] - [Frequency] - [Agenda]</li>
                <li><strong>Meeting 2:</strong> [Stakeholders] - [Frequency] - [Agenda]</li>
              </ul>
            </div>
            
            <div class="stakeholder-section">
              <h4>5. Communication Channels</h4>
              <ul>
                <li><strong>Email:</strong> For formal updates and documentation</li>
                <li><strong>Slack/Teams:</strong> For daily and quick communication</li>
                <li><strong>Dashboard:</strong> For real-time metrics</li>
                <li><strong>Presentations:</strong> For strategic reviews</li>
              </ul>
            </div>
          </div>
        `
      },
      {
        id: "retrospective",
        order: 22,
        name: "Sprint Retrospective Template",
        description: "Template for sprint retrospectives",
        when: "At the end of each sprint, to continuously improve",
        how: "Use formats like Start/Stop/Continue, 4Ls, or Mad/Sad/Glad to structure the retro",
        example: {
          format: "Start/Stop/Continue",
          start: ["Implement code reviews", "Use pair programming"],
          stop: ["Meetings without agenda", "Friday deploys"],
          continue: ["Daily standups", "Detailed sprint planning"]
        },
        template: `
          <div class="retrospective-template">
            <h3>Sprint Retrospective - [Sprint X]</h3>
            
            <div class="retro-section">
              <h4>1. Sprint Information</h4>
              <ul>
                <li><strong>Sprint:</strong> [Number]</li>
                <li><strong>Date:</strong> [Date]</li>
                <li><strong>Duration:</strong> [X weeks]</li>
                <li><strong>Participants:</strong> [List]</li>
              </ul>
            </div>
            
            <div class="retro-section">
              <h4>2. Start / Stop / Continue</h4>
              <div class="retro-columns">
                <div class="retro-column">
                  <h5>🚀 Start (Start doing)</h5>
                  <ul>
                    <li>[Action 1]</li>
                    <li>[Action 2]</li>
                    <li>[Action 3]</li>
                  </ul>
                </div>
                <div class="retro-column">
                  <h5>🛑 Stop (Stop doing)</h5>
                  <ul>
                    <li>[Action 1]</li>
                    <li>[Action 2]</li>
                    <li>[Action 3]</li>
                  </ul>
                </div>
                <div class="retro-column">
                  <h5>✅ Continue (Keep doing)</h5>
                  <ul>
                    <li>[Action 1]</li>
                    <li>[Action 2]</li>
                    <li>[Action 3]</li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div class="retro-section">
              <h4>3. Sprint Metrics</h4>
              <ul>
                <li><strong>Velocity:</strong> [X story points]</li>
                <li><strong>Completed:</strong> [X/Y user stories]</li>
                <li><strong>Cycle Time:</strong> [X days average]</li>
                <li><strong>Blockers:</strong> [X blockers resolved]</li>
              </ul>
            </div>
            
            <div class="retro-section">
              <h4>4. Improvement Actions</h4>
              <ul>
                <li><strong>Action 1:</strong> [Description] - Owner: [Person] - Due: [Date]</li>
                <li><strong>Action 2:</strong> [Description] - Owner: [Person] - Due: [Date]</li>
              </ul>
            </div>
            
            <div class="retro-section">
              <h4>5. Additional Notes</h4>
              <p>[Any additional observations or comments]</p>
            </div>
          </div>
        `
      }
    ]
  }
};
