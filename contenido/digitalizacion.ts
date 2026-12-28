// Textos propios de /servicios/digitalizacion-negocios. Título, portada, precio y cierre están en textos.json
export const AREAS = {
  h: '¿Qué tareas puedes dejar de hacer manualmente?',
  p: 'Cada negocio tiene necesidades diferentes. Estas son algunas de las tareas que puedo ayudarte a simplificar.',
  nota: 'Lo que se puede automatizar depende de los programas que uses y de los permisos que den. Lo compruebo antes de pasarte un presupuesto.',
  lista: [
    { t: 'Atención al cliente y WhatsApp', p: 'Organiza las consultas de tus clientes, automatiza respuestas frecuentes, gestiona solicitudes y envía confirmaciones y recordatorios.', l: ['Respuestas automáticas a preguntas frecuentes', 'Recepción y clasificación de consultas', 'Confirmaciones de citas y reservas', 'Recordatorios a clientes', 'Registro de nuevos contactos'], fondo: '#1F4D3A', tinta: '#fff' },
    { t: 'Clientes y ventas', p: 'Evita perder oportunidades comerciales y mantén organizados tus contactos, presupuestos y seguimientos.', l: ['Registro automático de nuevos clientes', 'Organización de contactos', 'Seguimiento de presupuestos enviados', 'Recordatorios para contactar con clientes', 'Avisos cuando llega una nueva solicitud'], fondo: '#FFC83D', tinta: '#14211A' },
    { t: 'Administración y facturación', p: 'Simplifica tareas administrativas y reduce el tiempo que dedicas a gestionar documentos, facturas y registros.', l: ['Organización de facturas recibidas', 'Extracción de datos de documentos PDF', 'Preparación de registros de gastos e ingresos', 'Avisos de vencimientos y pagos', 'Organización de documentación'], fondo: '#A51D3F', tinta: '#fff' },
    { t: 'Pedidos e inventario', p: 'Mantén un mejor control de tus productos, pedidos y proveedores sin depender de tantas comprobaciones manuales.', l: ['Control de existencias', 'Avisos cuando un producto está a punto de agotarse', 'Registro de pedidos', 'Seguimiento de entregas', 'Actualización de inventarios entre canales de venta'], fondo: '#BCD9F5', tinta: '#14211A' },
    { t: 'Tareas y organización interna', p: 'Organiza el trabajo diario, automatiza avisos y evita que las tareas pendientes se pierdan entre correos y mensajes.', l: ['Creación automática de tareas', 'Asignación de responsables', 'Recordatorios de tareas pendientes', 'Organización de calendarios', 'Seguimiento de solicitudes e incidencias'], fondo: '#330508', tinta: '#fff' },
    { t: 'Informes y control del negocio', p: 'Reúne la información importante de tu actividad y conviértela en informes que puedas consultar fácilmente.', l: ['Informes periódicos de ventas', 'Seguimiento de ingresos y gastos', 'Recopilación automática de datos', 'Paneles de control', 'Avisos sobre resultados o valores que requieren atención'], fondo: '#BFE3C7', tinta: '#14211A' },
  ],
}

