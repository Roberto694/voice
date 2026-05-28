/**
 * ÁRBOL BINARIO DE DECISIÓN PARA ORIENTACIÓN VOCACIONAL
 * Vocatio - Career Guidance App
 * 
 * Estructura: Cada nodo contiene:
 * - pregunta: String con la pregunta dicotómica
 * - si/no: Referencia al siguiente nodo o carrera final
 * - Nodos hoja contienen: carrera, descripción, perfil, salarioPromedio, demanda
 */

export const vocationalTree = {
  id: "root",
  pregunta: "¿Te apasiona la tecnología y resolver problemas lógicos?",
  descripcion: "Primera pregunta clave sobre tu afinidad con la tecnología",
  nivel: 0,
  
  si: {
    id: "tech_lover",
    pregunta: "¿Prefieres trabajar con interfaces visuales o con sistemas backend?",
    descripcion: "Definiendo tu enfoque en tecnología",
    nivel: 1,
    
    si: {
      id: "visual_tech",
      pregunta: "¿Te interesa más crear experiencias de usuario atractivas o desarrollar aplicaciones complejas?",
      descripcion: "Frontend vs Full-Stack",
      nivel: 2,
      
      si: {
        // Nodo hoja - Carrera
        id: "ux_design",
        carrera: "Diseño de Experiencia de Usuario (UX/UI)",
        descripcion: "Especialista en diseñar interfaces intuitivas y atractivas para aplicaciones y sitios web. Trabajarás en la creación de experiencias digitales que combinen estética con funcionalidad.",
        perfil: "Creativo, empático, detallista, con habilidades artísticas y pensamiento analítico",
        competencias: ["Diseño visual", "Prototipado", "Investigación de usuarios", "Adobe Creative Suite", "Figma"],
        salarioPromedio: "$45,000 - $75,000 USD/año",
        demanda: "Alta",
        mercado: "Startups, agencias digitales, grandes empresas tech",
        futuro: "Campo en crecimiento exponencial con demanda global constante"
      },
      
      no: {
        // Nodo hoja - Carrera
        id: "software_eng",
        carrera: "Ingeniería de Software",
        descripcion: "Desarrollador full-stack que crea aplicaciones completas desde cero. Trabajarás con múltiples tecnologías, bases de datos, servidores y interfaces de usuario.",
        perfil: "Lógico, paciente, resolvedor de problemas, autodidacta, comunicador",
        competencias: ["Programación multi-lenguaje", "Arquitectura de software", "Bases de datos", "APIs", "DevOps"],
        salarioPromedio: "$60,000 - $120,000 USD/año",
        demanda: "Muy Alta",
        mercado: "Empresas de todo tamaño, startups tech, empresas financieras",
        futuro: "Demanda global muy alta, oportunidades remotas, salarios competitivos"
      }
    },
    
    no: {
      id: "backend_systems",
      pregunta: "¿Te interesan las bases de datos, seguridad informática o análisis de datos?",
      descripcion: "Especializaciones backend",
      nivel: 2,
      
      si: {
        // Nodo hoja - Carrera
        id: "data_scientist",
        carrera: "Ciencia de Datos e Inteligencia Artificial",
        descripcion: "Experto en análisis de datos masivos, machine learning y creación de sistemas inteligentes. Trabajarás en extraer insights valiosos de grandes volúmenes de información.",
        perfil: "Analítico, estadístico, matemático, resolvedor de problemas complejos, pensador creativo",
        competencias: ["Python", "Machine Learning", "Estadística", "Big Data", "SQL", "TensorFlow"],
        salarioPromedio: "$70,000 - $150,000 USD/año",
        demanda: "Muy Alta",
        mercado: "Tech companies, instituciones financieras, gobiernos, investigación",
        futuro: "Una de las profesiones más demandadas y mejor pagadas del futuro"
      },
      
      no: {
        // Nodo hoja - Carrera
        id: "cybersecurity",
        carrera: "Ciberseguridad e Infraestructura IT",
        descripcion: "Protector de sistemas digitales contra amenazas. Diseñarás y mantendrás infraestructuras seguras, gestionarás redes y prevendrás ataques cibernéticos.",
        perfil: "Vigilante, pensador estratégico, persistente, detallista, responsable",
        competencias: ["Redes", "Protocolos de seguridad", "Penetration testing", "Administración de sistemas", "Criptografía"],
        salarioPromedio: "$65,000 - $130,000 USD/año",
        demanda: "Crítica",
        mercado: "Todos los sectores industriales, gobiernos, instituciones financieras",
        futuro: "Crítica para todas las organizaciones con presencia digital"
      }
    }
  },
  
  no: {
    id: "not_tech",
    pregunta: "¿Te atraen más las disciplinas relacionadas con las personas o con la salud?",
    descripcion: "Explorando carreras en humanidades y salud",
    nivel: 1,
    
    si: {
      id: "people_oriented",
      pregunta: "¿Prefieres ayudar a entender el comportamiento humano o trabajar directamente en la salud física?",
      descripcion: "Psicología vs Medicina",
      nivel: 2,
      
      si: {
        // Nodo hoja - Carrera
        id: "psychology",
        carrera: "Psicología Clínica y Counseling",
        descripcion: "Profesional dedicado a entender y tratar problemas mentales y emocionales. Trabajarás con pacientes, grupos o comunidades para mejorar su bienestar psicológico.",
        perfil: "Empático, buen oyente, paciente, comprensivo, ético, comunicador efectivo",
        competencias: ["Escucha activa", "Empatía", "Análisis de conducta", "Ética profesional", "Comunicación terapéutica"],
        salarioPromedio: "$45,000 - $90,000 USD/año",
        demanda: "Alta",
        mercado: "Clínicas privadas, hospitales, recursos humanos, educación, asesoría",
        futuro: "En crecimiento con mayor conciencia sobre salud mental"
      },
      
      no: {
        // Nodo hoja - Carrera
        id: "medicine",
        carrera: "Medicina y Cirugía",
        descripcion: "Médico profesional dedicado a la prevención, diagnóstico y tratamiento de enfermedades. Trabajarás en hospitales, clínicas o centros de investigación mejorando la salud de las personas.",
        perfil: "Dedicado, responsable, decisivo, con habilidades manuales finas, científico, altruista",
        competencias: ["Anatomía", "Diagnóstico clínico", "Procedimientos quirúrgicos", "Farmacología", "Ética médica"],
        salarioPromedio: "$80,000 - $200,000+ USD/año",
        demanda: "Alta",
        mercado: "Hospitales, clínicas privadas, investigación, industria farmacéutica",
        futuro: "Profesión indispensable con demanda permanente y status social"
      }
    },
    
    no: {
      id: "creative_business",
      pregunta: "¿Te interesa más la creatividad artística o el mundo empresarial y administrativo?",
      descripcion: "Arte vs Negocios",
      nivel: 2,
      
      si: {
        // Nodo hoja - Carrera
        id: "graphic_design",
        carrera: "Diseño Gráfico y Comunicación Visual",
        descripcion: "Creativo visual que comunica ideas mediante elementos gráficos. Diseñarás logos, campañas publicitarias, materiales de marketing y contenido visual para marcas.",
        perfil: "Artístico, creativo, comunicador visual, innovador, con ojo estético",
        competencias: ["Diseño visual", "Branding", "Tipografía", "Adobe Creative Suite", "Pensamiento creativo"],
        salarioPromedio: "$40,000 - $80,000 USD/año",
        demanda: "Media-Alta",
        mercado: "Agencias publicitarias, startups, empresas de marketing, freelance",
        futuro: "Demanda en línea, creatividad siempre requerida en el mundo digital"
      },
      
      no: {
        // Nodo hoja - Carrera
        id: "business_admin",
        carrera: "Administración de Empresas y Gestión",
        descripcion: "Profesional que lidera organizaciones, optimiza procesos y toma decisiones estratégicas. Gestionar recursos, equipos y dirigir el crecimiento empresarial.",
        perfil: "Líder natural, estratega, organizador, comunicador, orientado a resultados",
        competencias: ["Gestión empresarial", "Liderazgo", "Análisis financiero", "Estrategia", "Comunicación"],
        salarioPromedio: "$55,000 - $150,000+ USD/año",
        demanda: "Alta",
        mercado: "Todas las industrias, startups, multinacionales, emprendimiento",
        futuro: "Siempre necesario en cualquier organización, escalable hacia altos ejecutivos"
      }
    }
  }
};

/**
 * Función helper para obtener todas las carreras del árbol
 */
export const getAllCareers = (node, careers = []) => {
  if (node.carrera) {
    // Es un nodo hoja (carrera final)
    careers.push({
      id: node.id,
      carrera: node.carrera,
      descripcion: node.descripcion,
      perfil: node.perfil,
      competencias: node.competencias,
      salarioPromedio: node.salarioPromedio,
      demanda: node.demanda,
      mercado: node.mercado,
      futuro: node.futuro
    });
  } else {
    // Es un nodo de decisión, recursa a los hijos
    if (node.si) getAllCareers(node.si, careers);
    if (node.no) getAllCareers(node.no, careers);
  }
  return careers;
};

/**
 * Función para calcular el nivel máximo del árbol
 */
export const getTreeDepth = (node) => {
  if (!node.si && !node.no) {
    return 1; // Nodo hoja
  }
  const siDepth = node.si ? getTreeDepth(node.si) : 0;
  const noDepth = node.no ? getTreeDepth(node.no) : 0;
  return 1 + Math.max(siDepth, noDepth);
};

export default vocationalTree;
