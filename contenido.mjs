// Todo el texto de la página vive aquí. Cada texto lleva [español, inglés].
// Después de editar: `npm run build`.

export const sitio = {
  url: 'https://valeriamendez.github.io/',
  linkedin: 'https://www.linkedin.com/in/valeriamendezing',
  github: 'https://github.com/ValeriaMendez',
  correo: 'valemendezc@hotmail.com', // Vacío = no se muestra.
  // Clave pública de web3forms.com para que el formulario llegue al correo.
  // Vacía = el formulario prepara el mensaje para enviarlo desde el correo del visitante.
  claveFormulario: '',
}

export const perfil = {
  nombre: 'Valeria Méndez',
  rol: ['Especialista en Business Intelligence y soluciones web a medida con IA', 'Specialist in Business Intelligence and custom web solutions with AI'],
  titular: ['Tus datos ya tienen las respuestas. Yo las hago visibles.', 'Your data already has the answers. I make them visible.'],
  frase: [
    'Convierto datos dispersos en decisiones claras. Creo reportes en Power BI y dashboards web a la medida de tu equipo, para que cada persona vea lo que necesita y actúe a tiempo.',
    'I turn scattered data into clear decisions. I build Power BI reports and web dashboards tailored to your team, so everyone sees what they need and acts in time.',
  ],
  respaldo: [
    'En más de 4 años pasé del análisis de sistemas a la prevención de fraude y a la coordinación de calidad en telecomunicaciones. He automatizado procesos con Python y SQL, creado reportes en Power BI, identificado patrones de fraude y elaborado informes para la alta dirección. Por eso entiendo la operación detrás de cada número y convierto lo complejo en indicadores que tu equipo puede usar.',
    'In more than 4 years I have gone from systems analysis to fraud prevention and quality coordination in telecommunications. I have automated processes with Python and SQL, built Power BI reports, identified fraud patterns and prepared briefings for senior management. That is why I understand the operation behind each number and turn complexity into indicators your team can use.',
  ],
  web: [
    'También creo soluciones web con IA: dashboards diseñados para que las clínicas sigan sus indicadores clave y los equipos de ciberseguridad detecten riesgos a tiempo.',
    'I also create web solutions with AI: dashboards designed to help clinics track their key metrics and cybersecurity teams spot risks in time.',
  ],
}