// Cada paso: [antes, después, si después lo sigue haciendo la persona]
type Paso = [string, string, boolean?]
export const EJEMPLOS = {
  h: 'Así podría funcionar en tu negocio',
  p: 'La automatización no es igual para todos. Descubre cómo podría aplicarse a diferentes actividades.',
  nota: 'Son ejemplos para explicar la idea, no trabajos ya hechos.',
  lista: [
    { t: 'Una peluquería', antes: 'Responde constantemente mensajes para confirmar citas, consultar disponibilidad y resolver las mismas dudas.', despues: 'Un sistema de reservas puede organizar las citas, enviar confirmaciones y recordar automáticamente a cada cliente cuándo tiene su próxima sesión.', pasos: [['Suena un mensaje', 'El cliente elige hora'], ['Miras la agenda', 'La cita queda apuntada'], ['Buscas un hueco', 'Le llega la confirmación'], ['Contestas', 'Recibe un recordatorio'], ['Lo apuntas a mano', 'Tú sigues con las tijeras', true]] as Paso[] },
    { t: 'Una asesoría o despacho administrativo', antes: 'Recibe facturas y documentos por correo y tiene que descargarlos, abrirlos, clasificarlos y registrar manualmente su información.', despues: 'Los documentos pueden descargarse, clasificarse y procesarse automáticamente, dejando los datos preparados para su revisión.', pasos: [['Abres el correo', 'Llega el correo'], ['Descargas la factura', 'La factura se descarga'], ['La abres y la lees', 'Se guarda en su carpeta'], ['La guardas en su carpeta', 'Los datos quedan listos'], ['Copias los datos', 'Tú los revisas', true]] as Paso[] },
    { t: 'Una empresa de reformas', antes: 'Recibe solicitudes desde diferentes canales y puede perder el seguimiento de clientes y presupuestos.', despues: 'Las solicitudes pueden centralizarse, registrarse como oportunidades comerciales y generar recordatorios para realizar el seguimiento.', pasos: [['Te llaman por teléfono', 'Todo entra en una lista'], ['Te escriben por WhatsApp', 'Se crea la ficha'], ['Te llega un correo', 'Tú haces el presupuesto', true], ['Haces el presupuesto', 'Te salta un aviso'], ['Intentas acordarte de llamar', 'Tú llamas a tiempo', true]] as Paso[] },
  ],
}

export const BUSCADOR = {
  h: '¿Qué tareas te gustaría dejar de hacer manualmente?',
  p: 'Selecciona el problema que más se parece a tu situación y descubre cómo podría simplificarse.',
  vacio: 'Elige una frase y te cuento por dónde empezaría.',
  cta: 'Quiero estudiar esta solución',
  lista: [
    ['Recibo demasiados mensajes y no llego a responderlos.', 'Las preguntas que se repiten pueden contestarse solas, y el resto puede llegarte ordenado, con el nombre y el motivo. Así tú respondes a lo que de verdad necesita una persona.'],
    ['Pierdo mucho tiempo organizando facturas y documentos.', 'Puedes automatizar la recepción y clasificación de documentos, extraer información de facturas y preparar los datos para su registro. Así reduces parte del trabajo manual y mantienes la documentación más organizada.'],
    ['Se me escapan clientes y presupuestos.', 'Cada solicitud puede quedar registrada con sus datos y la fecha del presupuesto. Si pasan unos días sin respuesta, te llega un aviso para que llames.'],
    ['No tengo un control claro de pedidos y existencias.', 'Los pedidos y las existencias pueden estar en un mismo sitio, con un aviso cuando un producto esté a punto de agotarse. Así no dependes de ir a mirar la estantería.'],
    ['Repito las mismas tareas todos los días.', 'Si siempre sigues los mismos pasos, muchas veces se pueden encadenar: copiar un dato, mandar un aviso, crear una tarea. Cuéntame cuál es la tuya y miro si se puede.'],
    ['Me cuesta reunir los datos para saber cómo va mi negocio.', 'Los datos de ventas, gastos o pedidos pueden reunirse en un informe que se actualiza cada semana o cada mes, sin que tengas que ir copiándolos de un sitio a otro.'],
  ],
}

export const PASOS = {
  h: 'De una tarea repetitiva a un proceso más sencillo',
  lista: [
    ['Analizo tu negocio', 'Me cuentas cómo trabajas, qué herramientas utilizas y qué tareas te quitan más tiempo.'],
    ['Detecto oportunidades', 'Estudio qué procesos pueden simplificarse, digitalizarse o automatizarse.'],
    ['Diseño la solución', 'Selecciono las herramientas y conexiones que mejor se adaptan a tus necesidades.'],
    ['Implemento y compruebo', 'Configuro la solución, realizo pruebas y verifico que funcione correctamente.'],
  ],
}
