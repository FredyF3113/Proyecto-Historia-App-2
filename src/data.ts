import { Lesson, Challenge, Badge } from './types';

export const MOCK_LESSONS: Lesson[] = [
  {
    id: 'caral',
    title: 'Caral - La Primera Ciudad',
    description: 'Es el origen de la civilización en el Perú y América, perteneciente al periodo precerámico.',
    icon: '🏛️',
    order: 1,
    period: '3000 - 1800 a.C.',
    progress: 0
  },
  {
    id: 'pre-inca',
    title: 'Culturas Pre-Incaicas',
    description: 'Este es un periodo muy amplio que abarca todas las civilizaciones que surgieron después de Caral y antes del apogeo inca.',
    icon: '🏺',
    order: 2,
    period: '1500 a.C. - 1400 d.C.',
    progress: 0
  },
  {
    id: 'inca',
    title: 'La Cultura Inca',
    description: 'Representa el último y más grande imperio que se desarrolló en el Perú antes de la llegada de los españoles.',
    icon: '🏛️',
    order: 3,
    period: '1400 - 1532 d.C.',
    progress: 0
  },
  {
    id: 'virreinato',
    title: 'El Virreinato del Perú',
    description: 'Se inicia con la conquista española del Imperio Inca y se consolida como la entidad política que gobernó la región durante casi 300 años.',
    icon: '📜',
    order: 4,
    period: '1542 - 1821 d.C.',
    progress: 0
  },
  {
    id: 'independencia',
    title: 'La Independencia',
    description: 'Este proceso culmina con la declaración de la independencia del Perú, marcando el fin del Virreinato.',
    icon: '🕊️',
    order: 5,
    period: 'Proclamada en 1821',
    progress: 0
  },
  {
    id: 'angamos',
    title: 'La Batalla de Angamos',
    description: 'Un evento clave dentro de la Guerra del Pacífico (1879-1884), que ocurrió varias décadas después de consolidada la independencia.',
    icon: '⚓',
    order: 6,
    period: '8 de octubre de 1879',
    progress: 0
  }
];