// Fechas en formato AAAA-MM. `fin: null` significa "Actualidad": al dejar un puesto, escribe aquí el último mes.
export const experiencia = [
  {
    id: 'calidad',
    puesto: ['Coordinador de Aseguramiento de Calidad', 'Quality Assurance Coordinator'],
    empresa: 'Entel Perú',
    sector: ['Sector telecomunicaciones', 'Telecommunications sector'],
    inicio: '2026-04',
    fin: null,
    logros: [
      ['Desarrollé una plataforma web para planificar las auditorías de calidad, asignar a los auditores y seguir el cumplimiento en dashboards.', 'I developed a web platform to plan quality audits, assign auditors and track compliance in dashboards.'],
      ['Definí las reglas que asignan cada visita y automaticé la agenda diaria.', 'Defined the rules that assign each visit and automated the daily schedule.'],
      ['Superviso procesos operativos y controles de calidad para que cumplan los estándares corporativos y las políticas internas.', 'I oversee operational processes and quality controls so they meet corporate standards and internal policies.'],
      ['Gestiono KPIs, métricas de desempeño y auditorías operativas para encontrar oportunidades de mejora.', 'I manage KPIs, performance metrics and operational audits to find opportunities for improvement.'],
      ['Elaboro informes ejecutivos para la alta dirección y doy seguimiento a los planes de acción.', 'I prepare executive reports for senior management and follow up on action plans.'],
      ['Impulso la cultura de calidad entre equipos, alineada con los objetivos del negocio.', 'I promote a culture of quality across teams, aligned with business goals.'],
    ],
  },
  {
    id: 'fraude',
    puesto: ['Analista de Prevención de Fraude', 'Fraud Prevention Analyst'],
    empresa: 'Entel Perú',
    sector: ['Sector telecomunicaciones', 'Telecommunications sector'],
    inicio: '2024-02',
    fin: '2026-03',
    logros: [
      ['Diseñé dashboards ejecutivos e indicadores en Power BI para detectar a tiempo comportamientos anómalos y riesgos operativos.', 'Designed executive dashboards and indicators in Power BI for early detection of anomalous behavior and operational risk.'],
      ['Analicé grandes volúmenes de datos con SQL para identificar patrones de fraude.', 'Analyzed large volumes of data with SQL to identify fraud patterns.'],
      ['Automaticé procesos ETL con Python y SQL, con menos tiempo de procesamiento y mejor calidad de datos en reportes críticos.', 'Automated ETL processes with Python and SQL, cutting processing time and improving data quality in critical reports.'],
      ['Colaboré con negocio y tecnología en alertas y reglas de detección basadas en comportamiento histórico.', 'Worked with business and technology teams on alerts and detection rules based on historical behavior.'],
    ],
  },
  {
    id: 'sistemas',
    puesto: ['Analista de Sistemas', 'Systems Analyst'],
    empresa: 'Cluster and Business Solutions',
    inicio: '2022-02',
    fin: '2024-02',
    logros: [
      ['Administré y optimicé bases de datos corporativas, cuidando su disponibilidad, integridad y rendimiento.', 'Managed and optimized corporate databases, looking after availability, integrity and performance.'],
      ['Desarrollé reportes analíticos, consultas SQL complejas y procedimientos almacenados.', 'Built analytical reports, complex SQL queries and stored procedures.'],
      ['Implementé procesos ETL y automatizaciones que consolidaron información estratégica.', 'Implemented ETL processes and automations that consolidated strategic information.'],
      ['Levanté requerimientos con áreas funcionales y documenté las soluciones de datos.', 'Gathered requirements with functional areas and documented the data solutions.'],
    ],
  },
]

export const formacion = [
  { id: 'master', titulo: ['Máster en Big Data & Analytics', "Master's in Big Data & Analytics"], lugar: ['OBS Business School, España', 'OBS Business School, Spain'], inicio: 2025, fin: 2026 },
  { id: 'bachiller', titulo: ['Bachiller en Ingeniería Informática y de Sistemas', "Bachelor's in Computer and Systems Engineering"], lugar: ['USIL', 'USIL'], inicio: 2016, fin: 2021 },
]

export const certificaciones = [
  { corto: 'PL-300', nombre: ['Power BI Data Analyst Associate (PL-300)', 'Power BI Data Analyst Associate (PL-300)'], emisor: 'Microsoft', anio: 2025, renovada: 2026 },
  { corto: 'SC-900', nombre: ['Security Fundamentals (SC-900)', 'Security Fundamentals (SC-900)'], emisor: 'Microsoft', anio: 2024 },
  { corto: 'Python', nombre: ['Python for Data Analyst', 'Python for Data Analyst'], emisor: 'IDAT', anio: 2023 },
  { corto: 'Excel', nombre: ['Especialista en Excel', 'Excel Specialist'], emisor: 'CEI NET', anio: 2021 },
  { corto: 'ML', nombre: ['Introducción a Machine Learning', 'Introduction to Machine Learning'], emisor: 'Fundación Telefónica', anio: 2020 },
]

export const idiomas = [
  // El número es el nivel en la barra, de 1 a 4.
  [['Inglés', 'English'], ['Avanzado', 'Advanced'], 3],
  [['Italiano', 'Italian'], ['Básico', 'Basic'], 1],
  [['Francés', 'French'], ['Básico', 'Basic'], 1],
]

