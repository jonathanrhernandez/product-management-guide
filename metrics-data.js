// Datos de métricas para el modal
const metricsData = {
  es: {
    title: "Métricas Ágiles Comunes",
    description: "Estas métricas ayudan a los equipos ágiles a identificar áreas de mejora, tomar decisiones informadas y asegurarse de que están entregando valor de manera continua y eficiente.",
    metrics: [
      {
        name: "Velocidad (Velocity)",
        what: "La cantidad de trabajo completado por un equipo en un sprint o iteración.",
        how: "Sumando los puntos de historia (story points) o unidades de trabajo completadas en un sprint.",
        why: "Ayuda a predecir cuánto trabajo puede realizar el equipo en futuros sprints."
      },
      {
        name: "Burn-down Chart",
        what: "El progreso del equipo hacia la finalización del trabajo planeado en un sprint.",
        how: "Gráfico que muestra el trabajo restante en el sprint a lo largo del tiempo.",
        why: "Permite visualizar si el equipo está en camino de completar el trabajo dentro del tiempo asignado."
      },
      {
        name: "Burn-up Chart",
        what: "El progreso acumulado hacia la finalización del proyecto o release.",
        how: "Gráfico que muestra el trabajo completado a lo largo del tiempo, en relación con el alcance total del proyecto.",
        why: "Muestra tanto el progreso como los cambios en el alcance del proyecto."
      },
      {
        name: "SPI (Scheduled Performance Index)",
        what: "Índice de rendimiento programado que mide el progreso del proyecto.",
        how: "SPI = User Stories completadas / User Stories Planificadas. Menor que 1 = lento, Mayor que 1 = adelantado.",
        why: "Indica si el equipo va adelantado o atrasado respecto al plan."
      },
      {
        name: "Alcance Agregado",
        what: "Medida del alcance total del proyecto a lo largo del tiempo.",
        how: "Suma acumulativa de todas las User Stories planificadas y completadas.",
        why: "Ayuda a visualizar el crecimiento del alcance y compararlo con el progreso."
      },
      {
        name: "Response Time",
        what: "El tiempo desde que una tarea llega hasta que se toma para trabajar en ella.",
        how: "Diferencia entre la fecha de llegada de la tarea y la fecha en que se comienza a trabajar.",
        why: "Mide la capacidad del equipo para responder rápidamente a nuevas solicitudes."
      },
      {
        name: "Lead Time",
        what: "El tiempo total desde que una tarea se solicita hasta que se completa.",
        how: "La diferencia entre la fecha de inicio y la fecha de finalización de una tarea.",
        why: "Indica la eficiencia del proceso de desarrollo y entrega de valor."
      },
      {
        name: "Cycle Time",
        what: "El tiempo que toma completar una tarea una vez que se comienza a trabajar en ella.",
        how: "La diferencia entre la fecha de inicio y la fecha de finalización de una tarea dentro del proceso de desarrollo.",
        why: "Mide la eficiencia del equipo en la ejecución de tareas individuales."
      },
      {
        name: "Throughput",
        what: "El número de tareas o elementos de trabajo que el equipo completa en un período de tiempo.",
        how: "Contando el número de tareas completadas durante un sprint o iteración.",
        why: "Ayuda a entender la capacidad y el ritmo del equipo."
      },
      {
        name: "Cumulative Flow Diagram (CFD)",
        what: "El estado de los elementos de trabajo en diferentes etapas del flujo de trabajo.",
        how: "Un gráfico que muestra la cantidad de tareas en cada estado (To Do, In Progress, Done) a lo largo del tiempo.",
        why: "Ayuda a identificar cuellos de botella y mejorar el flujo de trabajo."
      },
      {
        name: "Defect Density",
        what: "La cantidad de defectos encontrados por unidad de trabajo (como líneas de código, puntos de historia, etc.).",
        how: "Número de defectos dividido por el tamaño del producto.",
        why: "Evalúa la calidad del producto y la eficacia del proceso de desarrollo."
      },
      {
        name: "Sprint Goal Success Rate",
        what: "El porcentaje de objetivos del sprint que el equipo logra cumplir.",
        how: "Número de objetivos alcanzados dividido por el número de objetivos planificados.",
        why: "Evalúa la alineación del equipo con los objetivos y la capacidad para cumplir con sus compromisos."
      },
      {
        name: "Escaped Defects",
        what: "Defectos que fueron detectados después de que el producto fue entregado o lanzado.",
        how: "Número de defectos encontrados por los usuarios finales o en producción.",
        why: "Indica la efectividad de las pruebas y la calidad del producto antes de su lanzamiento."
      }
    ],
    categories: [
      {
        name: "Métricas de Ejecución (Equipo)",
        description: "Métricas internas para medir la capacidad del equipo. Estas métricas son internas. Uso la Velocity para predecir nuestro compromiso en el Planning y el Burndown para detectar riesgos dentro del Sprint. Es la herramienta para medir la capacidad del equipo.",
        metrics: []
      },
      {
        name: "Métricas de Flujo (Eficiencia)",
        description: "Miden la eficiencia del proceso de desarrollo. El Cycle Time (tiempo que tarda una historia desde que se comienza hasta que se termina) es clave. Un Cycle Time bajo y consistente indica un proceso de desarrollo saludable y eficiente. Es mejor indicador que la Velocity.",
        metrics: []
      },
      {
        name: "Métricas de Producto/Resultado (Valor)",
        description: "Miden el valor entregado y el impacto en el negocio.",
        metrics: [
          {
            name: "OKRs y KPIs",
            what: "Objetivos y métricas clave de resultado.",
            how: "Retención, Conversión, Tasa de Abandono. Si lanzamos una feature para 'mejorar la conversión' (nuestro output), uso el KPI de Conversión para medir si el outcome fue exitoso.",
            why: "Estas son las métricas más importantes. Si el KPI no mejora, la feature fue un fracaso, sin importar qué tan rápido la construyó el equipo."
          },
          {
            name: "AARRR (Pirate Metrics)",
            what: "Métricas de crecimiento del producto.",
            how: "",
            why: "",
            breakdown: {
              "Acquisition (Adquisición)": "Tráfico web, CTR (Click Through Rate), costo por adquisición (CPA), nuevos leads.",
              "Activation (Activación)": "Tasa de conversión de registro, tiempo en la plataforma, uso de una funcionalidad clave por primera vez.",
              "Retention (Retención)": "DAU/MAU (Usuarios activos diarios/mensuales), tasa de abandono (Churn rate), frecuencia de uso.",
              "Referral (Referencia)": "Net Promoter Score (NPS), invitaciones enviadas, coeficiente viral.",
              "Revenue (Ingresos)": "Customer Lifetime Value (CLV), ARPU (Ingreso promedio por usuario), ingresos recurrentes mensuales (MRR)."
            }
          }
        ]
      }
    ]
  },
  en: {
    title: "Common Agile Metrics",
    description: "These metrics help agile teams identify areas for improvement, make informed decisions, and ensure they are delivering value continuously and efficiently.",
    metrics: [
      {
        name: "Velocity",
        what: "The amount of work completed by a team in a sprint or iteration.",
        how: "By summing story points or units of work completed in a sprint.",
        why: "Helps predict how much work the team can complete in future sprints."
      },
      {
        name: "Burn-down Chart",
        what: "The team's progress toward completing planned work in a sprint.",
        how: "A chart showing remaining work in the sprint over time.",
        why: "Allows visualization of whether the team is on track to complete work within the assigned time."
      },
      {
        name: "Burn-up Chart",
        what: "Cumulative progress toward project or release completion.",
        how: "A chart showing completed work over time, relative to the total project scope.",
        why: "Shows both progress and changes in project scope."
      },
      {
        name: "SPI (Scheduled Performance Index)",
        what: "Scheduled performance index that measures project progress.",
        how: "SPI = Completed User Stories / Planned User Stories. Less than 1 = slow, Greater than 1 = ahead.",
        why: "Indicates if the team is ahead or behind schedule."
      },
      {
        name: "Aggregate Scope",
        what: "Measure of total project scope over time.",
        how: "Cumulative sum of all planned and completed User Stories.",
        why: "Helps visualize scope growth and compare it with progress."
      },
      {
        name: "Response Time",
        what: "Time from when a task arrives until it is taken to work on.",
        how: "Difference between task arrival date and date work begins.",
        why: "Measures team's ability to respond quickly to new requests."
      },
      {
        name: "Lead Time",
        what: "The total time from when a task is requested until it is completed.",
        how: "The difference between the start date and completion date of a task.",
        why: "Indicates the efficiency of the development and value delivery process."
      },
      {
        name: "Cycle Time",
        what: "The time it takes to complete a task once work begins on it.",
        how: "The difference between the start date and completion date of a task within the development process.",
        why: "Measures the team's efficiency in executing individual tasks."
      },
      {
        name: "Throughput",
        what: "The number of tasks or work items the team completes in a time period.",
        how: "By counting the number of tasks completed during a sprint or iteration.",
        why: "Helps understand the team's capacity and pace."
      },
      {
        name: "Cumulative Flow Diagram (CFD)",
        what: "The state of work items in different stages of the workflow.",
        how: "A chart showing the number of tasks in each state (To Do, In Progress, Done) over time.",
        why: "Helps identify bottlenecks and improve workflow."
      },
      {
        name: "Defect Density",
        what: "The number of defects found per unit of work (such as lines of code, story points, etc.).",
        how: "Number of defects divided by product size.",
        why: "Evaluates product quality and the effectiveness of the development process."
      },
      {
        name: "Sprint Goal Success Rate",
        what: "The percentage of sprint objectives the team achieves.",
        how: "Number of objectives achieved divided by the number of planned objectives.",
        why: "Evaluates team alignment with objectives and ability to meet commitments."
      },
      {
        name: "Escaped Defects",
        what: "Defects detected after the product was delivered or released.",
        how: "Number of defects found by end users or in production.",
        why: "Indicates the effectiveness of testing and product quality before release."
      }
    ],
    categories: [
      {
        name: "Execution Metrics (Team)",
        description: "Internal metrics to measure team capacity. These metrics are internal. I use Velocity to predict our commitment in Planning and Burndown to detect risks within the Sprint. It's the tool to measure team capacity.",
        metrics: []
      },
      {
        name: "Flow Metrics (Efficiency)",
        description: "Measure the efficiency of the development process. Cycle Time (time it takes for a story from start to finish) is key. A low and consistent Cycle Time indicates a healthy and efficient development process. It's a better indicator than Velocity.",
        metrics: []
      },
      {
        name: "Product/Result Metrics (Value)",
        description: "Measure value delivered and business impact.",
        metrics: [
          {
            name: "OKRs and KPIs",
            what: "Objectives and key result metrics.",
            how: "Retention, Conversion, Churn Rate. If we launch a feature to 'improve conversion' (our output), I use the Conversion KPI to measure if the outcome was successful.",
            why: "These are the most important metrics. If the KPI doesn't improve, the feature was a failure, regardless of how fast the team built it."
          },
          {
            name: "AARRR (Pirate Metrics)",
            what: "Product growth metrics.",
            how: "",
            why: "",
            breakdown: {
              "Acquisition": "Web traffic, CTR (Click Through Rate), cost per acquisition (CPA), new leads.",
              "Activation": "Registration conversion rate, time on platform, first-time use of a key feature.",
              "Retention": "DAU/MAU (Daily/Monthly Active Users), churn rate, usage frequency.",
              "Referral": "Net Promoter Score (NPS), invitations sent, viral coefficient.",
              "Revenue": "Customer Lifetime Value (CLV), ARPU (Average Revenue Per User), Monthly Recurring Revenue (MRR)."
            }
          }
        ]
      }
    ]
  }
};
