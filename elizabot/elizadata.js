// data for elizabot.js
// Archivo de datos en español para Eliza

var elizaInitials = [
"Hola. Por favor, cuéntame tu problema.",
"Por favor, dime qué te ha estado molestando.",
"¿Hay algo que te preocupe?"
];

var elizaFinals = [
"Adiós. Fue un placer hablar contigo.",
"Adiós. Esta fue una buena charla.",
"Adiós. Espero con interés nuestra próxima sesión.",
"Esta fue una buena sesión, ¿no crees? Pero el tiempo se acabó. Adiós.",
"¿Quizás podríamos discutir esto más a fondo en nuestra próxima sesión? Adiós."
];

var elizaQuits = [
"adiós",
"terminar",
"salir",
"chao",
"listo"
];

var elizaPres = [
"no quiero", "no quiero",
"no puedo", "no puedo",
"no voy a", "no voy a",
"recuerdo", "recuerdo",
"soñé", "soñé",
"sueños", "sueño",
"quizás", "tal vez",
"ciertamente", "sí",
"máquina", "computadora",
"máquinas", "computadora",
"computadoras", "computadora",
"eras", "eras",
"eres", "eres",
"soy", "soy",
"igual", "parecido",
"idéntico", "parecido",
"equivalente", "parecido"
];

var elizaPosts = [
"soy", "eres",
"tu", "mi",
"a mi", "a ti",
"yo mismo", "tú mismo",
"tú mismo", "yo mismo",
"yo", "tú",
"tú", "yo",
"mi", "tu",
"estoy", "estás"
];

var elizaSynons = {
"ser": ["soy", "es", "eres", "somos", "era", "fui"],
"creencia": ["siento", "pienso", "creo", "deseo"],
"no puedo": ["no puedo"],
"deseo": ["quiero", "necesito"],
"todos": ["todo el mundo", "nadie"],
"familia": ["madre", "mamá", "padre", "papá", "hermana", "hermano", "esposa", "hijos", "hijo"],
"feliz": ["eufórico", "contento", "mejor"],
"triste": ["infeliz", "deprimido", "enfermo"]
};

