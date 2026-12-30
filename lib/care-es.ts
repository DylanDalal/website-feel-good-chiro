import type { CarePage } from './care';
const tratamiento = {
  image: '/images/back-treatment.jpg',
  imageAlt:
    'El Dr. Frankie Amarillas tratando la espalda de un paciente en Tampa',
  imagePosition: '22% center',
};
const manos = {
  image: '/images/hands-on-back.jpg',
  imageAlt:
    'Las manos del Dr. Frankie sobre la espalda de un paciente durante el tratamiento',
  imagePosition: '30% center',
};
const espaldaAlta = {
  image: '/images/upper-back-treatment.jpg',
  imageAlt:
    'El Dr. Frankie Amarillas trabajando la parte alta de la espalda de un paciente',
  imagePosition: '62% center',
};
const ejercicio = {
  image: '/images/rehab-straps.jpg',
  imageAlt:
    'El Dr. Frankie Amarillas haciendo ejercicio con correas de suspensión',
};
const consultorio = {
  image: '/images/treatment-room.jpg',
  imageAlt: 'El Dr. Frankie Amarillas en su sala de tratamiento en Tampa',
  imagePosition: '75% center',
};
const instrumento = {
  image: '/images/soft-tissue-tool.jpg',
  imageAlt:
    'El Dr. Frankie usando un instrumento de tejidos blandos en la nuca de un paciente',
  imagePosition: '58% center',
  imageCaption: 'Técnica de tejidos blandos con instrumento en el cuello.',
};
const sauna = {
  image: '/images/infrared-sauna.jpg',
  imageAlt: 'El sauna infrarrojo de Feel Good Chiropractic en Tampa',
  imagePosition: 'right center',
};
export const carePagesEs: CarePage[] = [
  {
    slug: 'quiropractica',
    title: 'Cuidado Quiropráctico en Tampa',
    label: 'Cuidado quiropráctico',
    kind: 'service',
    headline: 'El buen cuidado empieza con una buena conversación.',
    description:
      'Cuidado quiropráctico personalizado en Tampa con el Dr. Frankie Amarillas: evaluación, tratamiento manual y rehabilitación. Se habla español.',
    intro:
      'Una espalda adolorida. Un cuello rígido. Algo que ya no se mueve como antes. En Feel Good Chiropractic, su cita empieza con lo que usted siente y con aquello a lo que quiere volver.',
    ...tratamiento,
    sections: [
      {
        heading: 'Sus metas forman parte del plan.',
        paragraphs: [
          'Tal vez quiera pasar la jornada de trabajo con más comodidad, girar la cabeza al conducir o volver al gimnasio. Traiga esos detalles. Ayudan al Dr. Frankie a conectar el examen con lo que de verdad importa en su día a día.',
          'Su historial de salud, su movimiento y sus síntomas guían el siguiente paso. Puede ser cuidado quiropráctico, rehabilitación, otra opción de tratamiento o una referencia cuando se necesite otro tipo de atención.',
        ],
      },
      {
        heading: 'Más que un ajuste.',
        paragraphs: [
          'Un plan de cuidado puede combinar tratamiento manual con formas prácticas de moverse, trabajar y hacer ejercicio. Las técnicas se eligen después del examen y se conversan con usted antes de comenzar.',
        ],
        points: [
          'Manipulación articular o movilización más suave, cuando sea apropiado',
          'Técnicas de tejidos blandos para los músculos y tejidos circundantes',
          'Ejercicios funcionales y rehabilitación',
          'Orientación ergonómica para el trabajo y la rutina diaria',
        ],
      },
      {
        heading: 'Entienda sus opciones.',
        paragraphs: [
          'La manipulación espinal es una opción sin medicamentos para algunos problemas musculoesqueléticos. Los beneficios varían y no es apropiada para toda persona ni para toda condición. Puede haber molestia temporal; converse con el Dr. Frankie sobre riesgos, alternativas y cualquier condición de salud.',
          'Usted debe saber qué se le recomienda, por qué y cómo se evaluará su progreso. Feel Good Chiropractic no exige contratos a largo plazo. Haga preguntas, comparta sus preferencias y avísele a la oficina si sus síntomas cambian.',
        ],
      },
      {
        heading: 'Cuidado en distintas etapas de la vida.',
        paragraphs: [
          'La edad, las lesiones previas, la salud ósea y otras condiciones médicas pueden influir en el examen y en las opciones de tratamiento. Los adultos mayores deben comentar sobre medicamentos, osteoporosis, caídas y procedimientos anteriores.',
          'Para un niño o adolescente, llame a la oficina para conversar el motivo de la visita, la disponibilidad de citas y la participación del padre, madre o tutor. Traiga las recomendaciones del equipo de salud del menor. Las molestias de espalda relacionadas con el embarazo también deben conversarse con su proveedor prenatal.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Tengo que recibir un ajuste?',
        answer:
          'Puede conversar su nivel de comodidad y sus preferencias antes de cualquier tratamiento. El examen ayuda a determinar las opciones adecuadas, y usted puede preguntar por alternativas a una técnica en particular.',
      },
      {
        question: '¿Cuántas visitas voy a necesitar?',
        answer:
          'No existe un número fijo para todas las personas. Las recomendaciones dependen de su historial, los hallazgos, sus metas y su respuesta al cuidado. Pregunte cómo se reevaluará el plan conforme avance.',
      },
      {
        question: '¿Puedo venir con un diagnóstico o estudios de imagen?',
        answer:
          'Sí. Traiga los informes pertinentes y una lista de sus medicamentos y otros proveedores de salud. La información existente ayuda a guiar la conversación; aun así puede ser necesaria una evaluación adicional.',
      },
    ],
    related: ['dolor-de-espalda', 'dolor-de-cuello', 'terapia-de-tejidos-blandos'],
    source: {
      label: 'NCCIH: Manipulación espinal',
      url: 'https://www.nccih.nih.gov/health/spinal-manipulation-what-you-need-to-know',
    },
  },
  {
    slug: 'acupuntura',
    title: 'Acupuntura en Tampa, FL',
    label: 'Acupuntura',
    kind: 'service',
    headline: 'Un poco de espacio para concentrarnos en usted.',
    description:
      'Conozca la acupuntura en Tampa con el Dr. Frankie Amarillas, acupunturista certificado: qué esperar y cómo puede encajar en su plan de cuidado.',
    intro:
      '¿Tiene curiosidad por la acupuntura? No necesita saber qué esperar antes de entrar. El Dr. Frankie conversará sus preguntas y le ayudará a decidir si tiene sentido para usted.',
    ...consultorio,
    sections: [
      {
        heading: 'En qué consiste la acupuntura.',
        paragraphs: [
          'La acupuntura utiliza agujas muy finas colocadas en puntos seleccionados del cuerpo. Feel Good Chiropractic usa agujas estériles de un solo uso. El Dr. Frankie cuenta con la credencial de Acupunturista Certificado además de su formación quiropráctica.',
          'Su visita comienza con una conversación sobre síntomas, historial de salud y metas. Informe a la oficina sobre medicamentos, embarazo, trastornos de sangrado, dispositivos implantados y reacciones previas a tratamientos.',
        ],
      },
      {
        heading: 'Dónde puede encajar.',
        paragraphs: [
          'La investigación sugiere que la acupuntura puede ayudar a algunas personas con dolor de espalda o cuello, dolor por osteoartritis de rodilla y ciertos dolores de cabeza. La evidencia y los resultados varían según la condición; no es una cura para todo ni un sustituto de la atención médica necesaria.',
          'Si está considerando la acupuntura para el dolor, el estrés, el sueño u otra preocupación de bienestar, traiga esa pregunta a la consulta. El Dr. Frankie puede explicarle las opciones disponibles y si conviene coordinar con otro proveedor.',
        ],
      },
      {
        heading: 'Sepa qué sigue.',
        paragraphs: [
          'Dígale al Dr. Frankie si le ponen nervioso las agujas. Su comodidad y su consentimiento son parte de la conversación durante toda la visita. Las sensaciones varían, y el tratamiento no debe ser algo que sienta presión por tolerar.',
          'La cantidad y el espaciamiento de las visitas dependen de su plan individual y de su respuesta. Pregunte qué cambios observar, cuándo dar seguimiento y cómo encajaría la acupuntura junto al cuidado quiropráctico o la rehabilitación.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Duele la acupuntura?',
        answer:
          'Las experiencias varían. Algunas personas notan una sensación breve al colocar la aguja, mientras que otras notan muy poco. Comente cualquier molestia para que el tratamiento pueda ajustarse o detenerse.',
      },
      {
        question: '¿Hay efectos secundarios?',
        answer:
          'Puede haber molestia leve o moretones. Las complicaciones graves son poco comunes pero posibles, sobre todo con una técnica inadecuada. Converse su historial médico y sus riesgos personales antes del tratamiento.',
      },
      {
        question: '¿La acupuntura puede ser parte de mi cuidado quiropráctico?',
        answer:
          'Puede conversarse como una parte de un plan individualizado. Combinar tratamientos no es automáticamente mejor para toda preocupación; las recomendaciones deben reflejar sus necesidades y su respuesta.',
      },
    ],
    related: [
      'quiropractica',
      'terapia-de-tejidos-blandos',
      'descompresion-cox',
    ],
    source: {
      label: 'NCCIH: Acupuntura, eficacia y seguridad',
      url: 'https://www.nccih.nih.gov/health/acupuncture-effectiveness-and-safety',
    },
  },
  {
    slug: 'descompresion-cox',
    title: 'Descompresión Espinal Cox en Tampa',
    label: 'Descompresión Cox',
    kind: 'service',
    headline: 'Un enfoque más suave para hablar del dolor de espalda.',
    description:
      'Conozca la flexión-distracción lumbar Cox en Feel Good Chiropractic en Tampa: en qué consiste la técnica y cómo se evalúa si es adecuada para usted.',
    intro:
      'Cuando el dolor de espalda interrumpe su día una y otra vez, ayuda entender las opciones que tiene delante. La flexión-distracción lumbar Cox es una de las técnicas que ofrece el Dr. Frankie.',
    ...tratamiento,
    sections: [
      {
        heading: '¿Qué es la flexión-distracción Cox?',
        paragraphs: [
          'Esta técnica manual utiliza una mesa de tratamiento especializada y un movimiento controlado de la zona lumbar. Suele describirse como descompresión espinal o flexión-distracción. El movimiento y la presión los aplica el profesional y se ajustan a cada paciente.',
          'Es una técnica no quirúrgica. Es distinta de una operación para descomprimir la columna, y recomendar una no significa que la otra sea innecesaria.',
        ],
      },
      {
        heading: 'Primero va la evaluación.',
        paragraphs: [
          'El dolor de espalda, el dolor que se extiende hacia una pierna o un diagnóstico previo de disco pueden plantear dudas sobre si este enfoque es adecuado. Esos síntomas por sí solos no establecen que usted sea candidato.',
          'Traiga sus informes de imagen previos y los detalles de cirugías, implantes, preocupaciones de salud ósea y otra atención médica. El Dr. Frankie considerará sus hallazgos, explicará las opciones y recomendará una referencia cuando corresponda.',
        ],
      },
      {
        heading: 'Un plan con margen para adaptarse.',
        paragraphs: [
          'Si se recomienda el tratamiento, pregunte qué se sentirá, qué riesgos aplican en su caso y qué alternativas existen. Coméntele al Dr. Frankie los síntomas que note durante y después de la sesión.',
          'El progreso debe evaluarse según su comodidad, su función y sus metas. Los ejercicios, los cambios en la actividad diaria y otros cuidados pueden formar parte de la conversación. Ninguna técnica puede prometer reparar un disco ni garantizar que usted evitará una cirugía.',
        ],
      },
    ],
    faqs: [
      {
        question:
          '¿La descompresión espinal sirve para todo problema de espalda?',
        answer:
          'No. Su historial médico y el examen importan. Una cirugía previa, la fragilidad ósea, síntomas neurológicos nuevos y otras condiciones pueden cambiar cuáles opciones son apropiadas.',
      },
      {
        question:
          '¿Puedo preguntar por una hernia de disco o estenosis espinal?',
        answer:
          'Sí. Traiga su diagnóstico y cualquier informe. El Dr. Frankie puede conversar si el cuidado conservador es apropiado, si hace falta una evaluación adicional y cómo coordinar con su médico tratante.',
      },
      {
        question: '¿Debo cancelar una cita con un especialista?',
        answer:
          'Mantenga las citas médicas y de especialistas que le hayan recomendado. El cuidado quiropráctico debe encajar dentro de un plan coordinado, y los síntomas urgentes o progresivos requieren evaluación médica.',
      },
    ],
    related: ['dolor-de-espalda', 'ciatica', 'quiropractica'],
  },
  {
    slug: 'quiropractica-deportiva',
    title: 'Quiropráctico Deportivo en Tampa',
    label: 'Deporte y rehabilitación',
    kind: 'service',
    headline: 'Para aquello a lo que no puede esperar volver.',
    description:
      'Quiropráctica deportiva y rehabilitación funcional en Tampa con el Dr. Frankie Amarillas, Practicante Quiropráctico Deportivo Certificado.',
    intro:
      'Su carrera de la mañana. Una ronda de golf. El próximo entrenamiento. Ya sea que la actividad sea su rutina o su escape de fin de semana, sus metas ayudan a dar forma a su plan de recuperación.',
    ...ejercicio,
    sections: [
      {
        heading: 'No hace falta ser profesional.',
        paragraphs: [
          'El Dr. Frankie es Practicante Quiropráctico Deportivo Certificado. Su enfoque reúne una evaluación del movimiento, cuidado manual cuando es adecuado, y entrenamiento funcional y rehabilitación.',
          'Cuéntele sobre la actividad, cuándo comenzaron los síntomas, los cambios recientes en su entrenamiento y qué necesita lograr para sentirse listo para volver. Una lesión nueva y una molestia recurrente pueden requerir pasos distintos.',
        ],
      },
      {
        heading: 'Reconstruir con un propósito.',
        paragraphs: [
          'La rehabilitación debe corresponder a las exigencias de su actividad. Un plan puede trabajar el movimiento cómodo, la fuerza, la coordinación y el aumento gradual de la carga. La meta es conectar lo que hace en la oficina con lo que necesita fuera de ella.',
        ],
        points: [
          'Conversar sobre correr, levantar pesas, deportes de cancha, golf y ejercicio diario',
          'Revisar el volumen de entrenamiento, la recuperación y los hábitos de movimiento',
          'Fijar metas útiles para volver a la actividad',
          'Coordinar una referencia cuando se necesiten estudios o atención de especialista',
        ],
      },
      {
        heading: 'Una conversación honesta sobre el regreso.',
        paragraphs: [
          'Menos dolor es solo una parte de la recuperación. La confianza, la fuerza y la capacidad de tolerar la actividad también cuentan. Converse cómo se medirá el progreso y cuándo cambiar el plan.',
          'Una sospecha de fractura, una deformidad articular, la incapacidad de usar una extremidad o síntomas de conmoción cerebral necesitan evaluación médica pronta. No siga adelante con una lesión importante mientras espera una cita.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Pueden ayudarme si apenas estoy retomando el ejercicio?',
        answer:
          'Traiga sus preguntas sobre el movimiento, el dolor recurrente y cómo construir una rutina de actividad. El Dr. Frankie puede evaluar sus preocupaciones y conversar un punto de partida apropiado.',
      },
      {
        question:
          '¿La quiropráctica deportiva es lo mismo que la cirugía ortopédica?',
        answer:
          'No. El Dr. Frankie ofrece cuidado quiropráctico y rehabilitación. Un cirujano ortopédico u otro especialista puede ser apropiado para ciertas lesiones; la referencia puede ser parte del plan.',
      },
      {
        question: '¿Puedo reservar un examen físico deportivo?',
        answer:
          'Llame a la oficina para preguntar por la disponibilidad actual, los requisitos de su organización y cualquier formulario que deba completarse antes de agendar.',
      },
    ],
    related: [
      'terapia-de-tejidos-blandos',
      'quiropractica',
      'descompresion-cox',
    ],
    source: {
      label: 'NIAMS: Lesiones deportivas, diagnóstico y tratamiento',
      url: 'https://www.niams.nih.gov/health-topics/sports-injuries/diagnosis-treatment-and-steps-to-take',
    },
  },
  {
    slug: 'recuperacion',
    title: 'Recuperación del Ejercicio y Sauna Infrarrojo en Tampa',
    label: 'Recuperación y sauna',
    kind: 'service',
    headline: 'Recupérese como un atleta. Aunque nunca se haya sentido uno.',
    description:
      'Recuperación del ejercicio en Tampa con el Dr. Frankie Amarillas: ejercicio funcional, cuidado manual y un sauna infrarrojo abierto a todos.',
    intro:
      'El esfuerzo que usted hace cuenta. Lo que pasa después también. Ya sea que entrene para una carrera, corra detrás de sus hijos o esté volviendo al gimnasio, aquí la recuperación es parte del plan.',
    ...sauna,
    sections: [
      {
        heading: 'Personas comunes. Atención de atleta.',
        paragraphs: [
          'Los atletas planifican su recuperación con el mismo cuidado que su entrenamiento. Creemos que un padre de familia, alguien que trabaja en un escritorio o un golfista de fin de semana merece la misma atención. El Dr. Frankie es Practicante Quiropráctico Deportivo Certificado y lleva ese enfoque a cada paciente de una práctica familiar.',
          'Cuéntele cómo es su semana: los entrenamientos, el trabajo, el sueño y las molestias que aparecen después. Esos detalles ayudan a dar forma a un plan de recuperación que se ajuste a su vida real.',
        ],
      },
      {
        heading: 'Cómo puede ser la recuperación.',
        paragraphs: [
          'Recuperarse es más que descansar. Es la manera en que su cuerpo se adapta al trabajo que usted le pide. Un plan puede reunir varias piezas, elegidas después de su examen y ajustadas sobre la marcha.',
        ],
        points: [
          'Ejercicio funcional para desarrollar fuerza, movilidad y control',
          'Cuidado quiropráctico y de tejidos blandos, cuando es adecuado',
          'Tiempo en el sauna infrarrojo de nuestra oficina',
          'Orientación sobre la carga de entrenamiento, los días de descanso y el regreso después de una pausa',
        ],
      },
      {
        heading: 'Sobre el sauna infrarrojo.',
        paragraphs: [
          'Nuestro sauna es infrarrojo. En lugar de calentar el aire a su alrededor como un sauna tradicional, los calentadores infrarrojos calientan su cuerpo directamente, por lo que la cabina se mantiene a una temperatura más baja y cómoda. Muchas personas sienten que una sesión de sauna les ayuda a desconectarse y alivia la rigidez que sigue a un esfuerzo intenso. La investigación sobre el sauna y la recuperación del ejercicio aún está en desarrollo, por lo que lo tratamos como una parte cómoda de un plan y no como un tratamiento para ninguna condición.',
          'El sauna no es para todos. Consulte primero con su médico si está embarazada o si tiene enfermedad cardíaca, presión alta no controlada, presión baja u otra condición afectada por el calor. Evítelo cuando esté enfermo o haya bebido alcohol, mantenga las sesiones cortas, tome agua después y salga de inmediato si se siente mareado o mal.',
          'El sauna está abierto a todos. No necesita ser paciente quiropráctico para reservar una sesión. Llame a la oficina para apartar un horario o pregunte cómo combinarlo con su visita.',
        ],
      },
      {
        heading: 'El ejercicio funcional, explicado.',
        paragraphs: [
          'El ejercicio funcional entrena los movimientos que usted realmente usa: agacharse para recoger algo, cargar las compras, alcanzar algo en alto, impulsarse para correr. El Dr. Frankie puede mostrarle ejercicios en la oficina y ayudarle a armar una rutina para continuar por su cuenta.',
          'Un dolor agudo, una hinchazón importante o un dolor que sigue empeorando no es la molestia normal después del ejercicio. Menciónelo para que pueda evaluarse. Una sospecha de fractura, la incapacidad de usar una extremidad o síntomas de conmoción cerebral necesitan evaluación médica pronta.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Tengo que ser atleta para venir por recuperación?',
        answer:
          'No. La mayoría de nuestros pacientes son personas comunes: padres, profesionales, jubilados y quienes hacen ejercicio los fines de semana. La idea es darle la atención que esperaría un atleta, sea cual sea su nivel de actividad.',
      },
      {
        question: '¿Puedo usar el sauna sin ser paciente quiropráctico?',
        answer:
          'Sí. El sauna infrarrojo está abierto a todos, sea o no paciente. Llame a la oficina al 813-962-2489 para preguntar por la disponibilidad y reservar un horario.',
      },
      {
        question: '¿Es normal el dolor muscular después del ejercicio?',
        answer:
          'Una molestia muscular leve uno o dos días después de un entrenamiento nuevo o más intenso es común y suele pasar sola. Un dolor agudo, con hinchazón o que no mejora merece una evaluación.',
      },
      {
        question: '¿Me darán ejercicios para hacer en casa?',
        answer:
          'Cuando el ejercicio es parte de su plan, el Dr. Frankie puede demostrar los movimientos y explicar con qué frecuencia hacerlos. Pregunte cómo debe cambiar su rutina conforme avanza.',
      },
    ],
    related: [
      'quiropractica-deportiva',
      'terapia-de-tejidos-blandos',
      'quiropractica',
    ],
    source: {
      label: 'Harvard Health: Beneficios y seguridad del sauna (en inglés)',
      url: 'https://www.health.harvard.edu/staying-healthy/saunas-and-your-health',
    },
  },
  {
    slug: 'terapia-de-tejidos-blandos',
    title: 'Terapia de Tejidos Blandos en Tampa',
    label: 'Tejidos blandos',
    kind: 'service',
    headline: 'Cuidado para los músculos que tanto trabajan.',
    description:
      'Conozca las técnicas de tejidos blandos asistidas por instrumento, el tratamiento de pin-and-stretch y la rehabilitación en Feel Good Chiropractic en Tampa.',
    intro:
      'A veces la conversación empieza con un hombro tenso, una espalda cansada o un movimiento que se siente limitado. El cuidado de tejidos blandos puede ser una parte de entender y atender esas preocupaciones.',
    ...instrumento,
    sections: [
      {
        heading: 'Una mirada más cercana al movimiento.',
        paragraphs: [
          'Los músculos y los tejidos que los rodean trabajan junto con sus articulaciones para ayudarle a moverse. El Dr. Frankie considera cómo los síntomas afectan ese movimiento, junto con las exigencias del trabajo, el ejercicio y las lesiones previas.',
          'El examen ayuda a determinar si el cuidado manual de tejidos blandos corresponde en su plan. No toda zona que se siente tensa necesita el mismo tratamiento.',
        ],
      },
      {
        heading: 'Técnicas elegidas para usted.',
        paragraphs: [
          'Entre las especialidades publicadas del Dr. Frankie están la manipulación de tejidos blandos asistida por instrumento y el tratamiento de pin-and-stretch. Estos enfoques usan presión manual o un instrumento de tratamiento, a veces combinados con movimiento.',
          'Pregunte por el motivo de una técnica y cómo se espera que se sienta. Coméntele al Dr. Frankie sobre condiciones de la piel, medicamentos, moretones o sensibilidad antes del tratamiento, y dígalo si una técnica le resulta incómoda.',
        ],
      },
      {
        heading: 'Llévelo a su día a día.',
        paragraphs: [
          'Su plan también puede incluir movilidad, fortalecimiento o un cambio en la actividad que sigue irritando la zona. El tratamiento manual y un plan útil para casa pueden conversarse en conjunto.',
          'Si busca una cita de masaje por separado, llame a la oficina para conocer los servicios y la disponibilidad actuales. Las técnicas de tejidos blandos dentro del cuidado quiropráctico no son necesariamente lo mismo que un masaje reservado aparte.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Más presión siempre es mejor?',
        answer:
          'La intensidad debe ser apropiada para sus hallazgos y su tolerancia. Más presión no es una meta en sí misma. Converse la molestia, la sensibilidad y sus preferencias antes del tratamiento.',
      },
      {
        question: '¿Puedo preguntar por la tensión muscular recurrente?',
        answer:
          'Sí. Explique cuándo regresa y qué actividades la modifican. Ese patrón puede ayudar a guiar el examen y la conversación sobre los siguientes pasos prácticos.',
      },
    ],
    related: ['quiropractica', 'quiropractica-deportiva', 'acupuntura'],
  },
  {
    slug: 'dolor-de-espalda',
    title: 'Quiropráctico para Dolor de Espalda en Tampa',
    label: 'Dolor de espalda',
    kind: 'condition',
    headline: 'Cuando su espalda tiene otros planes.',
    description:
      '¿Dolor de espalda baja, media o alta? El Dr. Frankie Amarillas, quiropráctico en Tampa, le examina y le explica sus opciones en español. Llame al 813-962-2489.',
    intro:
      'Levantarse de la cama, pasar el día sentado en el trabajo, recoger algo del piso: con dolor de espalda, lo de siempre se vuelve difícil. Empecemos por lo que ha cambiado para usted.',
    ...tratamiento,
    sections: [
      {
        heading: 'Su historia importa.',
        paragraphs: [
          'Cuéntele al Dr. Frankie dónde siente el dolor, cuándo empezó y si cambia al sentarse, pararse, caminar o levantar peso. Mencione si el dolor baja hacia una pierna, si nota cambios en la sensibilidad y cualquier cosa que le interrumpa el sueño.',
          'El dolor de espalda baja, la molestia en la espalda media y la tensión en la espalda alta son descripciones, no diagnósticos. El examen ayuda a decidir si el cuidado conservador es apropiado o si hace falta otra evaluación médica.',
        ],
      },
      {
        heading: 'Un plan de cuidado práctico.',
        paragraphs: [
          'Según los hallazgos, su plan puede incluir tratamiento quiropráctico, cuidado de tejidos blandos, ejercicios funcionales u orientación sobre las actividades que empeoran los síntomas. Cuando sea apropiado, también puede conversar sobre la flexión-distracción lumbar Cox y la acupuntura.',
          'Lo que importa son los cambios útiles: con qué comodidad se mueve, qué puede hacer y cómo responde con el tiempo. Toda recomendación debe dejar espacio para volver a evaluar.',
        ],
      },
      {
        heading: 'Hernia de disco, nervio pinzado o estenosis: traiga sus preguntas.',
        paragraphs: [
          'Si le han dicho que tiene una hernia de disco, un nervio pinzado o estenosis espinal, traiga los informes y las recomendaciones que ya tenga. El Dr. Frankie puede ayudarle a entender cómo se relaciona esa información con sus síntomas y sus opciones.',
          'Busque atención de emergencia si aparecen cambios nuevos al orinar o evacuar, adormecimiento en la zona de la ingle, o debilidad fuerte o que empeora en las piernas. Un golpe fuerte, fiebre con dolor de espalda u otros cambios preocupantes también requieren evaluación médica pronta.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Puedo venir por un dolor de espalda crónico?',
        answer:
          'Sí. Traiga el historial de sus síntomas y de los tratamientos anteriores, incluso lo que ayudó y lo que no. La meta es conversar opciones realistas a partir de una evaluación actualizada.',
      },
      {
        question: '¿Necesito una radiografía o una resonancia antes de venir?',
        answer:
          'No todo dolor de espalda necesita estudios de imagen. Su historial y el examen ayudan a determinar si serían útiles o si conviene una referencia.',
      },
      {
        question: '¿Y si el dolor me baja por la pierna?',
        answer:
          'Dígalo al hacer la cita y coméntelo durante la consulta. El dolor, el hormigueo, el adormecimiento o la debilidad en la pierna pueden cambiar la evaluación. Una debilidad nueva o que empeora necesita atención médica pronta.',
      },
    ],
    related: ['ciatica', 'descompresion-cox', 'quiropractica'],
    source: {
      label: 'NCCIH: Manipulación espinal y dolor lumbar (en inglés)',
      url: 'https://www.nccih.nih.gov/health/spinal-manipulation-what-you-need-to-know',
    },
  },
  {
    slug: 'dolor-de-cuello',
    title: 'Quiropráctico para Dolor de Cuello en Tampa',
    label: 'Dolor de cuello',
    kind: 'condition',
    headline: 'Un poco menos de rigidez. Un poco más de libertad.',
    description:
      'Evaluación y cuidado para el dolor y la rigidez de cuello en Tampa con el Dr. Frankie Amarillas, quiropráctico que habla español. Llame al 813-962-2489.',
    intro:
      'Un cuello rígido puede acompañarle desde el escritorio hasta el camino a casa. Sea nuevo, recurrente o relacionado con una lesión, traiga la historia completa a su cita.',
    ...espaldaAlta,
    sections: [
      {
        heading: 'Busquemos el patrón.',
        paragraphs: [
          '¿Cuándo empieza la molestia? ¿Le cuesta girar la cabeza? ¿Nota dolores de cabeza, síntomas que bajan por un brazo, mareos o cambios en el equilibrio? Esos detalles ayudan a guiar el siguiente paso.',
          'El Dr. Frankie considera su historial y su movimiento antes de recomendar un tratamiento. Un choque reciente, otra lesión o síntomas neurológicos nuevos pueden requerir otro nivel de evaluación.',
        ],
      },
      {
        heading: 'Cuidado que respeta su comodidad.',
        paragraphs: [
          'Cuando el cuidado conservador es apropiado, las opciones pueden incluir movilización o manipulación articular, técnicas de tejidos blandos, ejercicios y cambios prácticos en su escritorio o en sus actividades. Puede conversar alternativas y preferencias antes de cualquier tratamiento.',
          'La manipulación del cuello tiene riesgos posibles, entre ellos complicaciones graves aunque poco frecuentes. Pregunte por sus factores de riesgo y por los beneficios y las alternativas de cada técnica propuesta. Su consentimiento importa.',
        ],
      },
      {
        heading: 'El movimiento diario es parte del plan.',
        paragraphs: [
          'Traiga detalles sobre su puesto de trabajo, sus hábitos de sueño y las actividades a las que quiere volver. No existe una postura perfecta para mantener todo el día; la meta es un plan que de verdad pueda seguir.',
          'Un dolor de cabeza repentino y muy fuerte, dificultad para hablar, debilidad, pérdida del equilibrio o dolor de cuello después de un golpe fuerte necesitan evaluación médica inmediata. No espere a una cita quiropráctica de rutina.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Un dolor de cabeza puede venir del cuello?',
        answer:
          'Algunos dolores de cabeza pueden involucrar el cuello, pero tienen muchas causas posibles. Cuéntele al Dr. Frankie cómo se presentan y qué otros síntomas nota. Una referencia médica puede ser apropiada.',
      },
      {
        question: '¿Me pueden evaluar después de un latigazo cervical?',
        answer:
          'Llame para conversar sobre una cita una vez atendida cualquier urgencia. Traiga información sobre el choque, sus síntomas y cualquier evaluación médica que ya le hayan hecho.',
      },
      {
        question: '¿Me tienen que ajustar el cuello?',
        answer:
          'Converse sus preferencias antes del tratamiento. Puede preguntar por opciones más suaves y por alternativas, y puede rechazar una técnica en particular.',
      },
    ],
    related: ['quiropractica', 'terapia-de-tejidos-blandos', 'acupuntura'],
    source: {
      label: 'NCCIH: Beneficios y riesgos de la manipulación espinal (en inglés)',
      url: 'https://www.nccih.nih.gov/health/spinal-manipulation-what-you-need-to-know',
    },
  },
  {
    slug: 'ciatica',
    title: 'Quiropráctico para Ciática en Tampa',
    label: 'Ciática',
    kind: 'condition',
    headline: 'Hablemos de ese dolor que le baja por la pierna.',
    description:
      'Conozca los síntomas de la ciática y las opciones de cuidado conservador con el Dr. Frankie Amarillas en Tampa. Se habla español. Llame al 813-962-2489.',
    intro:
      'Un dolor que va de la espalda o el glúteo hacia la pierna puede hacer difícil sentarse, manejar y caminar. Una evaluación clara es el lugar para empezar.',
    ...manos,
    sections: [
      {
        heading: 'Qué es la ciática.',
        paragraphs: [
          'La ciática describe los síntomas relacionados con la irritación o la compresión en el recorrido del nervio ciático. Puede incluir dolor punzante o ardor en la pierna, hormigueo, adormecimiento o debilidad. El dolor de pierna también puede tener otras causas.',
          'Cuéntele al Dr. Frankie hasta dónde llegan los síntomas, si cambian con el movimiento y cuándo empezaron. Mencione cualquier pérdida de fuerza o cambio en la sensibilidad.',
        ],
      },
      {
        heading: 'Un cuidado acorde con los hallazgos.',
        paragraphs: [
          'El Dr. Frankie considerará si el cuidado quiropráctico conservador es adecuado y si hacen falta más estudios u otra evaluación médica. Traiga los informes si ya tiene estudios de imagen o un diagnóstico.',
          'Un plan puede incluir cambios en sus actividades, rehabilitación y técnicas manuales apropiadas. La flexión-distracción Cox es una de las opciones disponibles en la oficina, pero el enfoque correcto depende de su evaluación individual.',
        ],
      },
      {
        heading: 'Cuándo no esperar.',
        paragraphs: [
          'Vaya a una sala de emergencias si tiene dificultad nueva para orinar, pérdida de control de la vejiga o los intestinos, adormecimiento en los genitales o los glúteos, o debilidad fuerte o que empeora en ambas piernas. Pueden ser señales de un problema serio de la columna.',
          'Si los síntomas empeoran o le impiden hacer sus actividades normales, busque una evaluación médica pronto aunque no tenga esas señales de emergencia.',
        ],
      },
    ],
    faqs: [
      {
        question: '¿Todo dolor de pierna es ciática?',
        answer:
          'No. Los problemas de cadera, articulares, musculares, vasculares y de otro tipo también pueden causar dolor de pierna. Una evaluación es más útil que elegir un tratamiento solo por el nombre del síntoma.',
      },
      {
        question: '¿El cuidado quiropráctico cura la ciática?',
        answer:
          'No se puede garantizar ningún resultado. Que el cuidado quiropráctico sea apropiado depende de la causa, la gravedad y los hallazgos. Algunas personas necesitan atención de otro proveedor o de un especialista.',
      },
      {
        question: '¿Qué debo llevar a la cita?',
        answer:
          'Traiga los informes de imagen que tenga, una lista de sus medicamentos y notas sobre sus síntomas, los tratamientos anteriores y las actividades que mejoran o empeoran el problema.',
      },
    ],
    related: ['dolor-de-espalda', 'descompresion-cox', 'quiropractica'],
    source: {
      label: 'NHS: Ciática, síntomas y señales de alarma (en inglés)',
      url: 'https://www.nhs.uk/conditions/sciatica/',
    },
  },
];
export const servicesEs = carePagesEs.filter((page) => page.kind === 'service');
export const conditionsEs = carePagesEs.filter(
  (page) => page.kind === 'condition',
);
export function findCareEs(slug: string) {
  return carePagesEs.find((page) => page.slug === slug);
}