export const MOCK_CHALLENGES: Challenge[] = [
  {
    id: 'linea-incas',
    title: 'Línea de tiempo Incanas',
    description: 'Completa misiones y gana XP extra',
    xpReward: 60,
    difficulty: 'Intermedio',
    progress: 0,
    questions: [
      {
        id: 'q1',
        question: '¿Quién fue el primer Inca del Tahuantinsuyo?',
        options: ['Manco Cápac', 'Pachacútec', 'Atahualpa', 'Huáscar'],
        correctAnswer: 'Manco Cápac',
        explanation: 'Manco Cápac fue el fundador legendario de la dinastía inca y el primer gobernante del Cusco.'
      },
      {
        id: 'q2',
        question: '¿En qué año llegó Francisco Pizarro a Perú?',
        options: ['1492', '1532', '1542', '1552'],
        correctAnswer: '1532',
        explanation: 'Francisco Pizarro llegó a las costas peruanas en 1532, iniciando el proceso de conquista.'
      },
      {
        id: 'q2-1',
        question: '¿Qué Inca expandió el imperio hasta su máxima extensión?',
        options: ['Pachacútec', 'Huayna Cápac', 'Túpac Yupanqui', 'Sinchi Roca'],
        correctAnswer: 'Huayna Cápac',
        explanation: 'Huayna Cápac llevó al Imperio Inca a su máxima expansión territorial, llegando hasta el río Ancasmayo (Colombia).'
      },
      {
        id: 'q2-2',
        question: '¿Cómo se llamaban los mensajeros que recorrían los caminos del incanato?',
        options: ['Curacas', 'Chasquis', 'Mitimaes', 'Yanaconas'],
        correctAnswer: 'Chasquis',
        explanation: 'Los chasquis eran jóvenes corredores que transportaban mensajes y mercancías por todo el sistema de caminos inca (Capac Ñan).'
      }
    ]
  },
  {
    id: 'lima-colonial',
    title: 'Explora Lima Colonial',
    description: 'Gana hasta 48 XP',
    xpReward: 48,
    difficulty: 'Fácil',
    progress: 0,
    questions: [
      {
        id: 'q3',
        question: '¿Cuál fue la capital del Virreinato del Perú?',
        options: ['Cusco', 'Lima', 'Arequipa', 'Trujillo'],
        correctAnswer: 'Lima',
        explanation: 'Lima fue fundada por Francisco Pizarro en 1535 y se convirtió en la capital del Virreinato del Perú.'
      },
      {
        id: 'q3-1',
        question: '¿Qué río atraviesa la ciudad de Lima?',
        options: ['Río Chillón', 'Río Rímac', 'Río Lurín', 'Río Santa'],
        correctAnswer: 'Río Rímac',
        explanation: 'El río Rímac es el principal río que atraviesa el centro histórico de Lima.'
      },
      {
        id: 'q3-2',
        question: '¿Cómo se le conocía a Lima durante la época colonial?',
        options: ['La Ciudad Blanca', 'La Ciudad de los Reyes', 'La Ciudad Imperial', 'La Ciudad de la Eterna Primavera'],
        correctAnswer: 'La Ciudad de los Reyes',
        explanation: 'Lima fue fundada el 18 de enero de 1535 con el nombre de "Ciudad de los Reyes" por su cercanía a la festividad de la Epifanía.'
      }
    ]
  },
  {
    id: 'repaso-virreinato',
    title: 'Quiz: Repaso Virreinato',
    description: 'Gana hasta 88 XP',
    xpReward: 88,
    difficulty: 'Difícil',
    progress: 0,
    questions: [
      {
        id: 'q4-1',
        question: '¿Quién fue el último virrey del Perú?',
        options: ['Blasco Núñez de Vela', 'Francisco de Toledo', 'José de la Serna', 'Manuel Amat y Junyent'],
        correctAnswer: 'José de la Serna',
        explanation: 'José de la Serna fue el último virrey efectivo del Perú, derrotado en la Batalla de Ayacucho en 1824.'
      },
      {
        id: 'q4-2',
        question: '¿Qué institución española controlaba el comercio con las colonias?',
        options: ['El Real Convictorio', 'La Casa de Contratación de Sevilla', 'El Tribunal del Consulado', 'La Real Audiencia'],
        correctAnswer: 'La Casa de Contratación de Sevilla',
        explanation: 'La Casa de Contratación de Sevilla regulaba todo el tráfico comercial y de personas entre España y sus colonias americanas.'
      },
      {
        id: 'q4-3',
        question: '¿Cómo se llamaba el sistema de trabajo forzado en las minas?',
        options: ['Encomienda', 'Mita', 'Obraje', 'Yanaconaje'],
        correctAnswer: 'Mita',
        explanation: 'La mita minera era un sistema de trabajo obligatorio que los indígenas debían cumplir en las minas de Potosí y Huancavelica.'
      }
    ]
  },
  {
    id: 'tupac-amaru',
    title: 'La rebelión de Túpac Amaru II',
    description: 'Gana hasta 75 XP',
    xpReward: 75,
    difficulty: 'Intermedio',
    progress: 0,
    questions: [
      {
        id: 'q5-1',
        question: '¿Cuál era el verdadero nombre de Túpac Amaru II?',
        options: ['Mateo Pumacahua', 'José Gabriel Condorcanqui', 'Juan Santos Atahualpa', 'Túpac Katari'],
        correctAnswer: 'José Gabriel Condorcanqui',
        explanation: 'José Gabriel Condorcanqui adoptó el nombre de Túpac Amaru II en honor al último inca de Vilcabamba.'
      },
      {
        id: 'q5-2',
        question: '¿En qué ciudad se inició la rebelión de 1780?',
        options: ['Cusco', 'Tinta', 'Puno', 'Ayacucho'],
        correctAnswer: 'Tinta',
        explanation: 'La rebelión comenzó en Tinta con la captura y ejecución del corregidor Antonio de Arriaga.'
      },
      {
        id: 'q5-3',
        question: '¿Quién fue la esposa y colaboradora fundamental de Túpac Amaru II?',
        options: ['María Parado de Bellido', 'Micaela Bastidas', 'Tomasa Tito Condemayta', 'Clorinda Matto de Turner'],
        correctAnswer: 'Micaela Bastidas',
        explanation: 'Micaela Bastidas fue la estratega y mano derecha de Túpac Amaru II durante la gran rebelión.'
      }
    ]
  },
  {
    id: 'culturas-preincas',
    title: 'Culturas Pre-Incaicas',
    description: 'Descubre los secretos de las civilizaciones antes de los Incas.',
    xpReward: 70,
    difficulty: 'Intermedio',
    progress: 0,
    questions: [
      {
        id: 'q6-1',
        question: '¿Qué cultura es conocida por sus famosas cabezas clavas?',
        options: ['Paracas', 'Chavín', 'Moche', 'Nazca'],
        correctAnswer: 'Chavín',
        explanation: 'La cultura Chavín, en Áncash, destacó por su arquitectura lítica y esculturas como las cabezas clavas y el Lanzón Monolítico.'
      },
      {
        id: 'q6-2',
        question: '¿Qué cultura destacó por sus avanzadas técnicas de trepanación craneana?',
        options: ['Nazca', 'Paracas', 'Chimú', 'Tiahuanaco'],
        correctAnswer: 'Paracas',
        explanation: 'Los Paracas fueron expertos cirujanos que realizaban trepanaciones craneanas para curar heridas de guerra o por motivos rituales.'
      },
      {
        id: 'q6-3',
        question: '¿Qué cultura es famosa por sus geoglifos gigantes visibles desde el aire?',
        options: ['Moche', 'Nazca', 'Wari', 'Caral'],
        correctAnswer: 'Nazca',
        explanation: 'Las Líneas de Nazca son geoglifos que representan animales y figuras geométricas, cuyo propósito sigue siendo materia de estudio.'
      }
    ]
  },
  {
    id: 'el-incanato',
    title: 'El Incanato',
    description: 'Domina los conocimientos sobre el Imperio del Sol.',
    xpReward: 90,
    difficulty: 'Difícil',
    progress: 0,
    questions: [
      {
        id: 'q7-1',
        question: '¿Cuál era la base de la organización social incaica?',
        options: ['La Panaca', 'El Ayllu', 'La Mita', 'El Curacazgo'],
        correctAnswer: 'El Ayllu',
        explanation: 'El Ayllu era la unidad básica de la sociedad inca, formada por familias unidas por vínculos de parentesco y trabajo común.'
      },
      {
        id: 'q7-2',
        question: '¿Qué sistema de contabilidad utilizaban los Incas?',
        options: ['Yupana', 'Quipu', 'Tocapu', 'Quillca'],
        correctAnswer: 'Quipu',
        explanation: 'Los quipus eran sistemas de cuerdas y nudos de colores que servían para llevar la contabilidad y registrar información importante.'
      },
      {
        id: 'q7-3',
        question: '¿Cómo se llamaba el principio de ayuda mutua entre los miembros del Ayllu?',
        options: ['Mita', 'Minka', 'Ayni', 'Chunca'],
        correctAnswer: 'Ayni',
        explanation: 'El Ayni era el sistema de reciprocidad familiar: "hoy por ti, mañana por mí", fundamental en la economía inca.'
      }
    ]
  },
  {
    id: 'peru-siglo-xxi',
    title: 'Perú en el Siglo XXI',
    description: 'Retos y logros del Perú contemporáneo.',
    xpReward: 50,
    difficulty: 'Fácil',
    progress: 0,
    questions: [
      {
        id: 'q8-1',
        question: '¿En qué año celebró el Perú su Bicentenario de Independencia?',
        options: ['2000', '2010', '2021', '2024'],
        correctAnswer: '2021',
        explanation: 'El 28 de julio de 2021 se conmemoraron los 200 años de la proclamación de la independencia del Perú.'
      },
      {
        id: 'q8-2',
        question: '¿Cuál es uno de los sectores que ha dado mayor reconocimiento internacional al Perú recientemente?',
        options: ['Industria Automotriz', 'Gastronomía', 'Tecnología Aeroespacial', 'Moda de Invierno'],
        correctAnswer: 'Gastronomía',
        explanation: 'La gastronomía peruana es reconocida mundialmente, habiendo ganado múltiples premios como mejor destino culinario del mundo.'
      },
      {
        id: 'q8-3',
        question: '¿Qué ciudadela inca fue elegida como una de las Nuevas Siete Maravillas del Mundo en 2007?',
        options: ['Choquequirao', 'Kuelap', 'Machu Picchu', 'Ollantaytambo'],
        correctAnswer: 'Machu Picchu',
        explanation: 'Machu Picchu recibió este reconocimiento mundial el 7 de julio de 2007, impulsando enormemente el turismo en el siglo XXI.'
      }
    ]
  }
];

export const MOCK_BADGES: Badge[] = [
  { id: 'b1', name: 'Explorador', levelRequired: 2, icon: '🗺️', description: 'Nivel 2' },
  { id: 'b2', name: 'Exacto', levelRequired: 4, icon: '🎯', description: 'Nivel 4' },
  { id: 'b3', name: 'Cartógrafo', levelRequired: 6, icon: '📜', description: 'Nivel 6' },
  { id: 'b4', name: 'Cronista', levelRequired: 8, icon: '✒️', description: 'Nivel 8' },
  { id: 'b5', name: 'Guardián', levelRequired: 10, icon: '🛡️', description: 'Nivel 10' },
  { id: 'b6', name: 'Viajero', levelRequired: 12, icon: '🧭', description: 'Nivel 12' }
];
