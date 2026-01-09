// Información enriquecida para items específicos
const enrichedData = {
  es: {
    // Daily / Standups
    "standups": {
      title: "Daily / Standups",
      content: `
        <div class="enriched-section">
          <h3>📅 El Inicio del Día (Enfoque Táctico y Equipo)</h3>
          <p><strong>Duración:</strong> 15 minutos</p>
          <p><strong>Rol del PM:</strong> Participar como oyente para identificar impedimentos y clarificar historias.</p>
          <p><strong>Actividades:</strong></p>
          <ul>
            <li>Escuchar activamente para identificar bloqueadores</li>
            <li>Clarificar dudas sobre user stories</li>
            <li><strong>Revisar métricas y Burndown chart:</strong> Monitorear el progreso del sprint y ajustar si es necesario</li>
            <li>Identificar necesidades de apoyo del equipo</li>
          </ul>
          <p><strong>Métricas clave a revisar:</strong></p>
          <ul>
            <li>Burndown chart del sprint actual</li>
            <li>Velocidad del equipo</li>
            <li>Impedimentos identificados</li>
            <li>Progreso hacia el objetivo del sprint</li>
          </ul>
        </div>
      `
    },
    // Sprint planning
    "sprint-planning-meeting": {
      title: "Sprint Planning",
      content: `
        <div class="enriched-section">
          <h3>⏱️ Duración</h3>
          <p>Hasta <strong>4 horas</strong> para un sprint de dos semanas</p>
          <p>El PM participa activamente en la planificación para asegurar que el equipo trabaje en lo más valioso.</p>
          
          <h4>📊 Métodos de Estimación</h4>
          <div class="tool-item">
            <h4>Planning Poker</h4>
            <p>Estimación colaborativa usando cartas con valores de Fibonacci.</p>
          </div>
          <div class="tool-item">
            <h4>Bucket System</h4>
            <p>Agrupar items en buckets de tamaño similar basándose en datos históricos.</p>
          </div>
          <div class="tool-item">
            <h4>3 Values</h4>
            <p>Estimación basada en tres valores: optimista, realista, pesimista.</p>
          </div>
          <div class="tool-item">
            <h4>T-Shirt Sizing</h4>
            <p>Clasificación rápida usando tamaños: XS, S, M, L, XL.</p>
            <p><strong>Guía de Tamaños:</strong></p>
            <table class="size-table">
              <thead>
                <tr>
                  <th>Talle</th>
                  <th>Plazo</th>
                  <th>Personas</th>
                  <th>Costo</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>XS</td><td>1-4 semanas</td><td>1-2</td><td>$1.000 - $10.000</td></tr>
                <tr><td>S</td><td>2-3 meses</td><td>3-5</td><td>$10.000 - $50.000</td></tr>
                <tr><td>M</td><td>4-6 meses</td><td>6-10</td><td>$51.000 - $300.000</td></tr>
                <tr><td>L</td><td>7-12 meses</td><td>11-20</td><td>$301.000 - $1.000.000</td></tr>
                <tr><td>XL</td><td>+1 año</td><td>+20</td><td>+$1.000.000</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Base:</strong> Todas las estimaciones deben basarse en datos históricos del equipo.</p>
        </div>
      `
    },
    // Review / Retro
    "retro": {
      title: "Review y Retrospectiva",
      content: `
        <div class="enriched-section">
          <h3>⏱️ Duración</h3>
          <ul>
            <li><strong>Review:</strong> Hasta 2 horas</li>
            <li><strong>Retro:</strong> Hasta 1.5 horas</li>
          </ul>
          <p>Estas reuniones son esenciales para la mejora continua y la transparencia del equipo.</p>
        </div>
      `
    },
    // Backlog refinement / Grooming
    "backlog-tactical": {
      title: "Refinamiento del Backlog (Grooming)",
      content: `
        <div class="enriched-section">
          <h3>🎯 El Corazón del Día - Backlog Management</h3>
          <p><strong>La tarea más importante del Product Manager</strong></p>
          
          <h4>Product Backlog (PB) - DEEP</h4>
          <p>Un backlog saludable debe ser:</p>
          <ul>
            <li><strong>D</strong>etallada (Detailed): Solo el top 20% necesita detalles completos</li>
            <li><strong>E</strong>stimable (Estimable): Los items deben poder estimarse</li>
            <li><strong>E</strong>mergente (Emergent): Se actualiza continuamente</li>
            <li><strong>P</strong>riorizada (Prioritized): Ordenada por valor</li>
          </ul>
          
          <p>Contiene:</p>
          <ul>
            <li>User Stories</li>
            <li>Bugs</li>
            <li>Tasks</li>
            <li>Spikes</li>
          </ul>
          
          <h4>Estructura del Backlog (Funnel)</h4>
          <ul>
            <li><strong>Top (Ready):</strong> Items listos para el próximo sprint</li>
            <li><strong>Mitad (Refinada):</strong> Items siendo refinados</li>
            <li><strong>Fondo (Ideas):</strong> Ideas y conceptos iniciales</li>
          </ul>
          
          <h4>Principios de Salud del Backlog</h4>
          <div class="tool-item">
            <h4>Principio 80/20 (Limpieza)</h4>
            <p>Una Backlog saludable es uno pequeño y manejable. Solo el 20% del Backlog debe tener detalles. Eliminar o archivar regularmente ítems viejos o de baja prioridad. Un Backlog con 300 ítems 'por si acaso' está enfermo.</p>
          </div>
          
          <div class="tool-item">
            <h4>Profundidad Suficiente</h4>
            <p>El Backlog debe tener suficiente profundidad para al menos los próximos 2-3 Sprints. Si solo tengo historias para el próximo Sprint, tengo un riesgo de fábrica detenida.</p>
          </div>
          
          <div class="tool-item">
            <h4>Alineación con el Roadmap</h4>
            <p>Mide primero por su alineación con los OKRs y el Roadmap. Si las historias más prioritarias no contribuyen a nuestros objetivos trimestrales, la salud es baja, y debo decir 'no' o renegociar con los stakeholders.</p>
          </div>
          
          <div class="tool-item">
            <h4>Estimación Consistente</h4>
            <p>Me aseguro de que las estimaciones no sean solo números, sino que reflejen la <strong>incertidumbre</strong>. Uso los Spikes para des-riesgar las historias grandes, lo que me da confianza en la velocidad (Velocity) y mantiene la salud de las proyecciones.</p>
          </div>
          
          <p><strong>💡 Recordatorio:</strong> La salud del Backlog se mide y se gestiona proactivamente, no solo reactivamente.</p>
          
          <h4>User Stories - 3Cs</h4>
          <ul>
            <li><strong>Card:</strong> Escrita en una tarjeta o herramienta</li>
            <li><strong>Conversation:</strong> Discutida y refinada en conversaciones</li>
            <li><strong>Confirmation:</strong> Validada con criterios de aceptación</li>
          </ul>
          
          <h4>INVEST - Criterios de Calidad para User Stories</h4>
          <ul>
            <li><strong>I</strong>ndependent (Independiente)</li>
            <li><strong>N</strong>egotiable (Negociable)</li>
            <li><strong>V</strong>aluable (Valiosa)</li>
            <li><strong>E</strong>stimable (Estimable)</li>
            <li><strong>S</strong>mall (Pequeña)</li>
            <li><strong>T</strong>estable (Probable)</li>
          </ul>
          
          <h4>Criterios de Aceptación (AC)</h4>
          <p>Formato: <strong>Given/When/Then</strong></p>
          <p>Base de la automatización de pruebas y la Definition of Done (DoD)</p>
          
          <h4>Definition of Done (DoD)</h4>
          <p>Conjunto formal y compartido de criterios que todo Incremento de producto debe cumplir para ser liberado y considerado "terminado" o de calidad.</p>
          
          <h4>Tipos de Items en el Backlog</h4>
          <div class="tool-item">
            <h4>🔍 Spike</h4>
            <p><strong>En pocas palabras:</strong> "No sé cómo hacerlo, voy a investigar primero"</p>
            <p>Un Spike es una tarea de investigación o exploración técnica que se realiza cuando hay incertidumbre sobre cómo implementar algo. Su objetivo es reducir el riesgo y la incertidumbre antes de estimar o desarrollar una User Story completa.</p>
            <ul>
              <li>Se usa cuando no hay suficiente información para estimar o desarrollar</li>
              <li>Resultado esperado: conocimiento suficiente para crear una User Story estimable</li>
              <li>Ejemplo: "Investigar cómo integrar el API de pagos X"</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>🧹 Slack</h4>
            <p><strong>En pocas palabras:</strong> "Voy a limpiar la casa y mejorar procesos para ir más rápido después"</p>
            <p>Slack se refiere a tiempo dedicado a mejoras técnicas, refactorización, limpieza de código, mejoras de procesos o trabajo en deuda técnica. No entrega valor directo al usuario, pero mejora la velocidad y calidad del equipo a largo plazo.</p>
            <ul>
              <li>Mejora la capacidad del equipo para entregar valor en el futuro</li>
              <li>Incluye: refactorización, mejoras de infraestructura, automatización, documentación</li>
              <li>Ejemplo: "Refactorizar el módulo de autenticación para mejorar mantenibilidad"</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>🍣 Sashimi</h4>
            <p><strong>En pocas palabras:</strong> "La funcionalidad está terminada de principio a fin, con todo y manual"</p>
            <p>Un Sashimi es una User Story que está completamente terminada, incluyendo todos los aspectos: desarrollo, pruebas, documentación, y está lista para ser entregada al usuario. No falta nada.</p>
            <ul>
              <li>Funcionalidad completa de principio a fin</li>
              <li>Incluye: código, pruebas, documentación, manual de usuario si aplica</li>
              <li>Cumple con la Definition of Done completamente</li>
              <li>Ejemplo: Una feature que está 100% lista para producción</li>
            </ul>
          </div>
        </div>
      `
    },
    // Requirements gathering
    "gather-feedback": {
      title: "Recolección de Requisitos",
      content: `
        <div class="enriched-section">
          <h3>🎯 El Corazón del Día - Recolección de Requisitos</h3>
          <p><strong>Actividades:</strong></p>
          <ul>
            <li>Escuchar problemas y oportunidades</li>
            <li>Traducir necesidades de negocio a borradores de User Stories o Features</li>
            <li>Identificar puntos de dolor (Pain Points)</li>
            <li>Validar hipótesis con usuarios</li>
          </ul>
        </div>
      `
    },
    // Draft requirements
    "draft-requirements": {
      title: "Documentación de Requisitos",
      content: `
        <div class="enriched-section">
          <h3>📄 Tipos de Documentos</h3>
          
          <div class="doc-type">
            <h4>PRD (Product Requirements Document)</h4>
            <p><strong>Enfoque:</strong> Táctico (construcción)</p>
            <p><strong>Contenido:</strong></p>
            <ul>
              <li>Qué y cómo desde perspectiva técnica</li>
              <li>User Stories</li>
              <li>Criterios de Aceptación</li>
              <li>Flujos de usuario</li>
              <li>Diseño UX/UI</li>
              <li>Requisitos funcionales y no funcionales</li>
            </ul>
          </div>
          
          <div class="doc-type">
            <h4>BRD (Business Requirements Document)</h4>
            <p><strong>Enfoque:</strong> Estratégico (valor y negocio)</p>
            <p><strong>Contenido:</strong></p>
            <ul>
              <li>¿Por qué? y qué valor de negocio aporta</li>
              <li>Objetivos de Negocio</li>
              <li>Alcance del Proyecto</li>
              <li>Problema a resolver</li>
              <li>KPIs</li>
              <li>Riesgos</li>
              <li>Impacto financiero</li>
            </ul>
          </div>
        </div>
      `
    },
    // Risk Management
    "risk-management": {
      title: "Gestión e Identificación de Riesgos",
      content: `
        <div class="enriched-section">
          <h3>⚠️ Gestión de Riesgos</h3>
          <p>La gestión de riesgos consiste en cinco pasos que deben realizarse de forma proactiva:</p>
          
          <div class="tool-item">
            <h4>1. Identificación de Riesgos</h4>
            <p><strong>Qué es:</strong> Usar diversas técnicas para identificar todos los riesgos potenciales.</p>
            <p><strong>Cómo hacerlo:</strong></p>
            <ul>
              <li>Los miembros del equipo Scrum deben intentar identificar todos los riesgos que podrían impactar el proyecto</li>
              <li>Mirar el proyecto desde diferentes perspectivas usando una variedad de técnicas</li>
              <li>Realizar esta actividad a lo largo de todo el proyecto</li>
              <li>Los riesgos identificados se convierten en inputs para varios procesos Scrum:
                <ul>
                  <li>Create Prioritized Product Backlog</li>
                  <li>Groom Prioritized Product Backlog</li>
                  <li>Demonstrate and Validate Sprint</li>
                </ul>
              </li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>2. Evaluación de Riesgos</h4>
            <p><strong>Qué es:</strong> Evaluar y estimar los riesgos identificados.</p>
            <p><strong>Consideraciones:</strong></p>
            <ul>
              <li>Probabilidad de ocurrencia</li>
              <li>Impacto en el proyecto/producto</li>
              <li>Urgencia</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>3. Priorización de Riesgos</h4>
            <p><strong>Qué es:</strong> Priorizar riesgos para incluirlos en el Prioritized Product Backlog.</p>
            <p><strong>Acción:</strong> Los riesgos de alta prioridad deben convertirse en items del backlog.</p>
          </div>
          
          <div class="tool-item">
            <h4>4. Mitigación de Riesgos</h4>
            <p><strong>Qué es:</strong> Desarrollar una estrategia apropiada para lidiar con el riesgo.</p>
            <p><strong>Estrategias comunes:</strong></p>
            <ul>
              <li>Evitar el riesgo</li>
              <li>Mitigar el riesgo</li>
              <li>Transferir el riesgo</li>
              <li>Aceptar el riesgo</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>5. Comunicación de Riesgos</h4>
            <p><strong>Qué es:</strong> Comunicar los hallazgos de los primeros cuatro pasos a los stakeholders apropiados y determinar su percepción respecto a los eventos inciertos.</p>
            <p><strong>Importante:</strong> La comunicación proactiva de riesgos es clave para la gestión exitosa del proyecto.</p>
          </div>
        </div>
      `
    },
    // User Stories
    "user-stories": {
      title: "User Stories",
      content: `
        <div class="enriched-section">
          <h3>📝 User Stories, Épicas y Temas</h3>
          
          <div class="tool-item">
            <h4>Temas (Themes)</h4>
            <p>Colección de épicas relacionadas. Agrupaciones estratégicas de alto nivel.</p>
          </div>
          
          <div class="tool-item">
            <h4>Épicas (Epics)</h4>
            <p>Funcionalidades grandes que se dividen en múltiples User Stories.</p>
          </div>
          
          <div class="tool-item">
            <h4>User Stories (US)</h4>
            <p>Requisito funcional en lenguaje común. La unidad básica de trabajo en desarrollo ágil.</p>
            <p><strong>Componentes:</strong></p>
            <ul>
              <li>Descripción de funcionalidad desde perspectiva del usuario</li>
              <li>Criterios de Aceptación</li>
              <li>Flujos de usuario</li>
              <li>Diseño UX/UI</li>
              <li>Requisitos funcionales y no funcionales</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>Tareas (Tasks)</h4>
            <p>El "cómo" de las actividades. Descomposición técnica de las User Stories.</p>
            <p><strong>Metodología SMART:</strong></p>
            <ul>
              <li><strong>S</strong>pecific (Específica)</li>
              <li><strong>M</strong>easurable (Medible)</li>
              <li><strong>A</strong>chievable (Alcanzable)</li>
              <li><strong>R</strong>elevant (Relevante)</li>
              <li><strong>T</strong>ime boxed (Con límite de tiempo)</li>
            </ul>
          </div>
        </div>
      `
    },
    // Customer feedback / User feedback
    "customer-feedback": {
      title: "Feedback de Usuarios",
      content: `
        <div class="enriched-section">
          <h3>🌅 La Tarde - Estrategia y Comunicación Externa</h3>
          <p><strong>Objetivo:</strong> Obtener feedback de los usuarios para ajustar la prioridad del Backlog.</p>
          
          <h4>Métodos de Recolección:</h4>
          <ul>
            <li>Revisar datos de uso de la herramienta (métricas de éxito)</li>
            <li>Participar en sesiones de User Acceptance Testing (UAT)</li>
            <li>Entrevistas con usuarios</li>
            <li>Encuestas y cuestionarios</li>
            <li>Análisis de comportamiento en el producto</li>
          </ul>
          
          <p><strong>Resultado:</strong> Este feedback se utiliza para ajustar la prioridad del Backlog.</p>
        </div>
      `
    },
    // Roadmap - usando review-dependencies como punto de entrada
    "review-dependencies": {
      title: "Roadmap de Producto",
      content: `
        <div class="enriched-section">
          <h3>🗺️ Planificación Ágil - Jerarquía</h3>
          
          <div class="tool-item">
            <h4>1. Visión del Producto</h4>
            <p><strong>Preguntas clave:</strong> ¿Qué es? ¿Quién lo usará? ¿Por qué? ¿Cómo respalda la estrategia de la organización?</p>
            <p><strong>Horizonte:</strong> De 1 a 5 años</p>
            <p><strong>Revisión:</strong> Anual</p>
          </div>
          
          <div class="tool-item">
            <h4>2. Roadmap</h4>
            <p><strong>Contenido:</strong> Requisitos de alto nivel del producto y los plazos para los lanzamientos.</p>
            <p><strong>Propósito:</strong> Permite alinear a los interesados (stakeholders).</p>
            <p><strong>Revisión:</strong> Semestral u On-demand</p>
            <p><strong>Componentes:</strong></p>
            <ul>
              <li>Temas (Themes) o Objetivos</li>
              <li>Épicas o Features</li>
              <li>Marco de Tiempo</li>
              <li>Métricas de Éxito (KPIs)</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>3. Lanzamiento (Release)</h4>
            <p><strong>Contenido:</strong> Cronograma de alto nivel para los lanzamientos.</p>
            <p><strong>Revisión:</strong> Trimestral</p>
          </div>
          
          <div class="tool-item">
            <h4>4. Wave</h4>
            <p><strong>Contenido:</strong> Épicas e historias de usuario detalladas.</p>
            <p><strong>Revisión:</strong> Mensual</p>
          </div>
          
          <div class="tool-item">
            <h4>5. Iteración (Sprint)</h4>
            <p><strong>Contenido:</strong> Objetivos, tareas y requisitos de la iteración.</p>
            <p><strong>Revisión:</strong> Al final de cada iteración</p>
          </div>
          
          <div class="tool-item">
            <h4>6. Día</h4>
            <p><strong>Contenido:</strong> Actividades a revisar durante el día.</p>
            <p><strong>Revisión:</strong> Diaria</p>
          </div>
          
          <h4>Relación con el Backlog:</h4>
          <p>La línea más detallada del Roadmap (el corto plazo) es lo que alimenta nuestro Product Backlog. Mantenemos el Roadmap a nivel de Épicas/Temas, mientras que el Backlog contiene las User Stories listas para la ejecución.</p>
        </div>
      `
    },
    // Company Priorities / Vision
    "company-priorities-item": {
      title: "Visión del Producto",
      content: `
        <div class="enriched-section">
          <h3>🔮 Visión del Producto</h3>
          <p><strong>Preguntas clave:</strong></p>
          <ul>
            <li>¿Qué es el producto?</li>
            <li>¿Quién lo usará?</li>
            <li>¿Por qué lo necesitan?</li>
            <li>¿Cómo respalda la estrategia de la organización?</li>
          </ul>
          
          <p><strong>Horizonte:</strong> De 1 a 5 años</p>
          <p><strong>Revisión:</strong> Anual</p>
          
          <h4>Actividades:</h4>
          <ul>
            <li>Definir y comunicar la visión</li>
            <li>Actualizar el Roadmap</li>
            <li>Preparar comunicaciones para stakeholders sobre qué se lanzará pronto</li>
            <li>Definir qué métricas esperamos impactar</li>
            <li>Alinear objetivos del producto con objetivos de negocio</li>
          </ul>
        </div>
      `
    },
    // Research - User Personas, User Journey, etc.
    "research-strategic": {
      title: "Descubrimiento y Definición",
      content: `
        <div class="enriched-section">
          <h3>🔍 Herramientas de Descubrimiento</h3>
          
          <div class="tool-item">
            <h4>User Persona (Persona de Usuario)</h4>
            <p><strong>Herramienta:</strong> FigJam Whiteboards</p>
            <p>Representación semificticia y arquetípica de un grupo significativo de usuarios, basada en datos reales y entrevistas.</p>
            <p>Ayuda a entender necesidades, comportamientos y motivaciones de los usuarios.</p>
          </div>
          
          <div class="tool-item">
            <h4>User Journey (Viaje del Usuario)</h4>
            <p>Un diagrama que mapea los pasos (fases), interacciones, emociones y puntos débiles que experimenta un usuario al tratar de alcanzar una meta específica con tu producto o servicio.</p>
            
            <h5>📋 Cómo hacer un User Journey:</h5>
            <ol>
              <li><strong>Define la Persona:</strong> Identifica el usuario específico para el cual mapearás el viaje</li>
              <li><strong>Identifica el Objetivo:</strong> ¿Qué meta quiere alcanzar el usuario?</li>
              <li><strong>Mapea las Fases (Personaliza según tu producto):</strong>
                <ul>
                  <li><strong>Framework común:</strong> Conciencia → Consideración → Decisión → Uso → Lealtad</li>
                  <li><strong>B2B:</strong> Descubrimiento → Evaluación → Prueba → Compra → Implementación → Renovación</li>
                  <li><strong>SaaS:</strong> Descubrimiento → Prueba gratuita → Conversión → Onboarding → Uso → Expansión</li>
                  <li><strong>Apps móviles:</strong> Descarga → Primer uso → Activación → Uso regular → Compartir</li>
                  <li><strong>E-commerce:</strong> Búsqueda → Comparación → Selección → Compra → Entrega → Post-compra</li>
                </ul>
                <p><strong>💡 Importante:</strong> Las fases NO son fijas. Debes adaptarlas al flujo real de tus usuarios.</p>
              </li>
              <li><strong>Para cada fase, documenta:</strong>
                <ul>
                  <li><strong>Acciones:</strong> Qué hace el usuario</li>
                  <li><strong>Pensamientos:</strong> Qué piensa en cada momento</li>
                  <li><strong>Emociones:</strong> Cómo se siente (positivo/negativo)</li>
                  <li><strong>Puntos de contacto:</strong> Dónde interactúa con el producto/servicio</li>
                  <li><strong>Oportunidades:</strong> Dónde podemos mejorar la experiencia</li>
                </ul>
              </li>
              <li><strong>Identifica Pain Points:</strong> Momentos de frustración o dificultad</li>
              <li><strong>Identifica Momentos de Éxito:</strong> Puntos donde el usuario se siente satisfecho</li>
            </ol>
            
            <p><strong>Propósito:</strong> Identificar los puntos de dolor (Pain Points) y las oportunidades de mejora para diseñar una mejor experiencia de usuario.</p>
          </div>
          
          <div class="tool-item">
            <h4>Impact Mapping (Mapeo de Impacto)</h4>
            <p>Técnica de planificación visual que conecta el Objetivo del Negocio con las Acciones que el equipo debe realizar, enfocándose en el Impacto que se desea lograr en el comportamiento de los actores clave.</p>
            
            <h5>📋 Cómo hacer un Impact Mapping:</h5>
            <ol>
              <li><strong>PARA QUÉ (Why - Objetivo):</strong>
                <ul>
                  <li>Define la meta usando criterios SMART (Specific, Measurable, Attainable, Relevant, Time Based)</li>
                  <li>Ejemplo: "Poder otorgar créditos a las mujeres que trabajan en el Fonacot"</li>
                </ul>
              </li>
              <li><strong>PERSONAS (Who - Actores):</strong>
                <ul>
                  <li>Identifica los actores que pueden tener un impacto en el resultado</li>
                  <li>Ejemplo: "Analistas de ventanilla del módulo de Originación"</li>
                </ul>
              </li>
              <li><strong>IMPACTO (What - Cambio de comportamiento):</strong>
                <ul>
                  <li>Define cómo queremos que cambie el comportamiento del actor (positivo o negativo)</li>
                  <li>Ejemplo: "Módulo de Originación"</li>
                </ul>
              </li>
              <li><strong>QUÉ (How - Entregables):</strong>
                <ul>
                  <li>Lista los entregables para generar impacto: Épicas, características, historias de usuario</li>
                  <li>Ejemplo: "Ofrecer siempre el producto 319 a mujeres empleadas del Fonacot"</li>
                </ul>
              </li>
            </ol>
            
            <p><strong>Propósito:</strong> Esencial para evitar el desarrollo de funcionalidades inútiles y asegurar que cada feature contribuya al objetivo de negocio.</p>
          </div>
          
          <div class="tool-item">
            <h4>User Story Mapping (Mapeo de Historias de Usuario)</h4>
            <p>Una técnica visual que organiza las User Stories en un mapa bidimensional:</p>
            <ul>
              <li><strong>Eje horizontal (Backbone/Espina Dorsal):</strong> Muestra la secuencia de actividades del usuario</li>
              <li><strong>Eje vertical:</strong> Muestra la prioridad y el detalle</li>
            </ul>
            
            <h5>📋 Cómo hacer un User Story Map:</h5>
            <ol>
              <li><strong>Define el Backbone (Espina Dorsal):</strong>
                <ul>
                  <li>En la parte superior, crea tarjetas azules con las actividades de alto nivel del usuario</li>
                  <li>Ejemplo: "Ofrecer siempre el producto 319 a mujeres empleadas del Fonacot"</li>
                  <li>Estas representan el flujo principal del usuario</li>
                </ul>
              </li>
              <li><strong>Descompón en User Stories:</strong>
                <ul>
                  <li>Debajo de cada actividad, crea tarjetas amarillas con User Stories más detalladas</li>
                  <li>Ejemplo: "Identificar el género del trabajador Fonacot, en específico el femenino"</li>
                  <li>Organízalas de izquierda a derecha siguiendo el flujo del usuario</li>
                </ul>
              </li>
              <li><strong>Prioriza Verticalmente:</strong>
                <ul>
                  <li>Las historias más importantes van arriba</li>
                  <li>Las menos críticas van abajo</li>
                </ul>
              </li>
              <li><strong>Define Releases:</strong>
                <ul>
                  <li>Dibuja líneas horizontales para separar los releases</li>
                  <li>Release 1 (MVP): Historias esenciales para el primer lanzamiento</li>
                  <li>Release 2: Mejoras y funcionalidades adicionales</li>
                  <li>Cada release debe entregar valor independiente</li>
                </ul>
              </li>
              <li><strong>Valida y Refina:</strong>
                <ul>
                  <li>Revisa que cada release tenga sentido por sí solo</li>
                  <li>Asegúrate de que el flujo del usuario sea coherente</li>
                  <li>Actualiza el mapa conforme aprendes más sobre el usuario</li>
                </ul>
              </li>
            </ol>
            
            <p><strong>Propósito:</strong> Para definir y visualizar el Roadmap de forma sencilla, agrupando historias que definen las versiones o lanzamientos (Releases) del producto (por ejemplo, el MVP).</p>
          </div>
          
          <div class="tool-item">
            <h4>AARRR (Pirate Metrics) - Cómo Medir</h4>
            <p>Framework de métricas de crecimiento del producto. Cada letra representa una etapa del funnel:</p>
            <ul>
              <li><strong>Acquisition (Adquisición):</strong>
                <ul>
                  <li><strong>Qué mide:</strong> Cómo los usuarios encuentran tu producto</li>
                  <li><strong>Métricas:</strong> Tráfico web, CTR (Click Through Rate), costo por adquisición (CPA), nuevos leads</li>
                  <li><strong>Cómo medir:</strong> Google Analytics, herramientas de marketing, tracking de campañas</li>
                </ul>
              </li>
              <li><strong>Activation (Activación):</strong>
                <ul>
                  <li><strong>Qué mide:</strong> Si los usuarios tienen una primera experiencia exitosa</li>
                  <li><strong>Métricas:</strong> Tasa de conversión de registro, tiempo en la plataforma, uso de una funcionalidad clave por primera vez</li>
                  <li><strong>Cómo medir:</strong> Eventos de producto, análisis de comportamiento, funnels de conversión</li>
                </ul>
              </li>
              <li><strong>Retention (Retención):</strong>
                <ul>
                  <li><strong>Qué mide:</strong> Si los usuarios regresan y siguen usando el producto</li>
                  <li><strong>Métricas:</strong> DAU/MAU (Usuarios activos diarios/mensuales), tasa de abandono (Churn rate), frecuencia de uso</li>
                  <li><strong>Cómo medir:</strong> Análisis de cohortes, cálculos de retención D1, D7, D30</li>
                </ul>
              </li>
              <li><strong>Referral (Referencia):</strong>
                <ul>
                  <li><strong>Qué mide:</strong> Si los usuarios recomiendan el producto a otros</li>
                  <li><strong>Métricas:</strong> Net Promoter Score (NPS), invitaciones enviadas, coeficiente viral</li>
                  <li><strong>Cómo medir:</strong> Encuestas NPS, tracking de referidos, análisis de compartidos</li>
                </ul>
              </li>
              <li><strong>Revenue (Ingresos):</strong>
                <ul>
                  <li><strong>Qué mide:</strong> Cómo el producto genera ingresos</li>
                  <li><strong>Métricas:</strong> Customer Lifetime Value (CLV), ARPU (Ingreso promedio por usuario), ingresos recurrentes mensuales (MRR)</li>
                  <li><strong>Cómo medir:</strong> Sistemas de facturación, análisis financiero, proyecciones de ingresos</li>
                </ul>
              </li>
            </ul>
            <p><strong>Uso:</strong> Monitorea cada etapa para identificar dónde se pierden usuarios y optimizar el funnel completo.</p>
          </div>
          
          <div class="tool-item">
            <h4>Otras Metodologías</h4>
            <ul>
              <li><strong>Design Thinking:</strong> Metodología centrada en el usuario</li>
              <li><strong>Management 3.0:</strong> Enfoque de gestión ágil</li>
            </ul>
          </div>
          
          <h4>🛠️ Herramientas Comunes</h4>
          <div class="tools-grid">
            <div class="tool-tag clickable-tool" data-tool="jira">Jira</div>
            <div class="tool-tag">Confluence</div>
            <div class="tool-tag">Trello</div>
            <div class="tool-tag">Monday</div>
            <div class="tool-tag">Project</div>
            <div class="tool-tag">DOT Project</div>
            <div class="tool-tag">Figma</div>
            <div class="tool-tag">FigJam</div>
          </div>
        </div>
      `
    },
    // Jira Tool Details
    "jira-tool": {
      title: "Jira - Configuración y Métricas",
      content: `
        <div class="enriched-section">
          <h3>🛠️ Jira: Elementos Clave para Métricas</h3>
          
          <div class="tool-item">
            <h4>Columna (Column)</h4>
            <p><strong>Qué es:</strong> Visual en el tablero. Agrupa uno o más statuses.</p>
            <p><strong>Ejemplos:</strong> "To Do", "En curso", "Finalizados"</p>
            <p><strong>Quién lo define:</strong> Tú en el tablero Kanban/Scrum</p>
            <p><strong>Uso en métricas:</strong> No afecta métricas por sí sola</p>
          </div>
          
          <div class="tool-item">
            <h4>Status (Estatus personalizado)</h4>
            <p><strong>Qué es:</strong> Paso del flujo de trabajo. Cada uno se asigna a una columna.</p>
            <p><strong>Ejemplos:</strong> "QA", "In Review", "Canceled", "Released"</p>
            <p><strong>Quién lo define:</strong> Tú (workflow)</p>
            <p><strong>Uso en métricas:</strong> Solo si se combina con categoría y resolución</p>
          </div>
          
          <div class="tool-item">
            <h4>Status Category</h4>
            <p><strong>Qué es:</strong> Categoría <em>interna</em> de Jira. Solo puede ser una de tres.</p>
            <p><strong>Ejemplos:</strong> <code>To Do</code>, <code>In Progress</code>, <code>Done</code></p>
            <p><strong>Quién lo define:</strong> Jira (la eliges al crear el status)</p>
            <p><strong>Uso en métricas:</strong> <strong>Sí</strong>, Jira usa esto en burndown, SLA, velocity, etc.</p>
          </div>
          
          <div class="tool-item">
            <h4>Resolution</h4>
            <p><strong>Qué es:</strong> Explica <strong>por qué</strong> se cerró el ticket. Solo se aplica si el issue se "cierra".</p>
            <p><strong>Ejemplos:</strong> "Done", "Won't Do", "Duplicate"</p>
            <p><strong>Quién lo define:</strong> Tú (en workflow o manual)</p>
            <p><strong>Uso en métricas:</strong> <strong>Sí</strong>, Jira requiere resolution para contar como "cerrado"</p>
          </div>
          
          <div class="tool-item">
            <h4>💡 Recomendación</h4>
            <p>Para que Jira calcule correctamente las métricas (burndown, velocity, SLA), asegúrate de:</p>
            <ul>
              <li>Configurar correctamente las <strong>Status Categories</strong> al crear cada status</li>
              <li>Usar <strong>Resolution</strong> cuando cierres issues</li>
              <li>Las columnas son solo visuales, no afectan métricas directamente</li>
            </ul>
          </div>
        </div>
      `
    },
    // POC / MVP
    "research-tactical": {
      title: "POC y MVP",
      content: `
        <div class="enriched-section">
          <h3>🚀 POC y MVP</h3>
          
          <div class="concept-item">
            <h4>POC (Proof of Concept)</h4>
            <p><strong>Propósito:</strong> Probar la viabilidad de una idea o concepto</p>
            <p><strong>Pregunta clave:</strong> ¿Podemos construirlo?</p>
            <p><strong>Resultado:</strong> Un prototipo técnico o experimento desechable</p>
            <p><strong>Naturaleza:</strong> Actividad de descubrimiento</p>
          </div>
          
          <div class="concept-item">
            <h4>MVP (Minimum Viable Product)</h4>
            <p><strong>Propósito:</strong> Entregar la funcionalidad mínima que crea valor para el usuario final y genera feedback</p>
            <p><strong>Pregunta clave:</strong> ¿Lo usarán los clientes?</p>
            <p><strong>Resultado:</strong> Un producto funcional</p>
            <p><strong>Naturaleza:</strong> Primera versión de un producto</p>
          </div>
        </div>
      `
    },
    // Priorización
    "prioritise-stories": {
      title: "Priorización",
      content: `
        <div class="enriched-section">
          <h3>🎯 Priorización Implacable</h3>
          <p><strong>Principio clave:</strong> Asegurar que el equipo trabaje en lo más valioso</p>
          
          <h4>Factores a considerar:</h4>
          <ul>
            <li>Valor de negocio</li>
            <li>Impacto en el usuario</li>
            <li>Esfuerzo requerido</li>
            <li>Dependencias técnicas</li>
            <li>Riesgos</li>
            <li>Feedback de usuarios</li>
            <li>Métricas de éxito (KPIs)</li>
          </ul>
          
          <p>La priorización es una actividad continua que se ajusta basándose en feedback, métricas y cambios en el contexto del negocio.</p>
        </div>
      `
    },
    // Transparencia
    "socialise-present": {
      title: "Transparencia Continua",
      content: `
        <div class="enriched-section">
          <h3>💡 Transparencia Continua</h3>
          <p><strong>Principio clave:</strong> Asegurar que todos, desde el desarrollador hasta el CEO, entiendan:</p>
          <ul>
            <li><strong>Qué</strong> se va a construir</li>
            <li><strong>Por qué</strong> se va a construir</li>
            <li><strong>Cuándo</strong> se va a construir</li>
          </ul>
          
          <h4>Métodos de comunicación:</h4>
          <ul>
            <li>Presentaciones del roadmap</li>
            <li>Comunicaciones a stakeholders</li>
            <li>Actualizaciones regulares del progreso</li>
            <li>Compartir métricas y resultados</li>
            <li>Documentación clara y accesible</li>
          </ul>
        </div>
      `
    }
  },
  en: {
    // Daily / Standups
    "standups": {
      title: "Daily / Standups",
      content: `
        <div class="enriched-section">
          <h3>📅 Start of Day (Tactical Focus and Team)</h3>
          <p><strong>Duration:</strong> 15 minutes</p>
          <p><strong>PM Role:</strong> Participate as a listener to identify impediments and clarify stories.</p>
          <p><strong>Activities:</strong></p>
          <ul>
            <li>Actively listen to identify blockers</li>
            <li>Clarify doubts about user stories</li>
            <li>Review metrics and Burndown chart</li>
            <li>Identify team support needs</li>
          </ul>
        </div>
      `
    },
    // Sprint planning
    "sprint-planning-meeting": {
      title: "Sprint Planning",
      content: `
        <div class="enriched-section">
          <h3>⏱️ Duration</h3>
          <p>Up to <strong>4 hours</strong> for a two-week sprint</p>
          <p>The PM actively participates in planning to ensure the team works on the most valuable items.</p>
          
          <h4>📊 Estimation Methods</h4>
          <div class="tool-item">
            <h4>Planning Poker</h4>
            <p>Collaborative estimation using cards with Fibonacci values.</p>
          </div>
          <div class="tool-item">
            <h4>Bucket System</h4>
            <p>Group items into similar-sized buckets based on historical data.</p>
          </div>
          <div class="tool-item">
            <h4>3 Values</h4>
            <p>Estimation based on three values: optimistic, realistic, pessimistic.</p>
          </div>
          <div class="tool-item">
            <h4>T-Shirt Sizing</h4>
            <p>Quick classification using sizes: XS, S, M, L, XL.</p>
            <p><strong>Size Guide:</strong></p>
            <table class="size-table">
              <thead>
                <tr>
                  <th>Size</th>
                  <th>Timeline</th>
                  <th>People</th>
                  <th>Cost</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>XS</td><td>1-4 weeks</td><td>1-2</td><td>$1,000 - $10,000</td></tr>
                <tr><td>S</td><td>2-3 months</td><td>3-5</td><td>$10,000 - $50,000</td></tr>
                <tr><td>M</td><td>4-6 months</td><td>6-10</td><td>$51,000 - $300,000</td></tr>
                <tr><td>L</td><td>7-12 months</td><td>11-20</td><td>$301,000 - $1,000,000</td></tr>
                <tr><td>XL</td><td>+1 year</td><td>+20</td><td>+$1,000,000</td></tr>
              </tbody>
            </table>
          </div>
          <p><strong>Base:</strong> All estimates should be based on team historical data.</p>
        </div>
      `
    },
    // Review / Retro
    "retro": {
      title: "Review and Retrospective",
      content: `
        <div class="enriched-section">
          <h3>⏱️ Duration</h3>
          <ul>
            <li><strong>Review:</strong> Up to 2 hours</li>
            <li><strong>Retro:</strong> Up to 1.5 hours</li>
          </ul>
          <p>These meetings are essential for continuous improvement and team transparency.</p>
        </div>
      `
    },
    // Backlog refinement / Grooming
    "backlog-tactical": {
      title: "Backlog Refinement (Grooming)",
      content: `
        <div class="enriched-section">
          <h3>🎯 Heart of the Day - Backlog Management</h3>
          <p><strong>The most important task for a Product Manager</strong></p>
          
          <h4>Product Backlog (PB) - DEEP</h4>
          <p>A healthy backlog should be:</p>
          <ul>
            <li><strong>D</strong>etailed: Only the top 20% needs complete details</li>
            <li><strong>E</strong>stimable: Items must be estimable</li>
            <li><strong>E</strong>mergent: Continuously updated</li>
            <li><strong>P</strong>rioritized: Ordered by value</li>
          </ul>
          
          <p>Contains:</p>
          <ul>
            <li>User Stories</li>
            <li>Bugs</li>
            <li>Tasks</li>
            <li>Spikes</li>
          </ul>
          
          <h4>Backlog Structure (Funnel)</h4>
          <ul>
            <li><strong>Top (Ready):</strong> Items ready for next sprint</li>
            <li><strong>Middle (Refined):</strong> Items being refined</li>
            <li><strong>Bottom (Ideas):</strong> Initial ideas and concepts</li>
          </ul>
          
          <h4>Backlog Health Principles</h4>
          <div class="tool-item">
            <h4>80/20 Principle (Cleanup)</h4>
            <p>A healthy Backlog is small and manageable. Only 20% of the Backlog should have details. Regularly delete or archive old or low-priority items. A Backlog with 300 items 'just in case' is sick.</p>
          </div>
          
          <div class="tool-item">
            <h4>Sufficient Depth</h4>
            <p>The Backlog must have sufficient depth for at least the next 2-3 Sprints. If I only have stories for the next Sprint, I have a risk of stopped factory.</p>
          </div>
          
          <div class="tool-item">
            <h4>Roadmap Alignment</h4>
            <p>Measure first by alignment with OKRs and Roadmap. If the highest priority stories don't contribute to our quarterly objectives, health is low, and I must say 'no' or renegotiate with stakeholders.</p>
          </div>
          
          <div class="tool-item">
            <h4>Consistent Estimation</h4>
            <p>I ensure that estimates are not just numbers, but reflect <strong>uncertainty</strong>. I use Spikes to de-risk large stories, which gives me confidence in velocity (Velocity) and maintains the health of projections.</p>
          </div>
          
          <p><strong>💡 Reminder:</strong> Backlog health is measured and managed proactively, not just reactively.</p>
          
          <h4>User Stories - 3Cs</h4>
          <ul>
            <li><strong>Card:</strong> Written on a card or tool</li>
            <li><strong>Conversation:</strong> Discussed and refined in conversations</li>
            <li><strong>Confirmation:</strong> Validated with acceptance criteria</li>
          </ul>
          
          <h4>INVEST - Quality Criteria for User Stories</h4>
          <ul>
            <li><strong>I</strong>ndependent</li>
            <li><strong>N</strong>egotiable</li>
            <li><strong>V</strong>aluable</li>
            <li><strong>E</strong>stimable</li>
            <li><strong>S</strong>mall</li>
            <li><strong>T</strong>estable</li>
          </ul>
          
          <h4>Acceptance Criteria (AC)</h4>
          <p>Format: <strong>Given/When/Then</strong></p>
          <p>Base for test automation and Definition of Done (DoD)</p>
          
          <h4>Definition of Done (DoD)</h4>
          <p>Formal and shared set of criteria that every product increment must meet to be released and considered "done" or of quality.</p>
          
          <h4>Types of Backlog Items</h4>
          <div class="tool-item">
            <h4>🔍 Spike</h4>
            <p><strong>In a few words:</strong> "I don't know how to do it, I'm going to investigate first"</p>
            <p>A Spike is a research or technical exploration task performed when there is uncertainty about how to implement something. Its goal is to reduce risk and uncertainty before estimating or developing a complete User Story.</p>
            <ul>
              <li>Used when there isn't enough information to estimate or develop</li>
              <li>Expected outcome: sufficient knowledge to create an estimable User Story</li>
              <li>Example: "Research how to integrate payment API X"</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>🧹 Slack</h4>
            <p><strong>In a few words:</strong> "I'm going to clean the house and improve processes to go faster later"</p>
            <p>Slack refers to time dedicated to technical improvements, refactoring, code cleanup, process improvements, or technical debt work. It doesn't deliver direct value to the user, but improves the team's speed and quality in the long term.</p>
            <ul>
              <li>Improves the team's ability to deliver value in the future</li>
              <li>Includes: refactoring, infrastructure improvements, automation, documentation</li>
              <li>Example: "Refactor authentication module to improve maintainability"</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>🍣 Sashimi</h4>
            <p><strong>In a few words:</strong> "The functionality is finished from beginning to end, with everything and manual"</p>
            <p>A Sashimi is a User Story that is completely finished, including all aspects: development, testing, documentation, and is ready to be delivered to the user. Nothing is missing.</p>
            <ul>
              <li>Complete functionality from beginning to end</li>
              <li>Includes: code, tests, documentation, user manual if applicable</li>
              <li>Fully meets the Definition of Done</li>
              <li>Example: A feature that is 100% ready for production</li>
            </ul>
          </div>
        </div>
      `
    },
    // Requirements gathering
    "gather-feedback": {
      title: "Requirements Gathering",
      content: `
        <div class="enriched-section">
          <h3>🎯 Heart of the Day - Requirements Gathering</h3>
          <p><strong>Activities:</strong></p>
          <ul>
            <li>Listen to problems and opportunities</li>
            <li>Translate business needs into User Stories or Features drafts</li>
            <li>Identify pain points</li>
            <li>Validate hypotheses with users</li>
          </ul>
        </div>
      `
    },
    // Draft requirements
    "draft-requirements": {
      title: "Requirements Documentation",
      content: `
        <div class="enriched-section">
          <h3>📄 Document Types</h3>
          
          <div class="doc-type">
            <h4>PRD (Product Requirements Document)</h4>
            <p><strong>Focus:</strong> Tactical (construction)</p>
            <p><strong>Content:</strong></p>
            <ul>
              <li>What and how from a technical perspective</li>
              <li>User Stories</li>
              <li>Acceptance Criteria</li>
              <li>User flows</li>
              <li>UX/UI Design</li>
              <li>Functional and non-functional requirements</li>
            </ul>
          </div>
          
          <div class="doc-type">
            <h4>BRD (Business Requirements Document)</h4>
            <p><strong>Focus:</strong> Strategic (value and business)</p>
            <p><strong>Content:</strong></p>
            <ul>
              <li>Why? and what business value it provides</li>
              <li>Business Objectives</li>
              <li>Project Scope</li>
              <li>Problem to solve</li>
              <li>KPIs</li>
              <li>Risks</li>
              <li>Financial impact</li>
            </ul>
          </div>
        </div>
      `
    },
    // User Stories
    "user-stories": {
      title: "User Stories",
      content: `
        <div class="enriched-section">
          <h3>📝 User Stories, Epics and Themes</h3>
          
          <div class="tool-item">
            <h4>Themes</h4>
            <p>Collection of related epics. High-level strategic groupings.</p>
          </div>
          
          <div class="tool-item">
            <h4>Epics</h4>
            <p>Large functionalities that are divided into multiple User Stories.</p>
          </div>
          
          <div class="tool-item">
            <h4>User Stories (US)</h4>
            <p>Functional requirement in common language. The basic unit of work in agile development.</p>
            <p><strong>Components:</strong></p>
            <ul>
              <li>Description of functionality from user perspective</li>
              <li>Acceptance Criteria</li>
              <li>User flows</li>
              <li>UX/UI Design</li>
              <li>Functional and non-functional requirements</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>Tasks</h4>
            <p>The "how" of activities. Technical breakdown of User Stories.</p>
            <p><strong>SMART Methodology:</strong></p>
            <ul>
              <li><strong>S</strong>pecific</li>
              <li><strong>M</strong>easurable</li>
              <li><strong>A</strong>chievable</li>
              <li><strong>R</strong>elevant</li>
              <li><strong>T</strong>ime boxed</li>
            </ul>
          </div>
        </div>
      `
    },
    // Customer feedback / User feedback
    "customer-feedback": {
      title: "User Feedback",
      content: `
        <div class="enriched-section">
          <h3>🌅 Afternoon - Strategy and External Communication</h3>
          <p><strong>Objective:</strong> Get user feedback to adjust Backlog priority.</p>
          
          <h4>Collection Methods:</h4>
          <ul>
            <li>Review tool usage data (success metrics)</li>
            <li>Participate in User Acceptance Testing (UAT) sessions</li>
            <li>User interviews</li>
            <li>Surveys and questionnaires</li>
            <li>Product behavior analysis</li>
          </ul>
          
          <p><strong>Result:</strong> This feedback is used to adjust Backlog priority.</p>
        </div>
      `
    },
    // Roadmap - usando review-dependencies como punto de entrada
    "review-dependencies": {
      title: "Product Roadmap",
      content: `
        <div class="enriched-section">
          <h3>🗺️ Agile Planning - Hierarchy</h3>
          
          <div class="tool-item">
            <h4>1. Product Vision</h4>
            <p><strong>Key questions:</strong> What is it? Who will use it? Why? How does it support the organization's strategy?</p>
            <p><strong>Horizon:</strong> 1 to 5 years</p>
            <p><strong>Review:</strong> Annual</p>
          </div>
          
          <div class="tool-item">
            <h4>2. Roadmap</h4>
            <p><strong>Content:</strong> High-level product requirements and timelines for releases.</p>
            <p><strong>Purpose:</strong> Allows alignment of stakeholders.</p>
            <p><strong>Review:</strong> Semi-annual or On-demand</p>
            <p><strong>Components:</strong></p>
            <ul>
              <li>Themes or Objectives</li>
              <li>Epics or Features</li>
              <li>Time Frame</li>
              <li>Success Metrics (KPIs)</li>
            </ul>
          </div>
          
          <div class="tool-item">
            <h4>3. Release</h4>
            <p><strong>Content:</strong> High-level schedule for releases.</p>
            <p><strong>Review:</strong> Quarterly</p>
          </div>
          
          <div class="tool-item">
            <h4>4. Wave</h4>
            <p><strong>Content:</strong> Detailed epics and user stories.</p>
            <p><strong>Review:</strong> Monthly</p>
          </div>
          
          <div class="tool-item">
            <h4>5. Iteration (Sprint)</h4>
            <p><strong>Content:</strong> Objectives, tasks, and iteration requirements.</p>
            <p><strong>Review:</strong> At the end of each iteration</p>
          </div>
          
          <div class="tool-item">
            <h4>6. Day</h4>
            <p><strong>Content:</strong> Activities to review during the day.</p>
            <p><strong>Review:</strong> Daily</p>
          </div>
          
          <h4>Relationship with Backlog:</h4>
          <p>The most detailed line of the Roadmap (short term) feeds our Product Backlog. We keep the Roadmap at Epic/Theme level, while the Backlog contains User Stories ready for execution.</p>
        </div>
      `
    },
    // Company Priorities / Vision
    "company-priorities-item": {
      title: "Product Vision",
      content: `
        <div class="enriched-section">
          <h3>🔮 Product Vision and Roadmap</h3>
          <p><strong>Focus:</strong> Long-term vision</p>
          
          <h4>Activities:</h4>
          <ul>
            <li>Update the Roadmap</li>
            <li>Prepare stakeholder communications about what will be launched soon</li>
            <li>Define what metrics we expect to impact</li>
            <li>Align product objectives with business objectives</li>
          </ul>
        </div>
      `
    },
    // Research - User Personas, User Journey, etc.
    "research-strategic": {
      title: "Discovery and Definition",
      content: `
        <div class="enriched-section">
          <h3>🔍 Discovery Tools</h3>
          
          <div class="tool-item">
            <h4>User Personas</h4>
            <p><strong>Tool:</strong> FigJam Whiteboards</p>
            <p>Archetypal representations of users that help understand needs and behaviors.</p>
          </div>
          
          <div class="tool-item">
            <h4>User Journey</h4>
            <p>A diagram that maps the steps (phases), interactions, emotions, and pain points a user experiences when trying to achieve a specific goal with your product or service.</p>
            
            <h5>📋 How to Create a User Journey:</h5>
            <ol>
              <li><strong>Define the Persona:</strong> Identify the specific user for whom you'll map the journey</li>
              <li><strong>Identify the Goal:</strong> What goal does the user want to achieve?</li>
              <li><strong>Map the Phases (Customize based on your product):</strong>
                <ul>
                  <li><strong>Common framework:</strong> Awareness → Consideration → Decision → Use → Loyalty</li>
                  <li><strong>B2B:</strong> Discovery → Evaluation → Trial → Purchase → Implementation → Renewal</li>
                  <li><strong>SaaS:</strong> Discovery → Free Trial → Conversion → Onboarding → Usage → Expansion</li>
                  <li><strong>Mobile Apps:</strong> Download → First Use → Activation → Regular Use → Sharing</li>
                  <li><strong>E-commerce:</strong> Search → Comparison → Selection → Purchase → Delivery → Post-purchase</li>
                </ul>
                <p><strong>💡 Important:</strong> Phases are NOT fixed. You must adapt them to your users' actual flow.</p>
              </li>
              <li><strong>For each phase, document:</strong>
                <ul>
                  <li><strong>Actions:</strong> What the user does</li>
                  <li><strong>Thoughts:</strong> What they think at each moment</li>
                  <li><strong>Emotions:</strong> How they feel (positive/negative)</li>
                  <li><strong>Touchpoints:</strong> Where they interact with the product/service</li>
                  <li><strong>Opportunities:</strong> Where we can improve the experience</li>
                </ul>
              </li>
              <li><strong>Identify Pain Points:</strong> Moments of frustration or difficulty</li>
              <li><strong>Identify Success Moments:</strong> Points where the user feels satisfied</li>
            </ol>
            
            <p><strong>Purpose:</strong> Identify pain points and improvement opportunities to design a better user experience.</p>
          </div>
          
          <div class="tool-item">
            <h4>Impact Mapping</h4>
            <p>Visual planning technique that connects Business Objective with Actions the team must take, focusing on the Impact desired in key actors' behavior.</p>
            
            <h5>📋 How to Create an Impact Map:</h5>
            <ol>
              <li><strong>WHY (Goal):</strong>
                <ul>
                  <li>Define the goal using SMART criteria (Specific, Measurable, Attainable, Relevant, Time Based)</li>
                  <li>Example: "To be able to grant credits to women who work at Fonacot"</li>
                </ul>
              </li>
              <li><strong>WHO (Actors):</strong>
                <ul>
                  <li>Identify actors who can have an impact on the result</li>
                  <li>Example: "Window analysts of the Origination module"</li>
                </ul>
              </li>
              <li><strong>WHAT (Behavior Change):</strong>
                <ul>
                  <li>Define how we want the actor's behavior to change (positive or negative)</li>
                  <li>Example: "Origination Module"</li>
                </ul>
              </li>
              <li><strong>HOW (Deliverables):</strong>
                <ul>
                  <li>List deliverables to generate impact: Epics, features, user stories</li>
                  <li>Example: "Always offer product 319 to female Fonacot employees"</li>
                </ul>
              </li>
            </ol>
            
            <p><strong>Purpose:</strong> Essential to avoid developing useless features and ensure each feature contributes to the business objective.</p>
          </div>
          
          <div class="tool-item">
            <h4>User Story Mapping</h4>
            <p>A visual technique that organizes User Stories in a two-dimensional map:</p>
            <ul>
              <li><strong>Horizontal axis (Backbone):</strong> Shows the sequence of user activities</li>
              <li><strong>Vertical axis:</strong> Shows priority and detail</li>
            </ul>
            
            <h5>📋 How to Create a User Story Map:</h5>
            <ol>
              <li><strong>Define the Backbone:</strong>
                <ul>
                  <li>At the top, create blue cards with high-level user activities</li>
                  <li>Example: "Always offer product 319 to female Fonacot employees"</li>
                  <li>These represent the main user flow</li>
                </ul>
              </li>
              <li><strong>Break Down into User Stories:</strong>
                <ul>
                  <li>Below each activity, create yellow cards with more detailed User Stories</li>
                  <li>Example: "Identify the gender of the Fonacot worker, specifically female"</li>
                  <li>Organize them left to right following the user flow</li>
                </ul>
              </li>
              <li><strong>Prioritize Vertically:</strong>
                <ul>
                  <li>Most important stories go on top</li>
                  <li>Less critical ones go below</li>
                </ul>
              </li>
              <li><strong>Define Releases:</strong>
                <ul>
                  <li>Draw horizontal lines to separate releases</li>
                  <li>Release 1 (MVP): Essential stories for first launch</li>
                  <li>Release 2: Improvements and additional features</li>
                  <li>Each release must deliver independent value</li>
                </ul>
              </li>
              <li><strong>Validate and Refine:</strong>
                <ul>
                  <li>Review that each release makes sense on its own</li>
                  <li>Ensure user flow is coherent</li>
                  <li>Update the map as you learn more about the user</li>
                </ul>
              </li>
            </ol>
            
            <p><strong>Purpose:</strong> To define and visualize the Roadmap easily, grouping stories that define product versions or releases (e.g., MVP).</p>
          </div>
          
          <div class="tool-item">
            <h4>AARRR (Pirate Metrics) - How to Measure</h4>
            <p>Product growth metrics framework. Each letter represents a stage of the funnel:</p>
            <ul>
              <li><strong>Acquisition:</strong>
                <ul>
                  <li><strong>What it measures:</strong> How users find your product</li>
                  <li><strong>Metrics:</strong> Web traffic, CTR (Click Through Rate), cost per acquisition (CPA), new leads</li>
                  <li><strong>How to measure:</strong> Google Analytics, marketing tools, campaign tracking</li>
                </ul>
              </li>
              <li><strong>Activation:</strong>
                <ul>
                  <li><strong>What it measures:</strong> Whether users have a successful first experience</li>
                  <li><strong>Metrics:</strong> Registration conversion rate, time on platform, first-time use of a key feature</li>
                  <li><strong>How to measure:</strong> Product events, behavior analysis, conversion funnels</li>
                </ul>
              </li>
              <li><strong>Retention:</strong>
                <ul>
                  <li><strong>What it measures:</strong> Whether users return and continue using the product</li>
                  <li><strong>Metrics:</strong> DAU/MAU (Daily/Monthly Active Users), churn rate, usage frequency</li>
                  <li><strong>How to measure:</strong> Cohort analysis, D1, D7, D30 retention calculations</li>
                </ul>
              </li>
              <li><strong>Referral:</strong>
                <ul>
                  <li><strong>What it measures:</strong> Whether users recommend the product to others</li>
                  <li><strong>Metrics:</strong> Net Promoter Score (NPS), invitations sent, viral coefficient</li>
                  <li><strong>How to measure:</strong> NPS surveys, referral tracking, share analysis</li>
                </ul>
              </li>
              <li><strong>Revenue:</strong>
                <ul>
                  <li><strong>What it measures:</strong> How the product generates revenue</li>
                  <li><strong>Metrics:</strong> Customer Lifetime Value (CLV), ARPU (Average Revenue Per User), Monthly Recurring Revenue (MRR)</li>
                  <li><strong>How to measure:</strong> Billing systems, financial analysis, revenue projections</li>
                </ul>
              </li>
            </ul>
            <p><strong>Usage:</strong> Monitor each stage to identify where users are lost and optimize the complete funnel.</p>
          </div>
          
          <div class="tool-item">
            <h4>Other Methodologies</h4>
            <ul>
              <li><strong>Design Thinking:</strong> User-centered methodology</li>
              <li><strong>Management 3.0:</strong> Agile management approach</li>
            </ul>
          </div>
          
          <h4>🛠️ Common Tools</h4>
          <div class="tools-grid">
            <div class="tool-tag clickable-tool" data-tool="jira">Jira</div>
            <div class="tool-tag">Confluence</div>
            <div class="tool-tag">Trello</div>
            <div class="tool-tag">Monday</div>
            <div class="tool-tag">Project</div>
            <div class="tool-tag">DOT Project</div>
            <div class="tool-tag">Figma</div>
            <div class="tool-tag">FigJam</div>
          </div>
        </div>
      `
    },
    // POC / MVP
    "research-tactical": {
      title: "POC and MVP",
      content: `
        <div class="enriched-section">
          <h3>🚀 POC and MVP</h3>
          
          <div class="concept-item">
            <h4>POC (Proof of Concept)</h4>
            <p><strong>Purpose:</strong> Test the feasibility of an idea or concept</p>
            <p><strong>Key question:</strong> Can we build it?</p>
            <p><strong>Result:</strong> A technical prototype or disposable experiment</p>
            <p><strong>Nature:</strong> Discovery activity</p>
          </div>
          
          <div class="concept-item">
            <h4>MVP (Minimum Viable Product)</h4>
            <p><strong>Purpose:</strong> Deliver minimum functionality that creates value for end users and generates feedback</p>
            <p><strong>Key question:</strong> Will customers use it?</p>
            <p><strong>Result:</strong> A functional product</p>
            <p><strong>Nature:</strong> First version of a product</p>
          </div>
        </div>
      `
    },
    // Priorización
    "prioritise-stories": {
      title: "Prioritization",
      content: `
        <div class="enriched-section">
          <h3>🎯 Relentless Prioritization</h3>
          <p><strong>Key principle:</strong> Ensure the team works on the most valuable items</p>
          
          <h4>Factors to consider:</h4>
          <ul>
            <li>Business value</li>
            <li>User impact</li>
            <li>Required effort</li>
            <li>Technical dependencies</li>
            <li>Risks</li>
            <li>User feedback</li>
            <li>Success metrics (KPIs)</li>
          </ul>
          
          <p>Prioritization is a continuous activity that adjusts based on feedback, metrics, and changes in business context.</p>
        </div>
      `
    },
    // Transparencia
    "socialise-present": {
      title: "Continuous Transparency",
      content: `
        <div class="enriched-section">
          <h3>💡 Continuous Transparency</h3>
          <p><strong>Key principle:</strong> Ensure everyone, from developer to CEO, understands:</p>
          <ul>
            <li><strong>What</strong> will be built</li>
            <li><strong>Why</strong> it will be built</li>
            <li><strong>When</strong> it will be built</li>
          </ul>
          
          <h4>Communication methods:</h4>
          <ul>
            <li>Roadmap presentations</li>
            <li>Stakeholder communications</li>
            <li>Regular progress updates</li>
            <li>Sharing metrics and results</li>
            <li>Clear and accessible documentation</li>
          </ul>
        </div>
      `
    }
  }
};
