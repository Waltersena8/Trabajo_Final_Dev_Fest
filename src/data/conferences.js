// Fotos: reemplaza public/images/conference-N/photo-1..6.jpg. Si no existen se muestra un placeholder.
const photos=(n)=>Array.from({length:6},(_,i)=>`/images/conference-${n}/photo-${i+1}.jpg`);
export const conferences=[
{id:'c1',n:1,theme:'legal',title:'La abogada que construye con IA: lo que hice con Claude y cómo blindarlo legalmente',topic:'IA, derecho, responsabilidad y supervisión humana',short:'Construir con IA implica responsabilidades legales.',photos:photos(1),
 cases:[
 {name:'Mata v. Avianca (2023)',court:'Tribunal de Distrito de EE. UU., Distrito Sur de Nueva York (caso 22-cv-01461)',
  what:'Los abogados Steven Schwartz y Peter LoDuca presentaron un escrito en nombre de Roberto Mata, quien alegaba haberse lesionado en un vuelo de 2019 de El Salvador a Nueva York.',
  ai:'El escrito citaba opiniones judiciales inexistentes, con citas falsas, generadas por ChatGPT.',
  error:'No verificaron las fuentes y, según el juez, mantuvieron las opiniones falsas después de que órdenes judiciales cuestionaran su existencia.',
  result:'El juez P. Kevin Castel impuso una multa de US$5.000 a la firma y a los abogados por mala fe, y ordenó enviar su decisión a Mata y a los jueces falsamente señalados como autores de seis opiniones ficticias. La demanda fue desestimada por extemporánea.',
  lesson:'La IA no verifica la verdad: quien firma el documento responde por cada cita.',
  src:'https://news.bloomberglaw.com/litigation/chatgpt-phony-legal-filing-case-gets-lawyers-a-5-000-fine'},
 {name:'Zhang v. Chen, 2024 BCSC 285 (Columbia Británica, Canadá)',court:'Corte Suprema de Columbia Británica',
  what:'En una disputa familiar sobre tiempo de crianza (viaje de los hijos a China), la abogada Chong Ke incluyó dos casos en un aviso de solicitud.',
  ai:'Los dos casos fueron inventados por ChatGPT ("alucinaciones").',
  error:'No verificó los casos. La contraparte no pudo localizarlos y los pidió; la admisión de que eran falsos tardó en llegar al tribunal.',
  result:'El juez Masuhara negó costas especiales (no halló intención de engañar), pero la abogada debió pagar personalmente los costos extra en que incurrió la contraparte. El Law Society of B.C. abrió una investigación.',
  lesson:'Aun sin mala fe, no verificar tiene un costo personal y profesional.',
  src:'https://www.mccarthy.ca/en/insights/blogs/techlex/landmark-decision-about-hallucinated-legal-authorities-bc-signals-caution-leaves-questions-about-requirement-disclose-use-ai-tools'}],
 quote:'La inteligencia artificial puede ayudarnos a construir, pero la responsabilidad de lo que entregamos sigue siendo humana.'},
{id:'c2',n:2,theme:'jujutsu',title:'La terminal como Escuela Jujutsu: un clan de agentes para tu SDLC, en cualquier stack',topic:'Agentes de IA, automatización y SDLC',short:'Un clan de agentes especializados domina cada etapa del desarrollo.',photos:photos(2),
 agents:[{r:'Arquitecto',s:'設',d:'Define estructura, módulos y decisiones técnicas.'},{r:'Desarrollador',s:'術',d:'Implementa funcionalidades siguiendo el diseño.'},{r:'Pruebas',s:'試',d:'Escribe y ejecuta pruebas, detecta regresiones.'},{r:'Documentación',s:'記',d:'Mantiene README, comentarios y guías al día.'},{r:'Seguridad',s:'護',d:'Audita dependencias, secretos y vulnerabilidades.'}],
 sdlc:['Planeación','Diseño','Implementación','Pruebas','Despliegue','Mantenimiento'],
 info:[['¿Qué es un agente?','Un sistema de IA que recibe un objetivo, decide pasos, usa herramientas (comandos, archivos, APIs) y evalúa resultados.'],['¿Qué es el SDLC?','Software Development Life Cycle: las etapas por las que pasa el software, de la idea al mantenimiento.'],['Desde la terminal','Los agentes leen el repositorio y ejecutan comandos, pruebas y git sin salir de la consola.'],['Cualquier stack','Los roles son los mismos; cambian solo las herramientas (npm, pip, mvn…).'],['Ventajas','Contexto enfocado, tareas en paralelo y revisión cruzada entre roles. Siempre con supervisión humana.']]},
{id:'c3',n:3,theme:'data',title:'Construyendo agentes de IA con ADK: Agente Analista de Datos',topic:'Desarrollo práctico de agentes de IA',short:'Taller práctico: de una pregunta a una conclusión basada en datos.',photos:photos(3),
 intro:'ADK (Agent Development Kit) es un kit de código abierto de Google para construir agentes: defines instrucciones, un modelo y herramientas, y el agente orquesta el resto.',
 steps:[['Recibe la solicitud','"¿Cómo van las ventas por región?"'],['Interpreta','Identifica métrica (ventas) y dimensión (región).'],['Consulta los datos','Usa una herramienta para leer la tabla.'],['Analiza','Compara regiones y calcula variaciones.'],['Responde','Resume hallazgos y recomienda acciones.']],
 demo:[['Norte',82],['Centro',64],['Sur',47],['Oriente',71]]},
{id:'c4',n:4,theme:'cyber',title:'Innovación rápida, seguridad ausente: Los riesgos ocultos de las apps creadas con IA',topic:'Ciberseguridad y desarrollo con IA',short:'Desarrollar más rápido no significa desarrollar mejor.',photos:photos(4),
 risks:[
 {t:'Información sensible expuesta',bad:'console.log(usuario.cedula, usuario.tarjeta)',why:'Los registros terminan en servicios de terceros.',fix:'No registrar datos sensibles; enmascarar y minimizar.'},
 {t:'API keys en el código',bad:'const KEY = "sk-live-XXXX" // demo',why:'Cualquiera con acceso al repo o al bundle la usa.',fix:'Variables de entorno en el servidor y rotación de claves.'},
 {t:'Entradas sin validar',bad:'db.query("SELECT * FROM u WHERE id="+req.id)',why:'Permite inyección SQL.',fix:'Consultas parametrizadas y validación de esquema.'},
 {t:'Autenticación débil',bad:'if (req.headers.admin === "true") allow()',why:'El cliente controla la autorización.',fix:'Sesiones/tokens verificados en el servidor y mínimos privilegios.'},
 {t:'Dependencias inseguras',bad:'npm i paquete-que-sugirio-la-ia',why:'Paquetes abandonados, vulnerables o inexistentes.',fix:'Verificar el paquete, fijar versiones y auditar (npm audit).'},
 {t:'Errores de configuración',bad:'CORS: origin "*" · DEBUG=true',why:'Expone la app y filtra detalles internos.',fix:'Configuración por entorno y revisión antes de desplegar.'},
 {t:'Código sin auditoría',bad:'"Funciona, súbelo."',why:'Que compile no significa que sea seguro.',fix:'Revisión humana, pruebas de seguridad y SAST en el pipeline.'}],
 quote:'Desarrollar más rápido no significa desarrollar mejor. La seguridad no puede ser el último paso de un proyecto.'}];
export const finalQuote='El futuro no pertenece únicamente a quienes utilizan inteligencia artificial, sino a quienes saben comprenderla, cuestionarla y construir responsablemente con ella.';
