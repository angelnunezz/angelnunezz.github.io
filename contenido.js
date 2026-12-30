/*
 * ============================================================
 *  CONTENIDO DE LA WEB DE ÁNGEL
 *  Este es el ÚNICO archivo que hay que tocar para actualizar
 *  la web: textos, experiencia, formación, proyectos, enlaces.
 *  Cada texto tiene su versión en español (es) y en inglés (en).
 * ============================================================
 */

const CONTENIDO = {

  // ---------- Datos generales ----------
  nombre: "Ángel Núñez García",
  web: "https://angelnunezz.github.io",
  // Lo que sale al compartir el enlace (LinkedIn, WhatsApp...). Tras cambiarlo: node herramientas/generar-preview.js
  preview: {
    titulo: "Ángel Núñez García · Finanzas",
    subtitulo: "Finanzas · ADE (USAL) · Certificaciones EIP y EFA",
    descripcion: "Estudiante de último año de ADE en la Universidad de Salamanca. Preparo las certificaciones EIP y EFA de EFPA y busco incorporarme a un equipo de finanzas."
  },
  nombreCorto: "Ángel",
  banner: "",                       // banner de arriba: "" = sin banner; "ciudad" u "ondas" para mostrarlo
  foto: "img/angel.jpg",                     // p. ej. "img/angel.jpg" (vacío = se muestran las iniciales)
  email: "angelnunezgarcia04@gmail.com",
  telefono: "",                     // p. ej. "681 606 870" para mostrarlo en la web y en el CV; vacío = oculto
  nacimiento: "2004-10",            // año-mes, solo para calcular la edad (no se muestra)
  linkedin: "https://www.linkedin.com/in/%C3%A1ngel-n%C3%BA%C3%B1ez-garc%C3%ADa-b71353244/",
  cv: { es: "cv/CV_Angel_Nunez_Garcia_ES.pdf", en: "cv/CV_Angel_Nunez_Garcia_EN.pdf" },

  // ---------- Solo para el CV en PDF ----------
  // El CV se genera automáticamente con estos datos y los del resto del archivo.
  perfilCV: {
    es: "Estudiante de último año de ADE en la Universidad de Salamanca, especializándome en finanzas. Tras realizar el examen EIP de EFPA, preparo la certificación EFA (European Financial Advisor) y desarrollo mi TFG sobre valoración de proyectos empresariales. Experiencia en asesoramiento a clientes, organización de eventos y trabajo en equipo. Muy deportista, lo que me ha dado constancia y disciplina. Aprendo rápido y disfruto el trato con las personas.",
    en: "Final-year Business Administration student at the University of Salamanca, specialising in finance. Having taken EFPA's EIP exam, now preparing for the EFA (European Financial Advisor) certification and writing my bachelor's thesis on business project valuation. Experience in client advisory, event organisation and teamwork. A keen athlete, which has given me consistency and discipline. Fast learner and people-oriented."
  },

  // ---------- Portada ----------
  portada: {
    saludo:   { es: "Hola, soy Ángel.", en: "Hi, I'm Ángel." },
    titular:  {
      es: "Finanzas, valoración de empresas y asesoramiento.",
      en: "Finance, company valuation and advisory."
    },
    intro: {
      es: "Estudiante de último año de ADE en la Universidad de Salamanca. Preparo la certificación EFA de EFPA y quiero incorporarme a un equipo de finanzas donde aportar desde el primer día.",
      en: "Final-year Business Administration student at the University of Salamanca. I'm preparing for the EFPA's EFA certification and I'm looking to join a finance team where I can contribute from day one."
    },
    estado: { es: "Disponible · Movilidad geográfica total", en: "Available · Fully open to relocation" }
  },

  // ---------- Resumen (lista estilo "cartera") ----------
  resumen: [
    { etiqueta: { es: "Grado", en: "Degree" },
      valor:    { es: "ADE · Universidad de Salamanca", en: "Business Administration · Univ. of Salamanca" },
      detalle:  { es: "4º curso", en: "Final year" } },
    { etiqueta: { es: "Prácticas", en: "Internship" },
      valor:    { es: "Finanzas y contabilidad · Roeirasa", en: "Finance and accounting · Roeirasa" },
      detalle:  { es: "Ene – Mar 2027", en: "Jan – Mar 2027" } },
    { etiqueta: { es: "Certificaciones", en: "Certifications" },
      valor:    { es: "EIP y EFA · EFPA", en: "EIP and EFA · EFPA" },
      detalle:  { es: "EIP realizado · EFA mar 2027", en: "EIP taken · EFA Mar 2027" } },
    { etiqueta: { es: "Inglés", en: "English" },
      valor:    { es: "Nivel B2, preparando C1", en: "B2 level, working towards C1" },
      detalle:  { es: "B2 → C1", en: "B2 → C1" } },
    { etiqueta: { es: "Ubicación", en: "Location" },
      valor:    { es: "Vigo · Salamanca", en: "Vigo · Salamanca, Spain" },
      detalle:  { es: "Movilidad total", en: "Open to relocate" } }
  ],

  // ---------- Sobre mí ----------
  sobreMi: {
    // {edad} se sustituye automáticamente por la edad actual
    es: [
      "Tengo {edad} años y me apasionan las finanzas, sobre todo entender cuánto vale realmente una empresa o un proyecto, y por qué. Esa curiosidad me ha llevado a elegir la valoración de proyectos empresariales como tema de mi Trabajo de Fin de Grado.",
      "Compagino el último curso de ADE con la preparación de la certificación EFA (European Financial Advisor) de EFPA, la acreditación de referencia para el asesoramiento financiero a clientes.",
      "El deporte es una parte enorme de mi vida y entreno muchísimo. Me ha dado constancia, disciplina y capacidad de sacrificio, y eso es lo que llevo a todo lo que hago.",
      "Aprendo rápido y disfruto el trato con las personas. Busco un sitio donde aplicar lo que estudio y seguir creciendo."
    ],
    en: [
      "I'm {edad} and passionate about finance, above all about understanding what a company or a project is really worth, and why. That curiosity led me to choose business project valuation as the topic of my bachelor's thesis.",
      "Alongside my final year, I'm preparing for EFPA's EFA (European Financial Advisor) certification, the benchmark qualification for providing financial advice to clients.",
      "Sport is a huge part of my life and I train a lot. It has given me consistency, discipline and the ability to push through, and that's what I bring to everything I do.",
      "I learn fast and enjoy working with people. I'm looking for a place to apply what I study and keep growing."
    ]
  },

  // ---------- Logros ----------
  logros: [
    {
      titulo:  { es: "Maratón completada", en: "Marathon finisher" },
      detalle: { es: "42,195 km · abril 2026", en: "42.195 km · April 2026" },
      certificado: "",            // p. ej. "certificados/maraton.pdf"
      texto: {
        es: "Terminé una maratón completa el 24 de abril de 2026. Meses de entrenamiento, constancia y cabeza fría para llegar a la meta.",
        en: "I completed a full marathon on 24 April 2026. Months of training, consistency and a cool head to reach the finish line."
      }
    }
  ],

  // ---------- Proyectos ----------
  proyectos: [
    {
      estado: { es: "En curso", en: "In progress" },
      titulo: { es: "Curso de inversión · Aprende a invertir en 15 minutos", en: "Investing course · Learn to invest in 15 minutes" },
      texto: {
        es: "Muchos amigos me dicen que no saben invertir. Por eso estoy diseñando una web con la que cualquiera pueda aprender lo esencial de la inversión en solo 15 minutos y, si quiere ir más allá, profundizar con módulos para entenderlo todo mejor.",
        en: "Many friends tell me they don't know how to invest. So I'm designing a website where anyone can learn the essentials of investing in just 15 minutes and, if they want to go further, dig deeper with modules that explain everything in more detail."
      },
      textoCV: {
        es: "Diseño de una web para que cualquiera aprenda lo esencial de la inversión en 15 minutos, con módulos para profundizar.",
        en: "Designing a website where anyone can learn the essentials of investing in 15 minutes, with modules to go deeper."
      },
      etiquetas: ["Educación financiera", "Inversión", "Divulgación"],
      etiquetasEn: ["Financial literacy", "Investing", "Teaching"],
      enlace: ""
    },
    {
      estado: { es: "En curso", en: "In progress" },
      titulo: { es: "TFG · Valoración de proyectos empresariales", en: "Thesis · Business project valuation" },
      texto: {
        es: "¿Es rentable este proyecto? ¿Qué tendría que mejorar? ¿Merece la pena invertir en él? ¿Está infravalorado o sobrevalorado? En mi Trabajo de Fin de Grado respondo a estas preguntas con análisis financiero y criterios de inversión como el VAN y la TIR.",
        en: "Is this project profitable? What should it improve? Is it worth investing in? Is it undervalued or overvalued? In my bachelor's thesis I answer these questions using financial analysis and investment criteria such as NPV and IRR."
      },
      textoCV: {
        es: "Análisis de proyectos empresariales con VAN y TIR: si son rentables, qué deberían mejorar y si conviene invertir en ellos.",
        en: "Analysing business projects with NPV and IRR: whether they are profitable, what they should improve and whether they are worth investing in."
      },
      etiquetas: ["Valoración", "Rentabilidad", "VAN · TIR", "Decisión de inversión"],
      etiquetasEn: ["Valuation", "Profitability", "NPV · IRR", "Investment decisions"],
      enlace: ""                  // cuando haya algo que enseñar, poner aquí el enlace
    }
  ],

  // ---------- Experiencia ----------
  // puntosCV: las viñetas que salen en el CV (formato americano)
  experiencia: [
    {
      puesto:  { es: "Prácticas · Contabilidad y finanzas", en: "Intern · Accounting and finance" },
      empresa: "Roeirasa, S.A.U.",
      fechas:  { es: "Ene – Mar 2027", en: "Jan – Mar 2027" },
      puntosCV: {
        es: ["Unas 300 horas de prácticas en los departamentos de contabilidad y finanzas de una empresa líder en distribución industrial.", "Apoyo en las tareas contables y financieras del día a día, con alguna tarea de programación.", "Vuelta a la empresa en la que empecé desde el almacén, ahora en el área financiera."],
        en: ["Around 300-hour internship in the accounting and finance departments of a leading industrial distribution company.", "Support with day-to-day accounting and finance tasks, plus some programming work.", "Returned to the company where I started in the warehouse, now on the finance side."]
      },
      texto: {
        es: "Unas 300 horas de prácticas en las áreas de contabilidad y finanzas, con alguna tarea de programación, de una empresa líder en distribución industrial. Vuelvo a la empresa en la que empecé desde el almacén, ahora en el área financiera.",
        en: "Around 300 hours in the accounting and finance areas, with some programming tasks, at a leading industrial distribution company. I'm returning to the company where I started in the warehouse, now on the finance side."
      }
    },
    {
      puesto:  { es: "Promotor de eventos universitarios", en: "University events promoter" },
      empresa: "",
      fechas:  { es: "May 2024 – Sep 2026", en: "May 2024 – Sep 2026" },
      puntosCV: {
        es: ["Organización y promoción de eventos para jóvenes y universitarios en Salamanca y Vigo.", "Coordinación con los locales, captación de público y gestión de cada evento de principio a fin."],
        en: ["Organised and promoted events for students and young people in Salamanca and Vigo.", "Coordinated with venues, attracted attendees and managed each event from start to finish."]
      },
      texto: {
        es: "Organización y promoción de eventos para jóvenes y universitarios en Salamanca y Vigo: coordinación con los locales, captación de público y gestión de cada evento de principio a fin.",
        en: "Organised and promoted events for students and young people in Salamanca and Vigo: coordinating with venues, attracting attendees and managing each event from start to finish."
      }
    },
    {
      puesto:  { es: "Mozo de almacén", en: "Warehouse operative" },
      empresa: "Roeirasa, S.A.U.",
      fechas:  { es: "Verano 2025", en: "Summer 2025" },
      puntosCV: {
        es: ["Recepción, embalaje y reexpedición de pedidos; conocimiento de primera mano de la cadena logística."],
        en: ["Received, packed and dispatched orders, gaining first-hand knowledge of the supply chain."]
      },
      texto: {
        es: "Recepción, embalaje y reexpedición de pedidos. Empecé por el puesto más básico de la empresa y entendí de primera mano cómo funciona su cadena logística.",
        en: "Receiving, packing and dispatching orders. I started from the most basic role in the company and learned first-hand how its supply chain works."
      }
    },
    {
      puesto:  { es: "Monitor de viajes de fin de curso", en: "End-of-year school trip coordinator" },
      empresa: "",
      fechas:  { es: "2022 – 2023", en: "2022 – 2023" },
      puntosCV: {
        es: ["Captación de colegios como clientes y presentación de los paquetes de viaje.", "Asesoramiento a cada grupo según su presupuesto, incluidas las vías de financiación para alcanzarlo."],
        en: ["Brought in schools as clients and pitched the trip packages.", "Advised each group on the best option for their budget, including financing options to reach it."]
      },
      texto: {
        es: "Capté colegios como clientes, presenté los paquetes de viaje y asesoré a cada grupo para elegir la mejor opción según su presupuesto, incluidas las vías de financiación para alcanzarlo.",
        en: "Brought in schools as clients, pitched the trip packages and advised each group on the best option for their budget, including the financing options available to reach it."
      }
    }
    ,{
      puesto:  { es: "Monitor de campamentos deportivos", en: "Sports camp instructor" },
      empresa: "",
      fechas:  { es: "Veranos 2021 – 2023", en: "Summers 2021 – 2023" },
      puntosCV: {
        es: ["Coordinación de grupos de niños y jóvenes durante tres veranos: planificación de actividades y trabajo en equipo con el resto de monitores."],
        en: ["Led groups of children and teenagers for three summers, planning activities and working as a team with the other instructors."]
      },
      texto: {
        es: "Durante tres veranos seguidos, coordiné grupos de niños y jóvenes en campamentos deportivos: planificación de actividades, responsabilidad sobre el grupo y trabajo en equipo con el resto de monitores.",
        en: "For three consecutive summers I led groups of children and teenagers at sports camps: planning activities, taking responsibility for the group and working as a team with the other instructors."
      }
    }
  ],

  // ---------- Formación ----------
  // certificado: ruta al PDF o imagen (p. ej. "certificados/eip.pdf"); vacío = sin botón
  formacion: [
    { titulo: { es: "Certificación EIP · European Investment Practitioner", en: "EIP Certification · European Investment Practitioner" },
      centro: "EFPA España",
      fechas: { es: "Examen realizado · dic 2026", en: "Exam taken · Dec 2026" },
      certificado: "" },
    { titulo: { es: "Certificación EFA · European Financial Advisor", en: "EFA Certification · European Financial Advisor" },
      centro: "EFPA España",
      fechas: { es: "Examen marzo 2027", en: "Exam March 2027" },
      certificado: "" },
    { titulo: { es: "Grado en Administración y Dirección de Empresas", en: "Bachelor's in Business Administration and Management" },
      centro: "Universidad de Salamanca",
      fechas: { es: "2023 – 2027 · 4º curso", en: "2023 – 2027 · Final year" },
      certificado: "" },
    { titulo: { es: "Bachillerato de Ciencias Sociales", en: "High School Diploma · Social Sciences" },
      centro: "Colegio María Inmaculada · Vigo",
      fechas: { es: "", en: "" },
      certificado: "" }
  ],

  // ---------- Herramientas ----------
  herramientas: [
    { nombre: "Excel",  detalle: { es: "Hojas de cálculo y análisis de datos", en: "Spreadsheets and data analysis" } },
    { nombre: "Claude · Gemini", detalle: { es: "IA aplicada a investigación y análisis", en: "AI for research and analysis" } }
  ],

  // ---------- Competencias ----------
  competencias: {
    es: ["Análisis financiero", "Valoración de proyectos e inversiones", "Asesoramiento al cliente", "Trabajo en equipo y liderazgo", "Resolución de problemas", "Constancia y capacidad de esfuerzo"],
    en: ["Financial analysis", "Project and investment valuation", "Client advisory", "Teamwork and leadership", "Problem solving", "Persistence and work ethic"]
  },

  // ---------- Idiomas ----------
  idiomas: [
    { idioma: { es: "Español", en: "Spanish" }, nivel: { es: "Nativo", en: "Native" } },
    { idioma: { es: "Gallego", en: "Galician" }, nivel: { es: "Nativo", en: "Native" } },
    { idioma: { es: "Inglés",  en: "English" }, nivel: { es: "B2 · preparando C1", en: "B2 · working towards C1" } }
  ]
};
