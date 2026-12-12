
export const translations = {
  en: {
    nav: {
      home: 'Home',
      process: 'Process',
      technologies: 'Technologies',
      team: 'Team',
      findUs: 'Find Us',
      contact: 'Contact',
      requestAudit: 'Request a free 15-minute walkthrough',
    },
    seo: {
      title: 'Metaverse Professional | Your business needs AI?',
      description: 'Connect your business to the AI you prefer. We can build a simple system from scratch or automate the software you already use. Request a free 15-minute walkthrough.',
    },
    hero: {
      headline: 'Your business needs AI?',
      description: 'Connect your business to the AI you prefer. We can build a simple system from scratch or automate the software you already use.',
      support: 'Bring one task you still do by hand. We’ll suggest a simpler way to do it. No commitment.',
      ctaPrimary: 'Request a free 15-minute walkthrough',
      ctaSecondary: 'See how it connects',
    },
    services: {
      heading: 'Two ways we can help',
      newTitle: 'Need new software?',
      newBody: 'We can build a simple system for the work you do every day.',
      newExamples: ['Customer tracking (CRM)', 'Booking', 'Payments', 'Custom software'],
      existingTitle: 'Already have software?',
      existingBody: 'We connect the tools you already use and automate the repetitive work between them.',
    },
    connect: {
      heading: 'See how it connects',
      intro: 'A task can move from the tools you already have, through a connection we set up, to the AI you prefer.',
      businessTitle: 'Your business',
      businessItems: [
        { id: 'customers', label: 'Customers' },
        { id: 'bookings', label: 'Bookings' },
        { id: 'payments', label: 'Payments' },
        { id: 'spreadsheets', label: 'Spreadsheets' },
        { id: 'crm', label: 'Existing CRM' },
      ],
      middleTitle: 'Metaverse Professional',
      middleItems: [
        { id: 'apis', label: 'APIs' },
        { id: 'mcp', label: 'MCP connections' },
        { id: 'automation', label: 'Automation' },
        { id: 'custom', label: 'Custom software' },
      ],
      apiLine: 'An API is a way for two tools to exchange information.',
      mcpLine: 'MCP is a standard way for an AI assistant to use a tool, when that tool allows it.',
      aiTitle: 'Your preferred AI',
      aiItems: [
        { id: 'chatgpt', label: 'ChatGPT' },
        { id: 'claude', label: 'Claude' },
        { id: 'grok', label: 'Grok' },
        { id: 'copilot', label: 'Microsoft Copilot' },
      ],
      aiNote: 'These are product names, not a partnership. What we can connect depends on your tools, plan, and permissions.',
    },
    demo: {
      heading: 'Try an interactive example',
      label: 'Demo',
      hint: 'Pick a task. The diagram highlights that path, then shows a sample draft. This does not contact a live assistant.',
      choose: 'Choose an example',
      draftLabel: 'What the AI could draft',
      approve: 'Approve this draft',
      approved: 'Approved in this demo. No message was sent.',
      disclaimer: 'Sample details only. Nothing is sent until you approve, and this preview does not contact anyone.',
      options: [
        {
          id: 'followup',
          label: 'Follow up with a new customer',
          business: ['customers'],
          middle: ['automation'],
          scene: 'Sample: Maria asked yesterday about a birthday cake. Nobody has replied.',
          draft: 'Hi Maria, thanks for asking about a birthday cake. We can do Saturday afternoon. What size and flavor did you have in mind?',
        },
        {
          id: 'appointment',
          label: 'Handle an appointment',
          business: ['bookings'],
          middle: ['automation'],
          scene: 'Sample: James asked for Thursday at 2pm. That time is open.',
          draft: 'Hi James, Thursday at 2pm is open. Reply yes and we’ll hold it for you.',
        },
        {
          id: 'request',
          label: 'Find an open request',
          business: ['spreadsheets', 'crm'],
          middle: ['automation'],
          scene: 'Sample: a spreadsheet and the CRM still list three items with no reply.',
          draft: 'You have 3 open items: invoice 104 is 6 days old, invoice 108 is due Friday, and Tuesday’s catering question has no reply.',
        },
      ],
    },
    walkthrough: {
      heading: 'Request a free 15-minute walkthrough',
      body: 'Bring one task you still do by hand. We’ll suggest a simpler way to do it. No commitment.',
      note: 'This sends a request. It does not confirm a time.',
    },
    process: {
      title: 'How it',
      titleHighlight: 'works',
      subtitle: 'A free walkthrough, one task, and an optional pilot only after we agree on the scope.',
      steps: [
        { title: 'Free walkthrough', desc: 'Show us one thing you still do by hand. We’ll tell you what we’d simplify first. No commitment.', tags: ['No commitment'] },
        { title: 'Choose one task', desc: 'We pick a single task to improve, so the first step stays small.', tags: ['One task'] },
        { title: 'Optional fixed-price pilot', desc: 'If you want us to build it, we agree on the scope first. The pilot is optional, and the price is set only after that agreement.', tags: ['Scope first'] },
      ]
    },
    techStack: {
        title: 'Technology Stack',
        subtitle: 'We combine low-code speed with full-stack power.',
        items: [
            { title: 'LLM & GenAI', desc: 'GPT-4, Claude, Gemini. Custom prompts & fine-tuning.' },
            { title: 'Cloud Native', desc: 'AWS, GCP, Azure. Serverless & containers.' },
            { title: 'Data Pipeline', desc: 'PostgreSQL, Snowflake, Vector DBs, ETL.' },
            { title: 'Orchestration', desc: 'Zapier, Make, n8n. Visual workflow automation.' },
            { title: 'Frontend', desc: 'React, Next.js for custom dashboards.' },
            { title: 'Low Code', desc: 'Retool, Bubble. Fast MVP interfaces.' },
            { title: 'Backend API', desc: 'Python/Node.js microservices & heavy logic.' },
            { title: 'Security', desc: 'Auth0, SSO, Role-based access control.' },
            { title: 'Scripting', desc: 'TypeScript, Python glue code.' },
        ]
    },
    team: {
        title: 'Meet the',
        titleHighlight: 'Architects',
        subtitle: 'A multidisciplinary team combining AI, cloud, and full-stack engineering.',
        members: [
            { name: 'Enrique Gamboa', role: 'AI & Cloud Architect', bio: 'Designs AI agents, data pipelines, and cloud architectures that keep everything fast, secure, and scalable.' },
            { name: 'Elias Ordaz', role: 'Backend & Frontend Architect', bio: 'Builds robust APIs and beautiful interfaces that make complex systems feel simple.' },
            { name: 'Norberto Camacho', role: 'Backend & DevOps Architect', bio: 'Focuses on reliability, CI/CD, and infrastructure-as-code so your automations never sleep.' },
            { name: 'Javier Lugo', role: 'Backend & Databases Architect', bio: 'Designs high-performance database schemas and queries that power your analytics and AI.' },
            { name: 'Jonathan Ambrose', role: 'Business Advisor & Strategy Lead', bio: 'Guides strategic growth and business alignment.' },
        ]
    },
    socials: {
        title: 'Find us',
        subtitle: 'Metaverse Professional, for Boston-area small businesses.',
        labels: ['Technical demos', 'Community', 'AI Updates', 'Visual Stories', 'NFT Assets', 'Web3 Lab']
    },
    footer: {
        ctaTitle: 'Request a free 15-minute walkthrough',
        ctaSubtitle: 'Bring one task you still do by hand. We’ll suggest a simpler way to do it. No commitment.',
        ctaButton: 'Request a free 15-minute walkthrough',
        tagline: 'Your business needs AI?',
        links: { privacy: 'Privacy Policy', terms: 'Terms of Service' }
    },
    contact: {
        title: 'Request a free 15-minute walkthrough',
        intro: 'Name, business, email, and the one task you want to improve are enough to start.',
        successTitle: 'Request received',
        successMessage: 'We’ll get back to you soon by email. This is not a confirmed appointment.',
        labels: { name: 'Name', company: 'Business', email: 'Email', phone: 'Phone (optional)', interest: 'Request type', details: 'One task you want help with' },
        placeholders: { name: 'Alex Rivera', company: 'Rivera Bakery', email: 'alex@example.com', phone: '+1 (555) 000-0000', details: 'One task you still do by hand' },
        options: ['15-minute walkthrough', 'Full Automation Audit', 'AI & GenAI Solutions', 'Custom Software Development', 'Cloud Infrastructure', 'Other'],
        next: 'Continue',
        submit: 'Send request',
        submitting: 'Sending...',
        privacy: 'Your data is secure. We never share client info.',
        configError: 'Configuration error. Please contact us directly.',
        sendError: 'The request did not go through. Please try again.'
    },
    privacy: {
        title: 'Privacy Policy',
        lastUpdated: 'Last Updated: October 2025',
        sections: [
            {
                heading: '1. Information We Collect',
                content: 'We collect information you provide directly to us, such as when you request a consultation, fill out a form, or communicate with us. This may include your name, email address, phone number, company name, and any other information you choose to provide.'
            },
            {
                heading: '2. How We Use Your Information',
                content: 'We use the information we collect to provide, maintain, and improve our services, to respond to your comments and questions, and to communicate with you about our services and offers.'
            },
            {
                heading: '3. Data Security',
                content: 'We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.'
            },
            {
                heading: '4. Third-Party Services',
                content: 'We may use third-party service providers to help us operate our business. These third parties may have access to your personal information only to perform these tasks on our behalf and are obligated not to disclose or use it for any other purpose.'
            }
        ]
    },
    terms: {
        title: 'Terms of Service',
        lastUpdated: 'Last Updated: October 2025',
        sections: [
            {
                heading: '1. Acceptance of Terms',
                content: 'By accessing or using our website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.'
            },
            {
                heading: '2. Services',
                content: 'Metaverse Professional provides automation, AI consultancy, and software development services. Detailed scope of work will be defined in separate service agreements for clients.'
            },
            {
                heading: '3. Intellectual Property',
                content: 'The materials on this website are protected by applicable copyright and trademark law. You may not modify, copy, or distribute any content without our express written permission.'
            },
            {
                heading: '4. Limitation of Liability',
                content: 'In no event shall Metaverse Professional be liable for any damages (including, without limitation, damages for loss of data or profit) arising out of the use or inability to use the materials on our website.'
            }
        ]
    }
  },
  es: {
    nav: {
      home: 'Inicio',
      process: 'Proceso',
      technologies: 'Tecnologías',
      team: 'Equipo',
      findUs: 'Encuéntranos',
      contact: 'Contacto',
      requestAudit: 'Solicita una asesoría gratis de 15 minutos',
    },
    seo: {
      title: 'Metaverse Professional | ¿Tu negocio necesita IA?',
      description: 'Conecta tu negocio con la IA que prefieras. Podemos crear un sistema sencillo desde cero o automatizar el software que ya usas. Solicita una asesoría gratis de 15 minutos.',
    },
    hero: {
      headline: '¿Tu negocio necesita IA?',
      description: 'Conecta tu negocio con la IA que prefieras. Podemos crear un sistema sencillo desde cero o automatizar el software que ya usas.',
      support: 'Trae una tarea que todavía haces a mano y te proponemos una forma más simple de hacerla. Sin compromiso.',
      ctaPrimary: 'Solicita una asesoría gratis de 15 minutos',
      ctaSecondary: 'Mira cómo se conecta',
    },
    services: {
      heading: 'Dos formas en que podemos ayudar',
      newTitle: '¿Necesitas software nuevo?',
      newBody: 'Podemos crear un sistema sencillo para el trabajo que haces todos los días.',
      newExamples: ['Seguimiento de clientes (CRM)', 'Reservaciones', 'Pagos', 'Software a medida'],
      existingTitle: '¿Ya tienes software?',
      existingBody: 'Conectamos las herramientas que ya usas y automatizamos el trabajo repetitivo entre ellas.',
    },
    connect: {
      heading: 'Mira cómo se conecta',
      intro: 'Una tarea puede pasar de las herramientas que ya tienes, por una conexión que preparamos, hasta la IA que prefieras.',
      businessTitle: 'Tu negocio',
      businessItems: [
        { id: 'customers', label: 'Clientes' },
        { id: 'bookings', label: 'Reservaciones' },
        { id: 'payments', label: 'Pagos' },
        { id: 'spreadsheets', label: 'Hojas de cálculo' },
        { id: 'crm', label: 'CRM que ya usas' },
      ],
      middleTitle: 'Metaverse Professional',
      middleItems: [
        { id: 'apis', label: 'APIs' },
        { id: 'mcp', label: 'Conexiones MCP' },
        { id: 'automation', label: 'Automatización' },
        { id: 'custom', label: 'Software a medida' },
      ],
      apiLine: 'Una API es una forma en que dos herramientas intercambian información.',
      mcpLine: 'MCP es una forma estándar de dejar que un asistente de IA use una herramienta, cuando esa herramienta lo permite.',
      aiTitle: 'Tu IA preferida',
      aiItems: [
        { id: 'chatgpt', label: 'ChatGPT' },
        { id: 'claude', label: 'Claude' },
        { id: 'grok', label: 'Grok' },
        { id: 'copilot', label: 'Microsoft Copilot' },
      ],
      aiNote: 'Estos son nombres de productos, no una alianza. Lo que se puede conectar depende de tus herramientas, tu plan y tus permisos.',
    },
    demo: {
      heading: 'Prueba un ejemplo interactivo',
      label: 'Demo',
      hint: 'Elige una tarea. El diagrama marca ese camino y muestra un borrador de ejemplo. Esto no contacta a un asistente en vivo.',
      choose: 'Elige un ejemplo',
      draftLabel: 'Lo que la IA podría redactar',
      approve: 'Aprueba este borrador',
      approved: 'Aprobado en esta demo. No se envió ningún mensaje.',
      disclaimer: 'Solo datos de ejemplo. No se envía nada hasta que apruebas, y esta vista no contacta a nadie.',
      options: [
        {
          id: 'followup',
          label: 'Da seguimiento a un cliente nuevo',
          business: ['customers'],
          middle: ['automation'],
          scene: 'Ejemplo: María preguntó ayer por un pastel de cumpleaños. Nadie ha contestado.',
          draft: 'Hola María, gracias por preguntar por el pastel de cumpleaños. Podemos el sábado por la tarde. ¿Qué tamaño y sabor tienes en mente?',
        },
        {
          id: 'appointment',
          label: 'Atiende una cita',
          business: ['bookings'],
          middle: ['automation'],
          scene: 'Ejemplo: Jaime pidió el jueves a las 2 pm. Ese horario está libre.',
          draft: 'Hola Jaime, el jueves a las 2 pm está libre. Responde que sí y lo apartamos.',
        },
        {
          id: 'request',
          label: 'Encuentra una solicitud abierta',
          business: ['spreadsheets', 'crm'],
          middle: ['automation'],
          scene: 'Ejemplo: una hoja de cálculo y el CRM todavía tienen tres pendientes sin respuesta.',
          draft: 'Tienes 3 pendientes: la factura 104 lleva 6 días, la factura 108 vence el viernes, y la pregunta de catering del martes no tiene respuesta.',
        },
      ],
    },
    walkthrough: {
      heading: 'Solicita una asesoría gratis de 15 minutos',
      body: 'Trae una tarea que todavía haces a mano y te proponemos una forma más simple de hacerla. Sin compromiso.',
      note: 'Esto envía una solicitud. No confirma un horario.',
    },
    process: {
      title: 'Cómo',
      titleHighlight: 'funciona',
      subtitle: 'Un recorrido gratuito, una sola tarea y un piloto opcional solo después de acordar el alcance.',
      steps: [
        { title: 'Recorrido gratuito', desc: 'Muéstrenos una cosa que todavía hace a mano. Le diremos qué simplificaríamos primero. Sin compromiso.', tags: ['Sin compromiso'] },
        { title: 'Elija una tarea', desc: 'Escogemos una sola tarea para mejorar, para que el primer paso siga siendo pequeño.', tags: ['Una tarea'] },
        { title: 'Piloto opcional a precio fijo', desc: 'Si quiere que lo construyamos, primero acordamos el alcance. El piloto es opcional y el precio se define solo después de ese acuerdo.', tags: ['Alcance primero'] },
      ]
    },
    techStack: {
        title: 'Pila Tecnológica',
        subtitle: 'Combinamos velocidad low-code con poder full-stack.',
        items: [
            { title: 'LLM y GenAI', desc: 'GPT-4, Claude, Gemini. Prompts a medida y fine-tuning.' },
            { title: 'Cloud Native', desc: 'AWS, GCP, Azure. Serverless y contenedores.' },
            { title: 'Tubería de Datos', desc: 'PostgreSQL, Snowflake, Vector DBs, ETL.' },
            { title: 'Orquestación', desc: 'Zapier, Make, n8n. Automatización visual.' },
            { title: 'Frontend', desc: 'React, Next.js para paneles personalizados.' },
            { title: 'Low Code', desc: 'Retool, Bubble. Interfaces MVP rápidas.' },
            { title: 'Backend API', desc: 'Python/Node.js microservicios y lógica pesada.' },
            { title: 'Seguridad', desc: 'Auth0, SSO, Control de acceso basado en roles.' },
            { title: 'Scripting', desc: 'TypeScript, Python para unir sistemas.' },
        ]
    },
    team: {
        title: 'Conozca a los',
        titleHighlight: 'Arquitectos',
        subtitle: 'Un equipo multidisciplinario que combina IA, nube e ingeniería full-stack.',
        members: [
            { name: 'Enrique Gamboa', role: 'Arquitecto de IA y Nube', bio: 'Diseña agentes de IA, tuberías de datos y arquitecturas en la nube rápidas, seguras y escalables.' },
            { name: 'Elias Ordaz', role: 'Arquitecto Backend y Frontend', bio: 'Construye APIs robustas e interfaces hermosas que hacen que los sistemas complejos parezcan simples.' },
            { name: 'Norberto Camacho', role: 'Arquitecto Backend y DevOps', bio: 'Se enfoca en la confiabilidad, CI/CD e infraestructura como código para que sus automatizaciones nunca duerman.' },
            { name: 'Javier Lugo', role: 'Arquitecto Backend y Bases de Datos', bio: 'Diseña esquemas de bases de datos de alto rendimiento y consultas que impulsan su análisis e IA.' },
            { name: 'Jonathan Ambrose', role: 'Asesor Comercial y Estrategia', bio: 'Guía el crecimiento estratégico y la alineación comercial.' },
        ]
    },
    socials: {
        title: 'Dónde encontrarnos',
        subtitle: 'Metaverse Professional, para pequeños negocios del área de Boston.',
        labels: ['Demos técnicas', 'Comunidad', 'Actualizaciones IA', 'Historias Visuales', 'Activos NFT', 'Laboratorio Web3']
    },
    footer: {
        ctaTitle: 'Solicita una asesoría gratis de 15 minutos',
        ctaSubtitle: 'Trae una tarea que todavía haces a mano y te proponemos una forma más simple de hacerla. Sin compromiso.',
        ctaButton: 'Solicita una asesoría gratis de 15 minutos',
        tagline: '¿Tu negocio necesita IA?',
        links: { privacy: 'Política de Privacidad', terms: 'Términos de Servicio' }
    },
    contact: {
        title: 'Solicita una asesoría gratis de 15 minutos',
        intro: 'Con tu nombre, negocio, correo y una tarea que quieres mejorar basta para empezar.',
        successTitle: 'Solicitud recibida',
        successMessage: 'Te responderemos pronto por correo. Esto no es una cita confirmada.',
        labels: { name: 'Nombre', company: 'Negocio', email: 'Correo', phone: 'Teléfono (opcional)', interest: 'Tipo de solicitud', details: 'Una tarea con la que quieres ayuda' },
        placeholders: { name: 'Ana Ruiz', company: 'Panadería Ruiz', email: 'ana@ejemplo.com', phone: '+1 (555) 000-0000', details: 'Una tarea que todavía haces a mano' },
        options: ['Asesoría gratis de 15 minutos', 'Auditoría completa', 'Soluciones de IA y GenAI', 'Desarrollo de software a medida', 'Infraestructura cloud', 'Otro'],
        next: 'Continuar',
        submit: 'Enviar solicitud',
        submitting: 'Enviando...',
        privacy: 'Sus datos están seguros. Nunca compartimos información de clientes.',
        configError: 'Error de configuración. Contáctenos directamente.',
        sendError: 'La solicitud no se envió. Inténtelo de nuevo.'
    },
    privacy: {
        title: 'Política de Privacidad',
        lastUpdated: 'Última actualización: Octubre 2025',
        sections: [
            {
                heading: '1. Información que Recopilamos',
                content: 'Recopilamos información que usted nos proporciona directamente, como cuando solicita una consulta, completa un formulario o se comunica con nosotros. Esto puede incluir su nombre, dirección de correo electrónico, número de teléfono, nombre de la empresa y cualquier otra información que decida proporcionar.'
            },
            {
                heading: '2. Cómo Usamos su Información',
                content: 'Usamos la información que recopilamos para proporcionar, mantener y mejorar nuestros servicios, para responder a sus comentarios y preguntas, y para comunicarnos con usted sobre nuestros servicios y ofertas.'
            },
            {
                heading: '3. Seguridad de los Datos',
                content: 'Implementamos medidas técnicas y organizativas apropiadas para proteger su información personal contra el acceso no autorizado, alteración, divulgación o destrucción.'
            },
            {
                heading: '4. Servicios de Terceros',
                content: 'Podemos utilizar proveedores de servicios externos para ayudarnos a operar nuestro negocio. Estos terceros pueden tener acceso a su información personal solo para realizar estas tareas en nuestro nombre y están obligados a no divulgarla ni usarla para ningún otro propósito.'
            }
        ]
    },
    terms: {
        title: 'Términos de Servicio',
        lastUpdated: 'Última actualización: Octubre 2025',
        sections: [
            {
                heading: '1. Aceptación de los Términos',
                content: 'Al acceder o utilizar nuestro sitio web y servicios, usted acepta estar sujeto a estos Términos de Servicio y todas las leyes y regulaciones aplicables.'
            },
            {
                heading: '2. Servicios',
                content: 'Metaverse Professional proporciona servicios de automatización, consultoría de IA y desarrollo de software. El alcance detallado del trabajo se definirá en acuerdos de servicio separados para los clientes.'
            },
            {
                heading: '3. Propiedad Intelectual',
                content: 'Los materiales en este sitio web están protegidos por las leyes de derechos de autor y marcas registradas aplicables. No puede modificar, copiar o distribuir ningún contenido sin nuestro permiso expreso por escrito.'
            },
            {
                heading: '4. Limitación de Responsabilidad',
                content: 'En ningún caso Metaverse Professional será responsable de ningún daño (incluidos, entre otros, daños por pérdida de datos o ganancias) que surjan del uso o la incapacidad de usar los materiales en nuestro sitio web.'
            }
        ]
    }
  }
};