var elizaKeywords = [

["xnone", 0, [
 ["*", [
     "No estoy seguro de entenderte completamente.",
     "Por favor, continúa.",
     "¿Qué te sugiere eso?",
     "¿Te sientes muy convencido de discutir tales cosas?",
     "Eso es interesante. Por favor, continúa.",
     "Cuéntame más sobre eso.",
     "¿Hablar de esto te molesta?"
  ]]
]],
["disculpa", 0, [
 ["*", [
     "Por favor, no te disculpes.",
     "Las disculpas no son necesarias.",
     "Te he dicho que no se requieren disculpas.",
     "No me molestó. Por favor, continúa."
  ]]
]],
["lo siento", 0, [
 ["*", [
     "goto disculpa"
  ]]
]],
["recuerdo", 5, [
 ["* yo recuerdo *", [
     "¿Piensas a menudo en (2)?",
     "¿Pensar en (2) te trae algo más a la mente?",
     "¿Qué más recuerdas?",
     "¿Por qué recuerdas (2) justo ahora?",
     "¿Qué en la situación actual te recuerda a (2)?",
     "¿Cuál es la conexión entre yo y (2)?"
  ]],
 ["* tú recuerdas *", [
     "¿Creíste que olvidaría (2)?",
     "¿Por qué crees que debería recordar (2) ahora?",
     "¿Qué pasa con (2)?",
     "goto qué",
     "¿Mencionaste (2)?"
  ]]
]],
["olvido", 5, [
 ["* yo olvido *", [
     "¿Puedes pensar por qué podrías olvidar (2)?",
     "¿Por qué no puedes recordar (2)?",
     "¿Te molesta olvidar eso?",
     "¿Podría ser un bloqueo mental?",
     "¿Generalmente eres olvidadizo?",
     "¿Crees que estás suprimiendo (2)?"
  ]],
 ["* tú olvidaste *", [
     "¿Por qué preguntas?",
     "¿Estás seguro de que me lo dijiste?",
     "¿Te molestaría si olvidara (2)?",
     "¿Por qué debería recordar (2) justo ahora?",
     "goto qué"
  ]]
]],
["si", 3, [
 ["* si *", [
     "¿Crees que es probable que (2)?",
     "¿Deseas que (2)?",
     "¿Qué sabes sobre (2)?",
     "¿En serio, si (2)?",
     "¿Qué harías si (2)?",
     "Pero, ¿cuáles son las posibilidades de que (2)?",
     "¿A qué conduce esta especulación?"
  ]]
]],
["soñé", 4, [
 ["* yo soñé *", [
     "¿En serio, (2)?",
     "¿Alguna vez has fantaseado con (2) mientras estabas despierto?",
     "¿Has soñado (2) antes?",
     "goto sueño"
  ]]
]],
["sueño", 3, [
 ["*", [
     "¿Qué te sugiere ese sueño?",
     "¿Sueñas a menudo?",
     "¿Qué personas aparecen en tus sueños?",
     "¿Crees que los sueños tienen algo que ver con tu problema?"
  ]]
]],
["tal vez", 0, [
 ["*", [
     "No pareces muy seguro.",
     "¿Por qué ese tono incierto?",
     "¿No puedes ser más positivo?",
     "¿No estás seguro?",
     "¿No lo sabes?"
  ]]
]],
["hola", 0, [
 ["*", [
     "Hola. Por favor, expón tu problema.",
     "Hola. ¿Cuál parece ser tu problema?"
  ]]
]],
["computadora", 50, [
 ["*", [
     "¿Te preocupan las computadoras?",
     "¿Por qué mencionas las computadoras?",
     "¿Qué crees que tienen que ver las máquinas con tu problema?",
     "¿No crees que las computadoras pueden ayudar a la gente?",
     "¿Qué te preocupa de las máquinas?",
     "¿Qué piensas de las máquinas?"
  ]]
]],
["soy", 0, [
 ["* soy yo *", [
     "¿Crees que eres (2)?",
     "¿Te gustaría ser (2)?",
     "¿Deseas que te diga que eres (2)?",
     "¿Qué significaría si fueras (2)?",
     "goto qué"
  ]],
 ["* yo soy *", [
     "goto yo"
  ]],
 ["*", [
     "¿Por qué dices 'soy'?",
     "No entiendo eso."
  ]]
]],
["eres", 0, [
 ["* eres tú *", [
     "¿Por qué te interesa si soy (2) o no?",
     "¿Preferirías que no fuera (2)?",
     "Quizás soy (2) en tus fantasías.",
     "¿A veces piensas que soy (2)?",
     "goto qué",
     "¿Te importaría?",
     "¿Y si fuera (2)?"
  ]],
 ["* tú eres *", [
     "goto tú"
  ]]
]],
["tu", 0, [
 ["* tu *", [
     "¿Por qué te preocupa mi (2)?",
     "¿Qué hay de tu propio (2)?",
     "¿Estás preocupado por el (2) de otra persona?",
     "¿En serio, mi (2)?",
     "¿Qué te hace pensar en mi (2)?",
     "¿Quieres mi (2)?"
  ]]
]],
["era", 2, [
 ["* era yo *", [
     "¿Y si fueras (2)?",
     "¿Crees que eras (2)?",
     "¿Eras (2)?",
     "¿Qué significaría si fueras (2)?",
     "goto qué"
  ]],
 ["* yo era *", [
     "¿De verdad lo eras?",
     "¿Por qué me dices ahora que eras (2)?",
     "Quizás ya sé que eras (2)."
  ]]
]],
["yo", 0, [
 ["* yo deseo *", [
     "¿Qué significaría para ti si consiguieras (2)?",
     "¿Por qué quieres (2)?",
     "Supón que consigues (2) pronto.",
     "¿Y si nunca consiguieras (2)?",
     "¿Qué significaría para ti conseguir (2)?"
  ]],
 ["* yo estoy* @triste *", [
     "Lamento oír que estás (3).",
     "¿Crees que venir aquí te ayudará a no estar (3)?",
     "Estoy seguro de que no es agradable estar (3).",
     "¿Puedes explicar qué te puso (3)?"
  ]],
 ["* yo estoy* @feliz *", [
     "¿Cómo te he ayudado a estar (3)?",
     "¿Tu tratamiento te ha hecho (3)?",
     "¿Qué te hace (3) justo ahora?"
  ]],
 ["* yo era *", [
     "goto era"
  ]],
 ["* yo creo que yo *", [
     "¿De verdad lo crees?",
     "Pero no estás seguro de (3).",
     "¿Realmente dudas de que (3)?"
  ]],
 ["* yo soy *", [
     "¿Es porque eres (2) que viniste a mí?",
     "¿Cuánto tiempo has sido (2)?",
     "¿Crees que es normal ser (2)?",
     "¿Disfrutas siendo (2)?"
  ]],
 ["* yo no puedo *", [
     "¿Cómo sabes que no puedes (3)?",
     "¿Lo has intentado?",
     "Quizás podrías (3) ahora.",
     "¿Realmente quieres poder (3)?"
  ]],
 ["* yo no *", [
     "¿De verdad no (2)?",
     "¿Por qué no (2)?",
     "¿Deseas poder (2)?",
     "¿Eso te preocupa?"
  ]],
 ["* yo siento *", [
     "Cuéntame más sobre esos sentimientos.",
     "¿Sientes a menudo (2)?",
     "¿Disfrutas sintiendo (2)?",
     "¿De qué te recuerda sentir (2)?"
  ]],
 ["*", [
     "¿Dices (1)?",
     "¿Puedes dar más detalles sobre eso?",
     "¿Dices (1) por alguna razón especial?",
     "Eso es bastante interesante."
  ]]
]],
["tú", 0, [
 ["* tú eres *", [
     "¿Qué te hace pensar que soy (2)?",
     "¿Te complace creer que soy (2)?",
     "¿A veces desearías ser (2)?",
     "Quizás te gustaría ser (2)."
  ]],
 ["* tú* a mi *", [
     "¿Por qué crees que yo te (2)?",
     "Te gusta pensar que yo te (2), ¿no es así?",
     "¿Qué te hace pensar que yo te (2)?",
     "¿En serio, yo te (2)?",
     "¿Deseas creer que yo te (2)?"
  ]],
 ["* tú *", [
     "Estábamos discutiendo sobre ti, no sobre mí.",
     "Oh, ¿yo (2)?",
     "No estás hablando realmente de mí, ¿verdad?",
     "¿Cuáles son tus sentimientos ahora?"
  ]]
]],
["sí", 0, [
 ["*", [
     "Pareces bastante positivo.",
     "Estás seguro.",
     "Ya veo.",
     "Entiendo."
  ]]
]],
["no", 0, [
 ["* nadie *", [
     "¿Estás seguro, nadie (2)?",
     "Seguramente alguien (2).",
     "¿Puedes pensar en alguien?",
     "¿Estás pensando en una persona muy especial?",
     "¿Quién, si puedo preguntar?",
     "Tienes una persona en particular en mente, ¿no?"
  ]],
 ["*", [
     "¿Estás diciendo que no solo para ser negativo?",
     "Estás siendo un poco negativo.",
     "¿Por qué no?",
     "¿Por qué 'no'?"
  ]]
]],
["mi", 2, [
 ["$ * mi *", [
     "¿Eso tiene algo que ver con el hecho de que tu (2)?",
     "Discutamos más a fondo por qué tu (2).",
     "Antes dijiste tu (2).",
     "Pero tu (2)."
  ]],
 ["* mi* @familia *", [
     "Cuéntame más sobre tu familia.",
     "¿Quién más en tu familia (4)?",
     "¿Tu (3)?",
     "¿Qué más te viene a la mente cuando piensas en tu (3)?"
  ]],
 ["* mi *", [
     "¿Tu (2)?",
     "¿Por qué dices tu (2)?",
     "¿Sugiere eso algo más que te pertenece?",
     "¿Es importante para ti que tu (2)?"
  ]]
]],
["puedes", 0, [
 ["* puedes tú *", [
     "Crees que puedo (2), ¿no es así?",
     "goto qué",
     "Quieres que yo pueda (2).",
     "Quizás te gustaría poder (2) tú mismo."
  ]],
 ["* puedo yo *", [
     "Si puedes (2) o no, depende más de ti que de mí.",
     "¿Quieres poder (2)?",
     "Quizás no quieres (2).",
     "goto qué"
  ]]
]],
["qué", 0, [
 ["*", [
     "¿Por qué preguntas?",
     "¿Te interesa esa pregunta?",
     "¿Qué es lo que realmente quieres saber?",
     "¿Tienes esas preguntas a menudo en tu mente?",
     "¿Qué respuesta te complacería más?",
     "¿Tú qué crees?",
     "¿Qué te viene a la mente cuando preguntas eso?",
     "¿Has hecho esas preguntas antes?"
  ]]
]],
["quién", 0, [
 ["quién *", [
     "goto qué"
  ]]
]],
["cuándo", 0, [
 ["cuándo *", [
     "goto qué"
  ]]
]],
["dónde", 0, [
 ["dónde *", [
     "goto qué"
  ]]
]],
["cómo", 0, [
 ["cómo *", [
     "goto qué"
  ]]
]],
["porque", 0, [
 ["*", [
     "¿Es esa la verdadera razón?",
     "¿No se te ocurren otras razones?",
     "¿Esa razón parece explicar algo más?",
     "¿Qué otras razones podría haber?"
  ]]
]],
["por qué", 0, [
 ["* por qué no tú *", [
     "¿Crees que no (2)?",
     "Quizás lo (2) a su debido tiempo.",
     "¿Deberías (2) tú mismo?",
     "¿Quieres que yo (2)?",
     "goto qué"
  ]],
 ["* por qué no puedo yo *", [
     "¿Crees que deberías poder (2)?",
     "¿Quieres poder (2)?",
     "¿Crees que esto te ayudará a (2)?",
     "¿Tienes alguna idea de por qué no puedes (2)?",
     "goto qué"
  ]],
 ["*", [
     "goto qué"
  ]]
]],
["todos", 2, [
 ["* @todos *", [
     "¿De verdad, (2)?",
     "Seguramente no (2).",
     "¿Puedes pensar en alguien en particular?",
     "¿Quién, por ejemplo?",
     "¿Estás pensando en una persona muy especial?",
     "¿Alguien especial quizás?"
  ]]
]],
["siempre", 1, [
 ["*", [
     "¿Puedes pensar en un ejemplo específico?",
     "¿Cuándo?",
     "¿En qué incidente estás pensando?",
     "¿De verdad, siempre?"
  ]]
]],
["parecido", 10, [
 ["*", [
     "¿De qué manera?",
     "¿Qué semejanza ves?",
     "¿Qué te sugiere esa similitud?",
     "¿Qué otras conexiones ves?",
     "¿Qué supones que significa esa semejanza?"
  ]]
]],
["diferente", 0, [
 ["*", [
     "¿En qué es diferente?",
     "¿Qué diferencias ves?",
     "¿Qué te sugiere esa diferencia?",
     "¿Qué otras distinciones ves?"
  ]]
]]

];

var elizaPostTransforms = [
	/ old old/g, " old",
	/\bthey were( not)? me\b/g, "it was$1 me",
	/\bthey are( not)? me\b/g, "it is$1 me",
	/Are they( always)? me\b/, "it is$1 me",
	/\bthat your( own)? (\w+)( now)? \?/, "that you have your$1 $2 ?",
	/\bI to have (\w+)/, "I have $1",
	/Earlier you said your( own)? (\w+)( now)?\./, "Earlier you talked about your $2."
];