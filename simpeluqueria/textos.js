// =====================================================================
//  TEXTOS DE SIMPELUQUERÍA
// ---------------------------------------------------------------------
//  Acá están TODOS los textos que se ven en el juego.
//
//  Cómo editar:
//  - Cambiá solo lo que está entre comillas: 'así'.
//  - No cambies los nombres de la izquierda (nombre:, frases:, mate:, ...).
//  - {algo} entre llaves es un hueco que el juego llena solo.
//    Por ejemplo, 'Día {dia}' se ve como 'Día 3'.
//  - Si querés un apóstrofo dentro del texto, escribí \'  (ejemplo: m\'hijo).
//  - Las listas [ 'a', 'b', 'c' ] pueden tener más o menos frases.
//    El juego elige una al azar.
//  - Guardá el archivo y recargá la página para ver los cambios.
// =====================================================================
const TEXTOS = {

  // ------------------------------------------------------------ pantalla de título
  titulo: 'SimPeluquería',
  subtitulo: 'El simulador de pelos más uruguayo del mundo',
  intro: 'Tenés un puestito de peluquería en la Feria de Tristán Narvaja. Para ganar: juntá $U 50.000, o llegá a Punta del Este y quedate con 5 estrellas 3 días seguidos.',
  girar: 'Girá el celu para jugar',
  pantallaCompleta: 'Pantalla completa',
  moneda: '$U',

  botones: {
    jugar: '¡Jugar!',
    seguir: 'Seguir (día {dia})',
    nuevo: 'Empezar de nuevo',
    seguro: '¿Seguro? Se borra todo',
    abrir: '¡Abrir la peluquería!',
    tienda: 'Ir a la tienda',
    seguirJugando: 'Seguir jugando',
    comprar: 'Comprar {precio}',
    vender: 'Vender ({precio})',
    sinLugar: 'Sin lugar',
    contratar: 'Contratar',
    despedir: 'Despedir',
    sinSillas: 'No hay sillas libres',
    bloqueado: 'Se desbloquea en {lugar}',
    mudarse: 'Mudarse {precio}',
    necesitas: 'Necesitás {estrellas} estrellas',
    estasAca: 'Estás acá',
    yaPasaste: 'Ya pasaste por acá',
    primero: 'Primero: {lugar}',
  },

  // ------------------------------------------------------------ estilos
  estilos: {
    clasico: 'Clásico',
    rapado: 'Rapado',
    fiesta: 'Fiesta',
    glam: 'Glam',
    futurista: 'Futurista',
  },

  // El nombre del local depende del estilo con más puntos.
  nombresLocal: {
    clasico: 'Barbería del Abuelo',
    rapado: 'La Pelada Brillante',
    fiesta: 'Peluquería Carnaval',
    glam: 'Salón Glamour',
    futurista: 'Peluquería Galáctica',
    mix: 'Peluquería Un Poco de Todo',   // cuando hay empate
    nada: 'Peluquería Común y Corriente', // cuando no compraste nada
  },

  // Cuando un corte sale mal, el cliente queda con...
  fracasos: {
    brocoli: 'un brócoli',
    anana: 'un ananá',
    taza: 'una taza',
  },

  // ------------------------------------------------------------ cosas de la tienda
  cosas: {
    mate:        { nombre: 'Mate gigante',             texto: 'Mide un metro. Con él, los clientes esperan más tranquilos.' },
    poster:      { nombre: 'Póster del Maracanazo',    texto: 'Inspira a todos. Desde 1950.' },
    pecera:      { nombre: 'Pecera con Washington',    texto: 'Washington es un pez. Te mira fijo. Los clientes esperan más.' },
    radio:       { nombre: 'Radio con el partido',     texto: 'Siempre pasan un clásico. Siempre va 0 a 0.' },
    vaca:        { nombre: 'Vaca de plástico',         texto: 'En Uruguay hay 3 vacas por persona. Esta es la tuya.' },
    lustra:      { nombre: 'Lustradora de pelados',    texto: 'Deja las cabezas brillando como bola de billar.' },
    maquina:     { nombre: 'Máquina de rapar gigante', texto: 'Es del tamaño de una cortadora de pasto. Hace BRRRRR.' },
    tambor:      { nombre: 'Tambor de candombe',       texto: 'Suena solo los domingos. Y a veces los lunes.' },
    flamenco:    { nombre: 'Flamenco de plástico',     texto: 'Elegante. Rosado. Un poco inútil.' },
    bola:        { nombre: 'Bola de espejos',          texto: 'Los clientes bailan mientras esperan (y esperan más).' },
    parrilla:    { nombre: 'Parrillita',               texto: 'Olor a asado. Los clientes felices dejan más propina.' },
    espejo:      { nombre: 'Espejo con lamparitas',    texto: 'Como en los camarines de la tele.' },
    brillantina: { nombre: 'Cañón de brillantina',     texto: 'Hay brillantina en todos lados. Para siempre.' },
    laser:       { nombre: 'Tijeras láser',            texto: 'Hacen piu piu. No mirar directo.' },
    secador:     { nombre: 'Secador a reacción',       texto: 'Los peluqueros cortan más rápido. A veces despega.' },
    antena:      { nombre: 'Antena parabólica',        texto: 'Capta peinados de otros planetas.' },
    escoba:      { nombre: 'Escoba robot',             texto: 'Barre sola los pelos del piso. Se llama Coco.' },
  },

  // ------------------------------------------------------------ lugares (en orden)
  lugares: [
    { nombre: 'Feria de Tristán Narvaja',            corto: 'la Feria',       texto: 'Un puestito entre las frutas y los libros viejos. Los domingos hay mucha gente.' },
    { nombre: 'Local en La Teja',                    corto: 'La Teja',        texto: 'Un local de barrio con vista al Cerro. Más sillas y más clientes.' },
    { nombre: 'Salón en la Rambla de Pocitos',       corto: 'Pocitos',        texto: 'Frente a la rambla. Los clientes pagan más (y llegan con viento).' },
    { nombre: 'Punta del Este, al lado de Los Dedos', corto: 'Punta del Este', texto: 'Al lado de la playa Brava. Acá se cortan los famosos.' },
  ],

  // ------------------------------------------------------------ peluqueros
  // corto: el nombre que aparece arriba del espejo.
  peluqueros: {
    brian: {
      nombre: 'Tu primo Brian', corto: 'Brian',
      texto: 'Sale barato. Nadie sabe si sabe cortar. A veces se va a comprar bizcochos.',
      frases: ['¿Y si le hago un rayito?', 'Tranqui, yo sé lo que hago', 'Creo...', 'Vi un tutorial de esto'],
    },
    tijerita: {
      nombre: 'Doña Tijerita', corto: 'Tijerita',
      texto: 'Rapidísima. Habla sin parar de la novela.',
      frases: ['¿Viste lo que pasó en la novela?', 'Mi nieto es ingeniero', '¡Qué frío en la rambla!', 'Antes todo esto era campo'],
    },
    ramirez: {
      nombre: 'Don Ramírez, esquilador', corto: 'Ramírez',
      texto: 'Esquiló 10.000 ovejas. Trata a los clientes igual. Rapa el doble de rápido.',
      frases: ['¡Quieta, oveja!', 'Esto es como esquilar', 'Diez mil y uno...', 'Bien cortito, como en el campo'],
    },
    pulpo: {
      nombre: 'Pulpo Ramón', corto: 'Ramón',
      texto: 'Ocho brazos, ocho tijeras. Rapidísimo.',
      frases: ['¡Glu glu!', 'Ocho tijeras, cero problemas', '¿Alguien vio mi otro brazo?', '¡Chiki chiki chik!'],
    },
    robo: {
      nombre: 'Robo-Peine 3000', corto: 'Robo',
      texto: 'Nunca se cansa. A veces corta de más (¡ups, rapado!).',
      frases: ['BIP. CORTE EN PROCESO.', 'CALCULANDO FLEQUILLO...', 'BIP BOP. QUÉ LINDO DÍA.', 'ERROR: DEMASIADO PELO'],
    },
    rulo: {
      nombre: 'El Gran Rulo', corto: 'Rulo',
      texto: 'Lento, pero cada peinado es una obra de arte. Le pagan 30% más.',
      frases: ['Esto... es... ARTE.', 'No me apuren. El arte lleva tiempo.', 'Magnífico. Magnífico.', 'Soy un genio incomprendido'],
    },
  },
  tuSilla: 'TU SILLA',
  sillaLibre: 'LIBRE',
  bizcochosIda: 'Voy a comprar bizcochos',
  bizcochosVuelta: '¡Traje bizcochos!',
  roboUps: '¡UPS! Corté de más',

  // ------------------------------------------------------------ clientes
  // frases: lo que dicen cuando entran.
  clientes: {
    abuela:   { nombre: 'Abuela con mate',    frases: ['¿Me lo dejás como en el 62?', 'Traje bizcochos, m\'hijo', 'Que no se me enfríe el mate'] },
    manya:    { nombre: 'Hincha de Peñarol',  frases: ['¡Pintámelo amarillo y negro!', 'Hoy hay clásico, bo', '¡Vamo arriba Peñarol!'] },
    bolso:    { nombre: 'Hincha de Nacional', frases: ['¡Tricolor o nada!', 'Hoy hay clásico, bo', '¡Dale Bolso!'] },
    progreso: { nombre: 'Hincha de Progreso', frases: ['¡Vamo arriba Progreso!', 'Somos de La Teja, bo', '¡Rojo y amarillo, por favor!'] },
    murga:    { nombre: 'Murguista',          frases: ['¡Es para las Llamadas!', 'Llegó la murga, bo', 'Tengo ensayo a las diez'] },
    gaucho:   { nombre: 'Gaucho',             frases: ['¿Puedo atar el caballo afuera?', 'Buenas tardes, mi amigo', 'Vengo desde Tacuarembó'] },
    turista:  { nombre: 'Turista argentino',  frases: ['Che, ¿me hacés algo canchero?', '¿Aceptás pesos argentinos?', '¡Qué lindo es Uruguay, che!'] },
    botija:   { nombre: 'Botija',             frases: ['Mi vieja dijo que me corte', '¿Me hacés un rayito?', '¡Mañana tengo escuela!'] },
    alien:    { nombre: 'Extraterrestre',     frases: ['Bip bop. Corte, por favor.', 'Vengo de Marte. Pasé por el Chuy.', 'Llévenme con su peluquero'] },
    pelado:   { nombre: 'Señor pelado',       frases: ['Solo un retoque', '¿Me emparejás atrás?', 'Lo de siempre, maestro'] },
    perro:    { nombre: 'Perro de la rambla', frases: ['¡Guau!', '¡Guau guau! (quiere flequillo)', '(trae monedas de la playa)'] },
    hornero:  { nombre: 'Señora con nido',    frases: ['El pajarito se queda, ¿eh?', 'Es un hornero. Se llama Raúl.'] },
    gato:     { nombre: 'Gato del barrio',    frases: ['Miau.', '(se lame la pata y espera)', 'Miau miau (quiere algo lindo)'] },
    mulita:   { nombre: 'Tatú mulita',        frases: ['Salí de la cueva para esto', 'Soy mulita, no bolita, ¿eh?', 'Vengo de Rocha, campeón'] },
    famoso:   { nombre: 'El Tano Goleador',   frases: ['¿Me hacen algo para el Mundial?', '¡Hola, hola! Sí, soy yo.'] },
    rada:     { nombre: 'El Negro Rada',      frases: ['¡Buenas, buenas! ¿Hay lugar?', '¡Qué ritmo tiene este local!', 'Dejame lindo, que hoy toco'] },
    oreiro:   { nombre: 'Natalia Oreiro',     frases: ['¡Hola! ¿Me dejan divina?', 'Tengo que filmar a las ocho', '¡Me encanta este lugar!'] },
    cuqui:    { nombre: 'Cuqui Lacalle',      frases: ['Vengo de surfear, bo', '¿Me arreglás para la foto?', 'La tabla no la suelto, eh'] },
    mujica:   { nombre: 'El Pepe Mujica',     frases: ['Lo de siempre, nomás', 'Vine en el fusca', 'No me cobres de más, eh'] },
  },

  // Lo que dicen al terminar el corte. {fracaso} = 'un brócoli', etc.
  resultados: {
    mal: ['Bo... ¿qué me hiciste?', '¡Parezco {fracaso}!', 'Ta... original, digamos', 'Mi abuela no me va a reconocer'],
    bien: ['Ta, quedó bien', 'Gracias, bo', 'Está bárbaro', 'Zafa, zafa'],
    tremendo: ['¡Bo, quedó TREMENDO!', '¡Qué divino!', '¡Estoy precioso!', '¡De más! ¡Vuelvo mañana!'],
  },
  enojados: ['¡Esperé más que el ómnibus!', '¡Me voy a la de enfrente!', '¡Qué lentitud, bo!', '¡Ta, me voy!'],
  mugre: ['¡Qué mugre, bo!', 'Hay pelos por todos lados', '¿Esto es una peluquería o un ovejero?'],
  seVanAlCerrar: 'Ta, vuelvo mañana',

  // ------------------------------------------------------------ desgracias
  chorro: {
    entra: '¡Quieto todo el mundo!',
    sale: '¡Chau, gil!',
    nada: '¿Ni un peso? ¡Qué miseria!',
  },
  dgi: {
    entra: 'Buenas. DGI. ¿Los papeles al día?',
    cobra: 'Son {plata}. Que tenga buen día.',
    nada: '¿Ni un peso? Vuelvo el mes que viene.',
  },
  pedo: {
    culpable: ['Perdón... el chivito', 'Fue el perro', 'Yo no fui, eh'],
    quejas: ['¡Qué baranda!', '¡Abran la ventana!', '¡Me muero, bo!', '¡Se me rizó el pelo!'],
    peluquero: ['¡Uf!', '¡Qué olor!', 'Abrí la puerta, bo'],
  },

  // ------------------------------------------------------------ carteles durante el día
  carteles: {
    abierto: 'ABIERTO',
    primerDia: '¡Abrió tu peluquería en la Feria!',
    dia: 'Día {dia}: ¡a cortar!',
    cerramos: '¡Cerramos! Hasta mañana.',
    famoso: '¡Llega El Tano Goleador! ¡Atendelo bien!',
    luz: '¡Se cortó la luz! Típico...',
    // {plata} = la propina que deja si le cortás bien
    rada: '¡Entró el Negro Rada! Si le cortás bien, deja {plata}',
    oreiro: '¡Llegó Natalia Oreiro! Si la dejás divina, deja {plata}',
    cuqui: '¡Llegó Cuqui Lacalle con la tabla! Propina: {plata}',
    mujica: '¡Llegó el Pepe Mujica en el fusca! Propina: {plata}',
    dgi: '¡Llegó la DGI! Hoy pagás {plata} de impuestos',
    chorro: '¡Entró un chorro! ¡Cobrá la plata del piso, rápido!',
    chorroSeFue: 'El chorro se llevó {plata}',
    chorroNada: 'El chorro no encontró nada y se fue',
    pedo: '¡Un cliente se tiró un pedo! Se van todos...',
    volvioLuz: '¡Volvió la luz!',
    murga: '¡Llegó la murga!',
    hamster: '¡Se escapó un hámster del secador! ¡Tocalo!',
    viento: '¡Viento en la rambla! Llegan despeinados y pagan más',
    ocupada: '¡Ocupada!',
    sinPeluquero: '¡Falta peluquero!',
    hamsterAtrapado: '¡Lo agarraste! +{plata}',
    dia_hud: 'Día {dia}',
  },
  tutorial: {
    arrastrar: '¡Arrastrá un cliente hasta acá!',
    cobrar: '¡Tocá la plata para cobrar!',
    barrer: '¡Tocá los pelos para barrer!',
  },

  // ------------------------------------------------------------ minijuego (cortás vos)
  minijuego: {
    pide: 'Pide: {estilo}',
    instruccion: '¡Tocá cuando la tijera esté en lo verde!',
    acierto: ['¡Chik!', '¡Zas!', '¡Tris!'],
    error: '¡Uy!',
    resultado: ['¡UY, NO!', '¡Bien ahí!', '¡TREMENDO!'], // mal, bien, tremendo
    quedo: '¡Le quedó {fracaso}!',
  },

  // ------------------------------------------------------------ tienda
  tienda: {
    cosas: 'Cosas',
    peluqueros: 'Peluqueros',
    mudarse: 'Mudarse',
    sinEstilo: 'Todavía no tenés estilo. ¡Comprá algo!',
    lugar: 'Lugar: {usado}/{total}',
    ayuda: 'El estilo con más puntos le da nombre y look al local, y atrae a sus clientes. Para cortar bien un estilo, necesitás algo de ese estilo.',
    util: 'Útil',
    deTodo: 'De todo, más o menos',
    sueldo: 'Sueldo: {precio} por día',
    sillasLibres: 'Cada peluquero necesita una silla. Sillas libres: {n}. El sueldo se paga al final de cada día.',
    sueldosHoy: 'Sueldos de hoy: {precio}',
    soloVos: 'Hoy cortás solo vos.',
    datosLugar: '{sillas} sillas · {banco} en el banco · {cosas} cosas · precios x{mult}',
    dia: 'Día {dia}',
  },

  // ------------------------------------------------------------ resumen del día
  resumen: {
    titulo: 'Fin del día {dia}',
    diario: 'DIARIO EL PEINE',
    fecha: 'Montevideo · Edición de la noche · Día {dia}',
    atendidos: 'Clientes atendidos',
    tremendos: 'Quedaron tremendos',
    enojados: 'Se fueron enojados',
    ganaste: 'Ganaste',
    robaron: 'Te robó el chorro',
    sueldos: 'Sueldos',
    impuestos: 'Impuestos (DGI)',
    tenes: 'Tenés',
  },
  // ------------------------------------------------------------ objetivo
  // {meta} = plata a juntar, {plata} = lo que tenés, {lugar} = Punta del Este, {n} = días logrados, {dias} = días pedidos
  objetivo: {
    corto: 'Meta: {plata} de {meta} · o 5 estrellas en {lugar}: {n}/{dias} días',
    largo: '<b>Para ganar:</b> juntá {meta} (tenés {plata}), o quedate con 5 estrellas en {lugar} {dias} días seguidos ({n}/{dias}).',
  },
  consejos: {
    sueldos: 'No te alcanzó para todos los sueldos. Tus peluqueros dijeron: "Ta, la próxima".',
    estiloFalta: '{n} clientes pidieron {estilo} y no tenés nada {estilo}. ¡Comprá algo en la tienda!',
    contratar: 'Se fue gente enojada. ¡Contratá un peluquero para atender más rápido!',
    mudarse: '¡Ya te podés mudar a {lugar}!',
    chorro: 'Cobrá rápido: la plata que queda en el piso se la puede llevar un chorro.',
    brian: 'En la tienda podés contratar a tu primo Brian. Es barato. Nadie sabe si sabe cortar.',
  },
  // Titulares del diario. {local} = nombre de tu peluquería.
  titulares: {
    famosoBien: 'El Tano Goleador se cortó en {local}: "¡Ahora corro más rápido!"',
    famosoMal: 'El Tano Goleador sale con {fracaso} en la cabeza. Igual hizo un gol.',
    famosoSeFue: 'El Tano Goleador se fue sin cortarse. "Esperé más que en el VAR."',
    hamsterAtrapado: 'Peluquero atrapa a hámster prófugo. El hámster no quiso hablar.',
    hamsterSuelto: 'Hámster prófugo sigue suelto. Lo vieron tomando mate en la plaza.',
    luz: 'Se cortó la luz en el barrio. Los secadores, indignados.',
    chorro: 'Asaltan {local}: el chorro se llevó {plata} y un peine.',
    chorroNada: 'Chorro entra a {local}, no encuentra plata y se va ofendido.',
    pedo: 'Escándalo en {local}: un cliente se tiró un pedo y vació el local.',
    radaBien: 'El Negro Rada salió de {local} cantando y dejó $U 1000 de propina.',
    radaMal: 'El Negro Rada sale con {fracaso} en la cabeza. "Lo uso en el próximo show", dijo.',
    radaSeFue: 'El Negro Rada se cansó de esperar en {local} y se fue a tocar.',
    // {propina} = la propina que dejó
    oreiroBien: 'Natalia Oreiro salió de {local} divina y dejó {propina} de propina.',
    oreiroMal: 'Natalia Oreiro sale con {fracaso} en la cabeza. "Es para una novela", explicó.',
    oreiroSeFue: 'Natalia Oreiro se cansó de esperar en {local}. Tenía grabación.',
    cuquiBien: 'Cuqui Lacalle salió de {local} listo para surfear y dejó {propina}.',
    cuquiMal: 'Cuqui Lacalle sale con {fracaso} en la cabeza. "La ola me lo arregla", dijo.',
    cuquiSeFue: 'Cuqui Lacalle se fue de {local} sin cortarse: "Había olas en La Paloma".',
    mujicaBien: 'El Pepe Mujica se cortó en {local}, dejó {propina} y se fue en el fusca.',
    mujicaMal: 'El Pepe Mujica sale con {fracaso} en la cabeza: "Lo importante es ser feliz".',
    mujicaSeFue: 'El Pepe Mujica se cansó de esperar en {local} y volvió a la chacra.',
    // {impuesto} = lo que cobró la DGI
    dgi: 'La DGI pasó por {local} y se llevó {impuesto}. Nadie aplaudió.',
    dgiNada: 'Inspector de la DGI visita {local} y no encuentra un peso. Volverá.',
    murga: 'La murga cantó una canción sobre {local}. Rima con "peine".',
    viento: 'Viento en la rambla: un señor voló dos cuadras con su peluca.',
    fracaso: 'Cliente sale con {fracaso} en la cabeza. "Me queda bien", declaró.',
    enojados: 'Clientes se quejan: "Esperamos más que el ómnibus en hora pico."',
    tremendos: 'Fila de tres cuadras para entrar a {local}.',
    nadie: 'Día tranquilo. Un perro entró, miró y se fue.',
    normal: 'Día tranquilo en {local}. Un perro se cortó el flequillo.',
  },

  // ------------------------------------------------------------ final
  ganaste: {
    titulo: '¡Ganaste!',
    porPlata: '¡Juntaste {meta}!',
    porEstrellas: '¡{dias} días seguidos con 5 estrellas en {lugar}!',
    texto1: '{local} es la peluquería más famosa del Uruguay.',
    texto2: 'Y probablemente del universo. Los extraterrestres ya piden turno.',
    texto3: 'Podés seguir jugando todo lo que quieras.',
  },
};