export const habilidades = [
  [['Reportes y modelado', 'Reporting and modeling'], ['Power BI', 'DAX', 'Power Query', 'Data Modeling', 'Business Intelligence', ['Excel avanzado', 'Advanced Excel']]],
  [['Datos y procesos', 'Data and pipelines'], ['SQL Server', ['Procedimientos almacenados', 'Stored procedures'], 'Python', 'Pandas', 'ETL', 'Data Quality', 'Data Governance']],
  [['Desarrollo web e IA', 'Web development and AI'], [['Soluciones de BI web con IA generativa', 'Web BI solutions built with generative AI'], ['Roles y permisos', 'Roles and permissions'], ['Registro de auditoría', 'Audit logging'], 'Git', 'GitHub Actions', 'Machine Learning', ['Automatización con IA', 'AI automation'], 'LLMs', 'Prompt Engineering']],
  [['Trabajo con equipos', 'Working with teams'], [['Liderazgo', 'Leadership'], ['Gestión de KPIs', 'KPI management'], ['Mejora continua', 'Continuous improvement'], ['Comunicación ejecutiva', 'Executive communication'], ['Gestión de proyectos', 'Project management'], ['Pensamiento analítico', 'Analytical thinking'], ['Resolución de problemas', 'Problem solving']]],
]

export const proyectos = [
  {
    nombre: 'ClinicMetrics',
    resumen: ['BI para una red de clínicas de hemodiálisis', 'BI for a network of hemodialysis clinics'],
    texto: [
      'Muestra qué pacientes siguen con catéter y por qué, desde el indicador de toda la red hasta la historia de cada persona.',
      'Shows which patients still depend on a catheter and why, from the network-wide indicator down to each patient’s history.',
    ],
    puntos: [
      ['Seis indicadores con meta, tendencia y comparación anual', 'Six indicators with target, trend and year-over-year comparison'],
      ['Filtros cruzados y reportes en PDF, imagen y CSV', 'Cross-filtering and reports in PDF, image and CSV'],
      ['Usuarios y roles con permisos en el servidor', 'Users and roles with server-side permissions'],
    ],
    tecnologia: 'React, TypeScript, Tailwind CSS, Recharts, Node, Express',
    demo: 'https://clinic-metrics.onrender.com',
    codigo: 'https://github.com/ValeriaMendez/clinic-metrics',
    imagen: 'img/clinic-metrics.webp', ancho: 1400, alto: 875,
    alt: ['Resumen de ClinicMetrics: indicadores con su meta y tendencia de doce meses', 'ClinicMetrics overview: indicators with targets and a twelve-month trend'],
  },
  {
    nombre: 'Pulse Audit',
    resumen: ['Auditorías de calidad para una empresa de telecomunicaciones', 'Quality audits for a telecommunications company'],
    texto: [
      'Planifica las auditorías y ayuda a decidir qué visitar cada día, quién va y a qué técnicos conviene priorizar, y muestra cómo evoluciona el cumplimiento.',
      'Plans the audits and helps decide what to visit each day, who goes and which technicians to prioritize, and shows how compliance evolves.',
    ],
    puntos: [
      ['Agenda por reglas de desempeño, zona, cupos y distancia', 'Scheduling rules based on performance, area, quotas and distance'],
      ['Mapas, ranking de técnicos y hallazgos críticos', 'Maps, technician ranking and critical findings'],
      ['Exportación a Excel y permisos por página y acción', 'Excel export and permissions by page and action'],
    ],
    tecnologia: 'Python, Flask, pandas, JavaScript, Chart.js, Leaflet',
    demo: 'https://pulse-audit-dashboard.onrender.com/',
    codigo: 'https://github.com/ValeriaMendez/Dashboard_Auditoria',
    imagen: 'img/pulse-audit.webp', ancho: 1400, alto: 831,
    alt: ['Detalle de Pulse Audit: auditorías por semana y cumplimiento por categoría', 'Pulse Audit detail: audits by week and compliance by category'],
  },
]

export const textos = {
  descripcion: ['Portafolio de Valeria Méndez: Business Intelligence, dashboards en Power BI y soluciones web a medida con IA.', 'Portfolio of Valeria Méndez: business intelligence, Power BI dashboards and custom web solutions with AI.'],
  saltar: ['Ir al contenido', 'Skip to content'],
  proyectos: ['Proyectos', 'Projects'],
  experiencia: ['Experiencia', 'Experience'],
  habilidades: ['Habilidades', 'Skills'],
  formacion: ['Formación', 'Education'],
  contacto: ['Contacto', 'Contact'],
  verProyectos: ['Ver proyectos', 'See projects'],
  trayectoria: ['Mi trayectoria', 'My path so far'],
  certificaciones: ['Certificaciones', 'Certifications'],
  renovadaCorta: ['Renovada', 'Renewed'],
  renovada: ['Renovada en', 'Renewed in'],
  idiomas: ['Idiomas', 'Languages'],
  actualidad: ['Actualidad', 'Present'],
  demo: ['Abrir la demo', 'Open the demo'],
  codigo: ['Ver el código', 'View the code'],
  hechoCon: ['Hecho con', 'Built with'],
  notaDemos: ['Entra a las demos como visitante, sin contraseña. La primera carga puede tardar cerca de un minuto. Los datos son sintéticos.', 'Enter the demos as a visitor, no password needed. The first load can take about a minute. The data is synthetic.'],
  cotizar: ['Cotizar un proyecto', 'Request a quote'],
  tituloContacto: ['¿Tienes un proyecto de datos o una web en mente?', 'Have a data or web project in mind?'],
  textoContacto: ['Trabajo por proyecto. Cuéntame qué necesitas y te respondo por correo con una propuesta.', 'I work by project. Tell me what you need and I’ll reply by email with a proposal.'],
  queNecesitas: ['¿Qué necesitas?', 'What do you need?'],
  elige: ['Puedes elegir más de una opción.', 'You can choose more than one.'],
  nombre: ['Nombre', 'Name'],
  correo: ['Correo', 'Email'],
  empresa: ['Empresa (opcional)', 'Company (optional)'],
  mensaje: ['Tu proyecto', 'Your project'],
  ayudaMensaje: ['Qué problema quieres resolver, qué datos tienes y para cuándo lo necesitas.', 'The problem you want to solve, the data you have and when you need it.'],
  enviar: ['Pedir cotización', 'Request a quote'],
  enviando: ['Enviando…', 'Sending…'],
  enviado: ['¡Gracias! Recibí tu solicitud y te responderé por correo.', 'Thank you! I received your request and will reply by email.'],
  pendiente: ['Falta un paso: envíalo desde tu correo.', 'One more step: send it from your email.'],
  fallo: ['No se pudo enviar el formulario. Tus datos siguen aquí: envíalos desde tu correo.', 'The form could not be sent. Your details are still here: send them from your email.'],
  abrirCorreo: ['Abrir mi correo con el mensaje listo', 'Open my email with the message ready'],
  asunto: ['Cotización de proyecto', 'Project quote request'],
  privacidad: ['Usaré tus datos solo para responderte.', 'I will only use your details to reply to you.'],
  otrosMedios: ['También puedes escribirme:', 'You can also reach me here:'],
}

export const servicios = [
  [['Dashboard en Power BI', 'Power BI dashboard'], ['Modelo de datos, indicadores y reportes para decidir.', 'Data model, indicators and reports to decide with.']],
  [['Solución web a medida', 'Custom web solution'], ['Dashboards web con usuarios, roles, filtros y reportes.', 'Web dashboards with users, roles, filters and reports.']],
  [['Otro proyecto', 'Something else'], ['Cuéntame la idea y vemos juntos cómo resolverla.', 'Tell me the idea and we’ll work out how to solve it.']],
]
