/* ===================================================================
   CATÁLOGO TÉCNICO DIGITAL — EQUIPOS Y DISPOSITIVOS DE REDES
   Base de datos local (sin servidor ni base de datos externa)
   40 elementos organizados en 5 categorías
   =================================================================== */

const CATEGORIAS = {
  A: {
    id: 'A',
    nombre: 'Dispositivos de red',
    desc: 'Equipos activos que generan, dirigen, filtran y administran el tráfico de datos dentro de una red.',
    color: '#22d3ee',
    rgb: '34, 211, 238',
    icono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 17.5h.01M10 17.5h.01"/><path d="M12 14V9"/><circle cx="12" cy="6" r="3"/><path d="M5 14v-2a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v2"/></svg>'
  },
  B: {
    id: 'B',
    nombre: 'Medios de transmisión',
    desc: 'Canales guiados y no guiados por los que viaja la información de un punto a otro de la red.',
    color: '#34d399',
    rgb: '52, 211, 153',
    icono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12c3-5 6 5 9 0s6 5 9 0"/><path d="M3 18c3-5 6 5 9 0s6 5 9 0"/><path d="M3 6c3-5 6 5 9 0s6 5 9 0"/></svg>'
  },
  C: {
    id: 'C',
    nombre: 'Conectores y cableado',
    desc: 'Elementos pasivos que terminan, distribuyen, organizan y protegen el cableado estructurado.',
    color: '#fbbf24',
    rgb: '251, 191, 36',
    icono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M8 3v5M12 3v5M16 3v5"/><rect x="5" y="8" width="14" height="7" rx="1.5"/><path d="M12 15v6"/></svg>'
  },
  D: {
    id: 'D',
    nombre: 'Herramientas',
    desc: 'Instrumentos manuales y de diagnóstico utilizados en la instalación, certificación y mantenimiento.',
    color: '#fb7185',
    rgb: '251, 113, 133',
    icono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0 5 5L21 21H3l7.7-7.7a4 4 0 0 0-5-5L9 3h6l-1.3 3.3z"/></svg>'
  },
  E: {
    id: 'E',
    nombre: 'Equipos complementarios',
    desc: 'Accesorios de alimentación, adaptación y administración que dan soporte al funcionamiento de la red.',
    color: '#a78bfa',
    rgb: '167, 139, 250',
    icono: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2 4.5 13H11l-1 9 8.5-11H12l1-9z"/></svg>'
  }
};

const PRODUCTOS = [
  /* ============ A. DISPOSITIVOS DE RED ============ */
  {
    id: 1, cat: 'A', nombre: 'Router', img: 'img/router.png',
    resumen: 'Encamina los paquetes entre redes distintas y da salida a Internet.',
    definicion: 'Es un dispositivo de red que trabaja en la capa 3 (capa de red) del modelo OSI. Interconecta dos o más redes diferentes y decide, mediante una tabla de enrutamiento, cuál es el mejor camino que debe seguir cada paquete de datos hasta llegar a su destino.',
    funcion: 'Encaminar o enrutar los paquetes entre redes distintas, asignar direcciones IP de forma automática mediante DHCP, traducir las direcciones privadas a públicas con NAT y proporcionar la salida a Internet a todos los equipos de la red local.',
    caracteristicas: [
      'Puertos WAN y LAN Ethernet con conector RJ45',
      'Wi-Fi de doble o triple banda (2.4 GHz / 5 GHz / 6 GHz)',
      'Procesador, memoria RAM y memoria Flash propios',
      'Protocolos de enrutamiento estático y dinámico (RIP, OSPF, BGP)',
      'Servicios integrados de NAT, DHCP, DNS, QoS, VPN y firewall',
      'Velocidades de 10/100/1000 Mbps o superiores',
      'Administración por interfaz web, aplicación móvil o consola CLI'
    ],
    clasificacion: 'Dispositivo activo de capa 3 (red). Tipos: doméstico (SOHO), empresarial, de núcleo, inalámbrico y virtual.',
    dato: 'Es el único equipo de la red que "conoce el mundo exterior": sin un router, una red local quedaría totalmente aislada de Internet.',
    tags: ['enrutador', 'nat', 'dhcp', 'ip', 'capa 3', 'internet', 'wifi', 'gateway']
  },
  {
    id: 2, cat: 'A', nombre: 'Switch', img: 'img/switch.webp',
    resumen: 'Conecta equipos de una misma red y envía los datos solo al destinatario.',
    definicion: 'Dispositivo de interconexión que trabaja en la capa 2 (enlace de datos) del modelo OSI. Conecta varios equipos dentro de una misma red local y reenvía las tramas únicamente hacia el puerto donde se encuentra el equipo destinatario.',
    funcion: 'Segmentar la red y transmitir los datos de forma directa entre emisor y receptor utilizando la tabla de direcciones MAC, evitando colisiones y aprovechando al máximo el ancho de banda disponible.',
    caracteristicas: [
      'Modelos de 5, 8, 16, 24 o 48 puertos RJ45',
      'Velocidades de 10/100/1000 Mbps y hasta 10 Gbps',
      'Tabla de direcciones MAC (memoria CAM) que aprende automáticamente',
      'Métodos de conmutación store-and-forward y cut-through',
      'Comunicación full-dúplex sin dominios de colisión compartidos',
      'Soporte de VLAN, STP, agregación de enlaces y PoE en modelos gestionables',
      'Formato de escritorio o montaje en rack de 19 pulgadas'
    ],
    clasificacion: 'Dispositivo activo de capa 2, y de capa 3 en los modelos multicapa. Tipos: no gestionable, gestionable, semi-gestionable, PoE y apilable.',
    dato: 'Un switch aprende solo: al recibir la primera trama de un equipo guarda su dirección MAC y ya no vuelve a inundar la red buscándolo.',
    tags: ['conmutador', 'mac', 'vlan', 'capa 2', 'lan', 'poe', 'puertos']
  },
  {
    id: 3, cat: 'A', nombre: 'Hub', img: 'img/hub.webp',
    resumen: 'Concentrador que repite la señal recibida hacia todos sus puertos.',
    definicion: 'Concentrador de red que trabaja en la capa 1 (capa física) del modelo OSI. Une varios equipos repitiendo la señal eléctrica que recibe por un puerto hacia todos los demás puertos, sin analizar su contenido ni su destino.',
    funcion: 'Concentrar y regenerar la señal para compartir la conexión entre varios equipos de una red pequeña. Actualmente se encuentra prácticamente sustituido por el switch debido a su bajo rendimiento.',
    caracteristicas: [
      'De 4 a 24 puertos RJ45',
      'Velocidades de 10/100 Mbps',
      'No posee memoria ni tabla de direcciones',
      'Funciona en modo half-dúplex (no envía y recibe a la vez)',
      'Todos los puertos comparten un mismo dominio de colisión',
      'LED indicadores de enlace y actividad por puerto',
      'Bajo costo y configuración nula (plug and play)'
    ],
    clasificacion: 'Dispositivo activo de capa 1 (física). Tipos: pasivo, activo (regenera la señal) e inteligente.',
    dato: 'Como repite todo hacia todos los puertos, cualquier equipo conectado podría "escuchar" el tráfico ajeno: por eso se considera inseguro.',
    tags: ['concentrador', 'capa 1', 'colisiones', 'half duplex', 'repetir']
  },
  {
    id: 4, cat: 'A', nombre: 'Access Point', img: 'img/access-point.png',
    resumen: 'Crea la red Wi-Fi y conecta los equipos inalámbricos a la red cableada.',
    definicion: 'Punto de acceso inalámbrico. Dispositivo que crea una red Wi-Fi y permite que los equipos inalámbricos (computadores, celulares, tabletas) se conecten a una red cableada ya existente.',
    funcion: 'Dar cobertura inalámbrica convirtiendo la señal cableada de Ethernet en señal de radio, gestionando la asociación, la autenticación y el roaming de los clientes conectados.',
    caracteristicas: [
      'Estándares IEEE 802.11 a/b/g/n/ac/ax (Wi-Fi 4, 5, 6 y 6E)',
      'Trabaja en las bandas de 2.4 GHz, 5 GHz y 6 GHz',
      'Antenas internas o externas con tecnología MIMO y MU-MIMO',
      'Alimentación mediante PoE 802.3af/at por el mismo cable de red',
      'Cifrado de seguridad WPA2 y WPA3, con portal cautivo opcional',
      'Múltiples SSID asociados a distintas VLAN',
      'Administración centralizada por controladora en entornos empresariales'
    ],
    clasificacion: 'Dispositivo activo inalámbrico de capa 2. Tipos: autónomo, gestionado por controlador, de interior, de exterior y en malla (mesh).',
    dato: 'A diferencia del router, un access point no reparte Internet por sí solo: extiende una red que ya existe.',
    tags: ['ap', 'punto de acceso', 'wifi', 'inalambrico', 'ssid', 'wpa3', 'mesh']
  },
  {
    id: 5, cat: 'A', nombre: 'Módem', img: 'img/modem.webp',
    resumen: 'Traduce la señal digital del equipo a la señal de la línea del proveedor.',
    definicion: 'Su nombre proviene de MOdulador-DEModulador. Es el equipo que convierte la señal digital del computador en una señal apta para viajar por la línea del proveedor de Internet, y realiza el proceso inverso con la señal que llega.',
    funcion: 'Permitir la conexión a Internet enlazando la red del usuario con la infraestructura del proveedor de servicios (ISP), ya sea por línea telefónica, cable coaxial, fibra óptica o red móvil.',
    caracteristicas: [
      'Puerto WAN hacia el proveedor y puerto LAN RJ45 hacia la red',
      'Tecnologías ADSL/VDSL, DOCSIS 3.0 y 3.1, GPON o LTE/5G',
      'Tasa de modulación expresada en Mbps de bajada y de subida',
      'LED de estado: Power, DSL/LOS, Internet y LAN',
      'Muchos modelos actuales son equipos combinados módem-router',
      'Dirección MAC registrada ante el proveedor para la autenticación',
      'Configuración por interfaz web con credenciales del ISP'
    ],
    clasificacion: 'Dispositivo activo de capa 1 y 2. Tipos: ADSL/VDSL, de cable, de fibra (ONT), satelital y móvil 3G/4G/5G.',
    dato: 'La palabra módem es una de las pocas que nace de unir dos procesos opuestos: modular al enviar y demodular al recibir.',
    tags: ['modulador', 'isp', 'adsl', 'fibra', 'ont', 'docsis', 'internet']
  },
  {
    id: 6, cat: 'A', nombre: 'Repetidor', img: 'img/repetidor.webp',
    resumen: 'Regenera la señal debilitada para ampliar el alcance de la red.',
    definicion: 'Dispositivo que recibe una señal débil o degradada por la distancia, la regenera devolviéndole su potencia y forma original, y la retransmite para ampliar el alcance de la red.',
    funcion: 'Extender la distancia de cobertura de una red cableada o inalámbrica, evitando la pérdida de calidad de la señal producida por la atenuación.',
    caracteristicas: [
      'Trabaja en la capa 1 (física) del modelo OSI',
      'Existen versiones cableadas y versiones Wi-Fi (extensores)',
      'En Wi-Fi puede repetir el mismo SSID o crear uno nuevo',
      'Compatible con bandas de 2.4 GHz y 5 GHz',
      'Suele reducir aproximadamente a la mitad el ancho de banda real',
      'Instalación sencilla mediante botón WPS o panel web',
      'Indicadores LED de calidad de la señal recibida'
    ],
    clasificacion: 'Dispositivo activo de capa 1. Tipos: repetidor cableado, extensor Wi-Fi, repetidor de fibra óptica y nodos de sistemas mesh.',
    dato: 'Colocarlo demasiado lejos del router es el error más común: si recibe mal la señal, también la repetirá mal.',
    tags: ['extensor', 'amplificador', 'senal', 'wifi', 'cobertura', 'atenuacion']
  },
  {
    id: 7, cat: 'A', nombre: 'Bridge (Puente de red)', img: 'img/bridge.webp',
    resumen: 'Une dos segmentos de red y filtra el tráfico según la dirección MAC.',
    definicion: 'Puente de red. Dispositivo de capa 2 que conecta dos segmentos de una misma red y decide, según la dirección MAC de destino, si una trama debe pasar de un segmento al otro o quedarse donde está.',
    funcion: 'Unir dos redes o segmentos separando sus dominios de colisión y filtrando el tráfico innecesario, lo que reduce la congestión y mejora el rendimiento general.',
    caracteristicas: [
      'Aprende y almacena las direcciones MAC de ambos segmentos',
      'Filtra, reenvía o descarta las tramas según su destino',
      'Puede unir medios de transmisión distintos (cable e inalámbrico)',
      'Soporta el protocolo Spanning Tree (STP) para evitar bucles',
      'Versiones inalámbricas (WDS) para enlazar edificios separados',
      'Normalmente cuenta con dos puertos o interfaces',
      'Es el antecesor directo del switch, que es un puente multipuerto'
    ],
    clasificacion: 'Dispositivo activo de capa 2 (enlace de datos). Tipos: local, remoto, transparente e inalámbrico.',
    dato: 'Un switch es, técnicamente, un bridge con muchos puertos: comparten el mismo principio de funcionamiento.',
    tags: ['puente', 'segmento', 'mac', 'capa 2', 'wds', 'stp']
  },
  {
    id: 8, cat: 'A', nombre: 'Firewall', img: 'img/firewall.png',
    resumen: 'Filtra el tráfico de entrada y salida aplicando reglas de seguridad.',
    definicion: 'Cortafuegos. Sistema de hardware o software que controla todo el tráfico que entra y sale de una red, aplicando un conjunto de reglas de seguridad previamente definidas por el administrador.',
    funcion: 'Proteger la red frente a accesos no autorizados, ataques y tráfico malicioso, permitiendo o bloqueando las conexiones según el puerto, la dirección IP, el protocolo o la aplicación utilizada.',
    caracteristicas: [
      'Filtrado de paquetes e inspección de estado de la conexión (SPI)',
      'Reglas y listas de control de acceso (ACL) configurables',
      'Traducción de direcciones NAT y PAT',
      'Redes privadas virtuales VPN IPSec y SSL',
      'Inspección profunda de paquetes (DPI) y sistemas IDS/IPS',
      'Filtrado de contenido web y control de aplicaciones',
      'Registro de eventos (logs), alertas y alta disponibilidad',
      'Rendimiento (throughput) medido en Mbps o Gbps'
    ],
    clasificacion: 'Dispositivo de seguridad de red que actúa entre las capas 3 y 7. Tipos: por hardware (appliance), por software, UTM y de nueva generación (NGFW).',
    dato: 'Su nombre viene de los muros cortafuegos de los edificios: igual que ellos, su misión es impedir que el problema se propague.',
    tags: ['cortafuegos', 'seguridad', 'acl', 'vpn', 'ips', 'utm', 'ngfw']
  },
  {
    id: 9, cat: 'A', nombre: 'Tarjeta de red (NIC)', img: 'img/tarjeta-red.png',
    resumen: 'Da al equipo la interfaz física y lógica para conectarse a la red.',
    definicion: 'Network Interface Card o tarjeta de interfaz de red. Componente que se instala en un equipo y le proporciona la interfaz física y lógica necesaria para poder conectarse y comunicarse dentro de una red.',
    funcion: 'Convertir los datos del computador en señales transmisibles por el medio de red, y gestionar el envío y la recepción de las tramas identificadas mediante su dirección MAC.',
    caracteristicas: [
      'Dirección MAC única de 48 bits grabada de fábrica',
      'Interfaces de instalación PCI Express, USB o M.2',
      'Puerto RJ45, ranura SFP o antena inalámbrica según el modelo',
      'Velocidades de 10/100/1000 Mbps, 2.5 Gbps y 10 Gbps',
      'LED de enlace (link) y de actividad',
      'Requiere controladores (drivers) del sistema operativo',
      'Funciones avanzadas como Wake-on-LAN, VLAN tagging y teaming'
    ],
    clasificacion: 'Dispositivo activo de capa 1 y 2, interno o externo. Tipos: Ethernet, inalámbrica, de fibra óptica e integrada en la placa base.',
    dato: 'Los primeros 6 dígitos de la dirección MAC identifican al fabricante: por ellos se puede saber quién construyó la tarjeta.',
    tags: ['nic', 'mac', 'pci', 'adaptador', 'ethernet', 'interfaz']
  },
  {
    id: 10, cat: 'A', nombre: 'Servidor de red', img: 'img/servidor-red.png',
    resumen: 'Centraliza y entrega servicios y recursos a todos los clientes de la red.',
    definicion: 'Computador de altas prestaciones diseñado para funcionar de manera continua, que ofrece recursos, datos y servicios a los demás equipos (clientes) conectados a la red.',
    funcion: 'Centralizar y administrar servicios como almacenamiento de archivos, correo electrónico, páginas web, bases de datos, impresión, DHCP, DNS, directorio activo y copias de seguridad.',
    caracteristicas: [
      'Procesadores de gama servidor (Intel Xeon o AMD EPYC) multinúcleo',
      'Memoria RAM ECC con corrección de errores',
      'Discos SAS, SATA o NVMe configurados en arreglos RAID',
      'Fuentes de poder y ventiladores redundantes intercambiables en caliente',
      'Varias tarjetas de red para balanceo y tolerancia a fallos',
      'Formatos torre, rack (1U a 4U) o blade',
      'Sistemas operativos Windows Server o distribuciones Linux',
      'Gestión remota por iLO, iDRAC o IPMI y funcionamiento 24/7'
    ],
    clasificacion: 'Equipo activo de red que opera a nivel de aplicación. Tipos: de archivos, web, de correo, de base de datos, DNS/DHCP, de impresión y virtualizado.',
    dato: 'Un servidor casi nunca se apaga: su disponibilidad se mide en "nueves", y un 99.999 % permite solo 5 minutos de caída al año.',
    tags: ['server', 'raid', 'xeon', 'datos', 'servicios', 'rack', 'virtual']
  },

  /* ============ B. MEDIOS DE TRANSMISIÓN ============ */
  {
    id: 11, cat: 'B', nombre: 'Cable UTP', img: 'img/cable-utp.png',
    resumen: 'Par trenzado sin blindaje, el cable más usado en redes LAN.',
    definicion: 'Unshielded Twisted Pair o par trenzado sin blindaje. Cable formado por cuatro pares de hilos de cobre trenzados entre sí y protegidos únicamente por una funda plástica exterior.',
    funcion: 'Transportar las señales eléctricas de datos entre los equipos de la red. Es el medio de transmisión más utilizado en el cableado estructurado de redes LAN por su bajo costo y facilidad de instalación.',
    caracteristicas: [
      '8 hilos de cobre agrupados en 4 pares trenzados',
      'Categorías 5e (1 Gbps), 6 (hasta 10 Gbps en 55 m), 6A y 7',
      'Impedancia característica de 100 ohmios',
      'Distancia máxima de 100 metros por segmento',
      'Se termina con conector RJ45',
      'Normas de ponchado T568A y T568B',
      'El trenzado de los pares reduce la diafonía (crosstalk)'
    ],
    clasificacion: 'Medio de transmisión guiado, de cobre, sin blindaje.',
    dato: 'Cada par tiene un número de vueltas distinto por metro: esa diferencia es la que cancela las interferencias entre pares.',
    tags: ['par trenzado', 'cat6', 'cat5e', 'cobre', 'lan', 'rj45', '100 metros']
  },
  {
    id: 12, cat: 'B', nombre: 'Cable STP', img: 'img/cable-stp.png',
    resumen: 'Par trenzado blindado para ambientes con alta interferencia.',
    definicion: 'Shielded Twisted Pair o par trenzado blindado. Cable de par trenzado que incorpora una malla o lámina metálica que envuelve los pares para protegerlos de las interferencias electromagnéticas externas.',
    funcion: 'Transmitir datos en ambientes con alta interferencia electromagnética, como plantas industriales, salas de máquinas o zonas con motores y equipos de alta potencia, conservando la calidad de la señal.',
    caracteristicas: [
      'Blindaje por lámina (FTP), por malla (STP) o individual por par (S/FTP)',
      'Requiere obligatoriamente conexión a tierra para ser efectivo',
      'Se termina con conectores RJ45 apantallados metálicos',
      'Disponible en categorías 5e, 6, 6A, 7 y 7A',
      'Menor flexibilidad, mayor peso y mayor costo que el UTP',
      'Distancia máxima de 100 metros por segmento',
      'Reduce también la emisión de radiación del propio cable'
    ],
    clasificacion: 'Medio de transmisión guiado, de cobre, blindado.',
    dato: 'Un cable STP mal aterrizado funciona peor que un UTP: el blindaje sin tierra se convierte en una antena que capta ruido.',
    tags: ['blindado', 'ftp', 'sftp', 'interferencia', 'apantallado', 'industrial']
  },
  {
    id: 13, cat: 'B', nombre: 'Cable coaxial', img: 'img/cable-coaxial.webp',
    resumen: 'Conductor central y malla en el mismo eje, ideal para largas distancias.',
    definicion: 'Cable formado por un conductor central de cobre, una capa de material aislante, una malla conductora que actúa como blindaje y una cubierta exterior protectora, todos dispuestos sobre un mismo eje.',
    funcion: 'Transmitir señales de datos, televisión e Internet por cable a distancias mayores que el par trenzado, con baja pérdida de señal y buena inmunidad frente a las interferencias.',
    caracteristicas: [
      'Tipos comerciales RG-58, RG-59, RG-6 y RG-11',
      'Impedancia de 50 ohmios (datos) o 75 ohmios (video y CATV)',
      'Conectores BNC, tipo F o tipo N',
      'Amplio ancho de banda y alta resistencia mecánica',
      'Permite tendidos más largos que el cable UTP',
      'Usado en redes 10Base2 y 10Base5, televisión por cable, CCTV y redes HFC',
      'Estructura de cuatro capas concéntricas sobre un mismo eje'
    ],
    clasificacion: 'Medio de transmisión guiado, de cobre, apantallado.',
    dato: 'Las primeras redes Ethernet usaban coaxial: si alguien desconectaba un tramo, toda la red se caía por completo.',
    tags: ['coaxial', 'rg6', 'bnc', 'catv', 'cctv', 'malla', 'television']
  },
  {
    id: 14, cat: 'B', nombre: 'Fibra óptica', img: 'img/fibra-optica.webp',
    resumen: 'Transmite datos como pulsos de luz a gran velocidad y distancia.',
    definicion: 'Medio de transmisión formado por finísimos hilos de vidrio o de plástico por los que la información viaja en forma de pulsos de luz, aprovechando el principio de la reflexión interna total.',
    funcion: 'Transportar grandes volúmenes de datos a muy alta velocidad y a largas distancias sin sufrir interferencias electromagnéticas, siendo la base de las redes troncales y del Internet moderno.',
    caracteristicas: [
      'Compuesta por núcleo, revestimiento (cladding) y cubierta protectora',
      'Monomodo: núcleo de 9/125 µm, alcance de decenas de kilómetros',
      'Multimodo: núcleo de 50 o 62.5/125 µm, alcance de cientos de metros',
      'Velocidades desde 1 Gbps hasta 400 Gbps y más',
      'Conectores SC, LC, ST y FC',
      'Atenuación muy baja, medida en dB por kilómetro',
      'Requiere fusionadora, transceptores ópticos y limpieza estricta',
      'Inmune a la interferencia electromagnética y no conduce electricidad'
    ],
    clasificacion: 'Medio de transmisión guiado, de tipo óptico. Tipos: monomodo (OS1, OS2) y multimodo (OM1 a OM5).',
    dato: 'Un solo hilo de fibra puede ser más delgado que un cabello humano y aun así transportar miles de llamadas simultáneas.',
    tags: ['optica', 'luz', 'monomodo', 'multimodo', 'laser', 'sc', 'lc', 'velocidad']
  },
  {
    id: 15, cat: 'B', nombre: 'Ondas de radio / Conexión inalámbrica', img: 'img/ondas-radio.webp',
    resumen: 'Medio no guiado que transmite información por el aire.',
    definicion: 'Medio de transmisión no guiado que emplea ondas electromagnéticas propagadas por el aire para transportar la información, sin necesidad de ningún soporte físico entre emisor y receptor.',
    funcion: 'Comunicar dispositivos de forma inalámbrica dentro de una red, permitiendo la movilidad del usuario. Es la base del Wi-Fi, el Bluetooth, las redes móviles y los enlaces punto a punto.',
    caracteristicas: [
      'Bandas de frecuencia de 2.4 GHz, 5 GHz y 6 GHz',
      'Estándares IEEE 802.11 (Wi-Fi 4, 5, 6, 6E y 7)',
      'Técnicas de modulación OFDM y OFDMA',
      'El alcance depende de la potencia, la antena y los obstáculos',
      'Seguridad mediante cifrado WPA2 y WPA3',
      'Los canales pueden solaparse y generar interferencia entre redes',
      'La calidad de la señal se mide en dBm (RSSI)'
    ],
    clasificacion: 'Medio de transmisión no guiado (inalámbrico).',
    dato: 'La banda de 2.4 GHz la comparten el Wi-Fi, el Bluetooth y hasta los hornos microondas: por eso a veces la señal se degrada en la cocina.',
    tags: ['wifi', 'inalambrico', 'radio', 'ghz', 'espectro', 'no guiado', 'ondas']
  },
  {
    id: 16, cat: 'B', nombre: 'Cable de red de par trenzado', img: 'img/par-trenzado.png',
    resumen: 'Base del cableado estructurado: pares de cobre trenzados entre sí.',
    definicion: 'Denominación general del cable formado por pares de hilos de cobre trenzados entre sí. Constituye la base del cableado estructurado moderno y agrupa a las variantes UTP, FTP, STP y S/FTP.',
    funcion: 'Servir de soporte físico para la transmisión de datos, voz y video entre los equipos activos y los elementos pasivos de la red, tanto en el cableado horizontal como en el vertical.',
    caracteristicas: [
      '4 pares con código de colores normalizado: naranja, verde, azul y café',
      'Cada par lleva un paso de trenzado distinto para cancelar interferencias',
      'Conductor sólido para tendidos fijos y multifilar para latiguillos',
      'Calibres típicos AWG 23 y AWG 24',
      'Cubiertas CM, CMR (riser) y CMP (plenum) según su resistencia al fuego',
      'Debe respetar el radio de curvatura y la tensión máxima de halado',
      'Se certifica con equipos de medición según la norma ANSI/TIA-568'
    ],
    clasificacion: 'Medio de transmisión guiado, de cobre. Tipos: UTP, FTP, STP y S/FTP.',
    dato: 'Destrenzar más de 13 mm los pares al ponchar puede hacer que un cable Categoría 6 falle la certificación.',
    tags: ['par trenzado', 'cableado estructurado', 'colores', 't568', 'awg', 'cobre']
  },

  /* ============ C. CONECTORES Y ELEMENTOS DE CABLEADO ============ */
  {
    id: 17, cat: 'C', nombre: 'Conector RJ45', img: 'img/conector-rj45.png',
    resumen: 'Conector modular de 8 contactos que termina el cable de red.',
    definicion: 'Registered Jack 45. Conector modular de 8 posiciones y 8 contactos (8P8C) que se instala en el extremo del cable de par trenzado para terminarlo.',
    funcion: 'Unir mecánica y eléctricamente el cable de red con los puertos de switches, routers, tarjetas de red y tomas de pared, garantizando el contacto de los ocho hilos.',
    caracteristicas: [
      '8 contactos metálicos chapados en oro (típicamente 50 micropulgadas)',
      'Cuerpo de policarbonato transparente que permite verificar el orden',
      'Versiones específicas para cable sólido o para cable multifilar',
      'Disponible en categorías 5e, 6 y 6A',
      'Variantes sin blindar (UTP) y blindadas metálicas (STP)',
      'Pestaña de retención que fija el conector al puerto',
      'Se instala con ponchadora siguiendo la norma T568A o T568B',
      'Admite botas protectoras antienganche de colores'
    ],
    clasificacion: 'Elemento pasivo de conexión (conector macho modular).',
    dato: 'El nombre correcto según la norma es 8P8C: "RJ45" es en realidad una denominación telefónica que se popularizó por costumbre.',
    tags: ['rj45', '8p8c', 'conector', 'ponchar', 't568a', 't568b', 'macho']
  },
  {
    id: 18, cat: 'C', nombre: 'Patch Cord', img: 'img/patch-cord.webp',
    resumen: 'Latiguillo corto ya ponchado y probado en ambos extremos.',
    definicion: 'Cable de conexión o latiguillo de corta longitud que viene de fábrica con conectores RJ45 ya instalados y probados en ambos extremos.',
    funcion: 'Conectar los equipos finales a las tomas de red del puesto de trabajo, y unir los puertos del patch panel con los del switch dentro del rack.',
    caracteristicas: [
      'Conductor multifilar (trenzado) que le da gran flexibilidad',
      'Longitudes comerciales de 0.5, 1, 2, 3, 5 y 10 metros',
      'Categorías 5e, 6, 6A y 7',
      'Cableado directo (straight-through) o cruzado (crossover)',
      'Botas antienganche que protegen la pestaña del conector',
      'Disponible en varios colores para identificar servicios o VLAN',
      'Probado y certificado de fábrica antes de su venta'
    ],
    clasificacion: 'Elemento pasivo de cableado (cable de interconexión).',
    dato: 'Hoy casi no se usan cables cruzados: la función Auto-MDIX de los equipos modernos detecta y corrige el orden automáticamente.',
    tags: ['latiguillo', 'patch', 'cable', 'rj45', 'flexible', 'crossover', 'colores']
  },
  {
    id: 19, cat: 'C', nombre: 'Patch Panel', img: 'img/patch-panel.png',
    resumen: 'Panel de rack que centraliza y organiza todas las tomas de red.',
    definicion: 'Panel de conexiones montado en el rack que agrupa y organiza en un solo punto todas las tomas del cableado horizontal que llegan desde los puestos de trabajo.',
    funcion: 'Centralizar, identificar y administrar las conexiones de la red, permitiendo reconfigurar o reasignar servicios con solo mover un patch cord, sin tocar el cableado fijo.',
    caracteristicas: [
      'Modelos de 12, 24 o 48 puertos RJ45',
      'Formato de 19 pulgadas con altura de 1U o 2U',
      'Versiones cargadas de fábrica o modulares para módulos keystone',
      'Ponchado trasero por desplazamiento de aislante tipo 110 o Krone',
      'Disponible en categorías 5e, 6 y 6A, blindado o sin blindar',
      'Espacio frontal reservado para el etiquetado de cada puerto',
      'Algunos incluyen barra trasera de gestión de cables y puesta a tierra'
    ],
    clasificacion: 'Elemento pasivo del cableado estructurado.',
    dato: 'Es el corazón administrativo del rack: un patch panel bien etiquetado puede ahorrar horas de búsqueda ante una falla.',
    tags: ['panel', 'rack', 'puertos', '19 pulgadas', 'keystone', 'krone', '110']
  },
  {
    id: 20, cat: 'C', nombre: 'Keystone Jack', img: 'img/keystone-jack.webp',
    resumen: 'Módulo hembra RJ45 que se inserta a presión en rosetas y paneles.',
    definicion: 'Módulo hembra RJ45 de formato estandarizado que se inserta a presión en rosetas, placas de pared, patch panels modulares y cajas de superficie.',
    funcion: 'Terminar el cable de red en el punto del usuario o en el rack, ofreciendo una toma hembra donde se conecta finalmente el patch cord.',
    caracteristicas: [
      'Formato universal keystone con clip de fijación a presión',
      'Conexión trasera por desplazamiento de aislante IDC (110 o Krone)',
      'Categorías 5e, 6 y 6A',
      'Versiones sin blindar (UTP) y blindadas (STP) con drenaje a tierra',
      'Instalación con herramienta de impacto o mediante sistema toolless',
      'Código de colores T568A y T568B impreso en el propio cuerpo',
      'Admite tapa antipolvo e íconos de identificación de servicio'
    ],
    clasificacion: 'Elemento pasivo de conexión (conector hembra modular).',
    dato: 'Su nombre viene de la "piedra clave" de los arcos: es la pieza central que encaja y sostiene todo el sistema modular.',
    tags: ['jack', 'hembra', 'modulo', 'roseta', 'idc', 'impacto', 'keystone']
  },
  {
    id: 21, cat: 'C', nombre: 'Roseta de red', img: 'img/roseta-red.png',
    resumen: 'Placa de pared con tomas RJ45 para el punto final del usuario.',
    definicion: 'Caja o placa que se instala en la pared o el mobiliario y aloja uno o varios conectores hembra RJ45, constituyendo el punto final de la red en el puesto de trabajo.',
    funcion: 'Ofrecer al usuario un punto de conexión fijo, seguro y estético donde conectar su equipo mediante un patch cord, protegiendo la terminación del cable.',
    caracteristicas: [
      'Disponible de 1, 2 o 4 puertos',
      'Montaje superficial (sobrepuesta) o empotrado en caja',
      'Compatible con módulos keystone intercambiables',
      'Incluye tapa, marco y espacio para etiqueta de identificación',
      'Fabricada en plástico ABS ignífugo',
      'Ponchado interno de tipo IDC con guías de color',
      'Cumple con las normas ANSI/TIA-568 de cableado estructurado'
    ],
    clasificacion: 'Elemento pasivo de cableado (punto de acceso del usuario).',
    dato: 'La norma recomienda instalar al menos dos tomas por puesto de trabajo, pensando en el crecimiento futuro de la red.',
    tags: ['roseta', 'toma', 'pared', 'placa', 'faceplate', 'puesto de trabajo']
  },
  {
    id: 22, cat: 'C', nombre: 'Rack de comunicaciones', img: 'img/rack.png',
    resumen: 'Gabinete normalizado que aloja y protege los equipos de red.',
    definicion: 'Bastidor o gabinete metálico de medidas normalizadas donde se instalan, ordenan y protegen los equipos activos y pasivos que componen la red.',
    funcion: 'Alojar de forma segura switches, patch panels, servidores, UPS y organizadores, facilitando la ventilación, el orden del cableado y las labores de mantenimiento.',
    caracteristicas: [
      'Ancho estándar de 19 pulgadas para el montaje de equipos',
      'Altura medida en unidades de rack: 1U equivale a 4.45 cm',
      'Tamaños comunes desde 6U (de pared) hasta 47U (de piso)',
      'Tipos de pared, de piso y abierto tipo torre',
      'Puertas de vidrio templado o malla con cerradura de seguridad',
      'Accesorios: ventiladores, multitomas, bandejas y pasacables',
      'Guías laterales ajustables en profundidad y puesta a tierra',
      'Capacidad de carga expresada en kilogramos'
    ],
    clasificacion: 'Elemento pasivo de infraestructura.',
    dato: 'La medida de 19 pulgadas se heredó de los bastidores telefónicos de principios del siglo XX y sigue vigente en todo el mundo.',
    tags: ['gabinete', 'bastidor', '19', 'unidades', 'u', 'mueble', 'datacenter']
  },
  {
    id: 23, cat: 'C', nombre: 'Canaleta para cableado', img: 'img/canaleta.webp',
    resumen: 'Ducto plástico que conduce, protege y oculta los cables.',
    definicion: 'Ducto plástico con tapa desmontable que se adosa a paredes, techos o pisos para conducir y proteger los cables de red y eléctricos a lo largo de su recorrido.',
    funcion: 'Guiar, proteger y ocultar el cableado, evitando daños mecánicos, cortes accidentales y tropiezos, y manteniendo una instalación ordenada y estéticamente presentable.',
    caracteristicas: [
      'Fabricada en PVC rígido autoextinguible',
      'Medidas típicas de 20x12, 40x25, 60x40 y 100x45 mm',
      'Fijación mediante cinta adhesiva o tornillos y chazos',
      'Accesorios: ángulos internos y externos, T, uniones y tapas finales',
      'Versiones de piso, decorativas y con divisiones internas',
      'Permite separar el cableado de datos del cableado eléctrico',
      'No debe superar el 40 % de ocupación para permitir futuras ampliaciones'
    ],
    clasificacion: 'Elemento pasivo de canalización y protección.',
    dato: 'Llenar una canaleta al máximo es un error clásico: además de impedir ampliaciones, la presión puede deformar los pares del cable.',
    tags: ['canaleta', 'ducto', 'pvc', 'proteccion', 'orden', 'instalacion']
  },
  {
    id: 24, cat: 'C', nombre: 'Organizador de cables', img: 'img/organizador-cables.png',
    resumen: 'Accesorio de rack que agrupa y direcciona los patch cords.',
    definicion: 'Accesorio de rack, horizontal o vertical, provisto de anillos, peines o dedos plásticos que agrupan y direccionan los patch cords dentro del gabinete.',
    funcion: 'Distribuir y sujetar los cables entre los patch panels y los switches, evitando enredos, tensiones excesivas y radios de curvatura que dañen los conductores.',
    caracteristicas: [
      'Formato de 19 pulgadas con altura de 1U o 2U',
      'Con anillos, peines o dedos y tapa frontal desmontable',
      'Construcción metálica o en plástico ABS',
      'Versiones verticales para el lateral del rack',
      'Se complementa con velcros, abrazaderas y bridas',
      'Facilita el mantenimiento y la trazabilidad de cada conexión',
      'Mejora el flujo de aire y por tanto la refrigeración de los equipos'
    ],
    clasificacion: 'Elemento pasivo de gestión y administración de cableado.',
    dato: 'Se recomienda el velcro en lugar de las bridas plásticas: apretar de más una brida puede alterar la geometría del par trenzado.',
    tags: ['organizador', 'peine', 'anillos', 'rack', 'velcro', 'gestion', 'orden']
  },

  /* ============ D. HERRAMIENTAS ============ */
  {
    id: 25, cat: 'D', nombre: 'Ponchadora / Crimpadora RJ45', img: 'img/crimpadora.png',
    resumen: 'Presiona los contactos del RJ45 sobre los hilos del cable.',
    definicion: 'Herramienta manual que ejerce presión sobre los contactos metálicos del conector RJ45 para que perforen el aislante de los hilos y queden fijados eléctrica y mecánicamente al cable.',
    funcion: 'Ponchar o crimpar conectores RJ45 y RJ11 en los extremos del cable de red y, en la mayoría de modelos, cortar el cable a medida y pelar su cubierta exterior.',
    caracteristicas: [
      'Cuerpo metálico con mangos ergonómicos y resorte de retorno',
      'Alvéolos para conectores 8P8C (RJ45), 6P6C y 4P4C (RJ11/RJ12)',
      'Cuchillas integradas para corte y pelado del cable',
      'Versiones con trinquete que garantizan una presión uniforme y completa',
      'Modelos pass-through para conectores de paso',
      'Acero de alta dureza con recubrimiento anticorrosivo',
      'Herramienta imprescindible en todo maletín de redes'
    ],
    clasificacion: 'Herramienta manual de instalación (acción mecánica).',
    dato: 'El trinquete no deja abrir la herramienta hasta completar el ponchado: así se evitan conectores mal presionados que fallan después.',
    tags: ['ponchadora', 'crimpadora', 'crimp', 'rj45', 'trinquete', 'herramienta']
  },
  {
    id: 26, cat: 'D', nombre: 'Pelacables', img: 'img/pelacables.webp',
    resumen: 'Retira la cubierta del cable sin dañar los conductores internos.',
    definicion: 'Herramienta diseñada para retirar la cubierta aislante externa del cable mediante una cuchilla de profundidad regulable, sin llegar a dañar los conductores que están en su interior.',
    funcion: 'Pelar la chaqueta del cable UTP, STP o coaxial dejando los pares expuestos, ordenados y listos para ser insertados en el conector.',
    caracteristicas: [
      'Cuchilla con regulación de profundidad de corte',
      'Cuerpo circular giratorio o en formato de alicate',
      'Compatible con cables de 3.2 a 9 mm de diámetro',
      'Algunos modelos pelan también cable coaxial y fibra',
      'Mango antideslizante y diseño compacto de bolsillo',
      'Hoja de acero endurecido reemplazable',
      'Evita las muescas que provocan fallos intermitentes'
    ],
    clasificacion: 'Herramienta manual de preparación de cable.',
    dato: 'Si la cuchilla se gradúa muy profunda puede marcar el cobre: el cable seguirá funcionando, pero fallará al certificarlo.',
    tags: ['pelar', 'stripper', 'cuchilla', 'cubierta', 'chaqueta', 'herramienta']
  },
  {
    id: 27, cat: 'D', nombre: 'Cortadora de cable', img: 'img/cortadora-cable.png',
    resumen: 'Alicate de corte que secciona el cable de forma limpia y pareja.',
    definicion: 'Alicate o tijera de corte fabricada específicamente para seccionar cables de cobre de distintos calibres, dejando un corte limpio y perpendicular.',
    funcion: 'Cortar el cable a la medida necesaria dejando todos los hilos parejos, condición indispensable para que el ponchado del conector RJ45 quede correcto.',
    caracteristicas: [
      'Hojas de acero al cromo-vanadio de alta dureza',
      'Corte tipo cizalla o de media luna que no aplasta el conductor',
      'Capacidad de corte expresada en AWG o mm²',
      'Mangos aislados, algunos certificados hasta 1000 V',
      'Resorte de apertura automática y traba de seguridad',
      'Versiones para cobre, aluminio, coaxial y fibra óptica',
      'Diseño ergonómico que reduce el esfuerzo de la mano'
    ],
    clasificacion: 'Herramienta manual de corte.',
    dato: 'Un corte torcido obliga a repetir todo el ponchado: por eso los técnicos cortan siempre en un solo movimiento firme.',
    tags: ['cortar', 'alicate', 'tijera', 'cizalla', 'corte', 'herramienta']
  },
  {
    id: 28, cat: 'D', nombre: 'Probador de cables de red', img: 'img/probador-cables.png',
    resumen: 'Verifica la continuidad y el orden correcto de los ocho hilos.',
    definicion: 'Tester de red compuesto por una unidad principal y una unidad remota que, al conectarse a los extremos del cable, verifican la continuidad eléctrica y el orden de cada uno de los hilos.',
    funcion: 'Comprobar si un cable quedó bien ponchado, detectando hilos abiertos, cruzados, invertidos, en cortocircuito o pares divididos antes de dar por terminada la instalación.',
    caracteristicas: [
      'Verificación pin a pin del 1 al 8 más la pantalla del cable',
      'Indicación por LED secuenciales o pantalla LCD',
      'Puertos para RJ45 y RJ11',
      'Unidad remota separable para probar cables ya tendidos',
      'Modelos avanzados miden longitud por TDR, PoE y velocidad de enlace',
      'Alimentación con batería de 9 voltios',
      'Algunos integran función de generador de tonos para rastreo'
    ],
    clasificacion: 'Herramienta de diagnóstico electrónica.',
    dato: 'El fallo más frecuente que revela es el "par dividido": la continuidad es correcta pero el cable falla a alta velocidad.',
    tags: ['tester', 'probador', 'continuidad', 'diagnostico', 'led', 'remota']
  },
  {
    id: 29, cat: 'D', nombre: 'Generador y detector de tonos', img: 'img/generador-tonos.png',
    resumen: 'Identifica un cable concreto entre muchos mediante una señal audible.',
    definicion: 'Conjunto de dos equipos: un generador que inyecta una señal audible en el cable y una sonda inductiva que la detecta y la reproduce por su altavoz para identificar ese cable.',
    funcion: 'Rastrear e identificar un cable determinado entre decenas de cables sin etiquetar, sin necesidad de desconectarlos ni de tener ambos extremos a la vista.',
    caracteristicas: [
      'Generador con conector RJ11/RJ45 y pinzas tipo caimán',
      'Varios tonos seleccionables para diferenciar circuitos',
      'Sonda inductiva con punta sensible, altavoz y control de volumen',
      'Detección sin necesidad de contacto eléctrico directo',
      'Algunos modelos incluyen linterna LED y prueba de continuidad',
      'Alimentación con batería de 9 voltios en cada unidad',
      'Funciona también sobre cable telefónico y de audio'
    ],
    clasificacion: 'Herramienta de diagnóstico e identificación.',
    dato: 'La sonda puede detectar el tono incluso a través de la pared o del techo, porque capta el campo inducido y no la señal directa.',
    tags: ['tonos', 'sonda', 'rastreo', 'identificar', 'generador', 'inductiva']
  },
  {
    id: 30, cat: 'D', nombre: 'Destornilladores', img: 'img/destornilladores.png',
    resumen: 'Herramientas de montaje para tornillería de equipos e infraestructura.',
    definicion: 'Herramientas manuales formadas por un mango y un eje con punta de distinta forma, que permiten apretar y aflojar tornillos de todo tipo.',
    funcion: 'Montar y desmontar equipos, racks, rosetas, canaletas, tapas de gabinetes y los componentes internos de los dispositivos durante la instalación y el mantenimiento.',
    caracteristicas: [
      'Puntas plana, Phillips, Torx, Pozidriv y hexagonal',
      'Ejes de acero S2 o cromo-vanadio, frecuentemente magnetizados',
      'Mangos ergonómicos antideslizantes de doble material',
      'Versiones aisladas VDE certificadas hasta 1000 V',
      'Juegos con puntas intercambiables y mecanismo de trinquete',
      'Modelos de precisión para tornillería electrónica pequeña',
      'Identificación de medida grabada en el mango o el eje'
    ],
    clasificacion: 'Herramienta manual de montaje.',
    dato: 'Usar una punta de medida incorrecta redondea la cabeza del tornillo: en un rack cargado, ese tornillo puede volverse imposible de sacar.',
    tags: ['destornillador', 'phillips', 'plano', 'torx', 'montaje', 'vde']
  },
  {
    id: 31, cat: 'D', nombre: 'Multímetro', img: 'img/multimetro.png',
    resumen: 'Mide voltaje, corriente, resistencia y continuidad eléctrica.',
    definicion: 'Instrumento de medición electrónica que reúne en un solo equipo las funciones de voltímetro, amperímetro y óhmetro, entre otras.',
    funcion: 'Medir voltaje, corriente, resistencia y continuidad para verificar la alimentación eléctrica de los equipos, el estado de las fuentes de poder, las baterías y los conductores de la instalación.',
    caracteristicas: [
      'Pantalla digital LCD con retroiluminación',
      'Selección de rango manual o automática (autorango)',
      'Mide voltaje DC y AC, corriente en mA y A, y resistencia en ohmios',
      'Prueba de continuidad con zumbador audible y prueba de diodos',
      'Funciones adicionales de capacitancia, frecuencia y temperatura',
      'Puntas de prueba, pinzas caimán y termopar incluidos',
      'Categorías de seguridad CAT II, CAT III y CAT IV',
      'Protección interna por fusible y apagado automático'
    ],
    clasificacion: 'Instrumento de medición electrónica.',
    dato: 'Antes de medir siempre se verifica el multímetro sobre una fuente conocida: un instrumento descalibrado puede dar una falsa sensación de seguridad.',
    tags: ['multimetro', 'tester', 'voltaje', 'corriente', 'resistencia', 'medicion']
  },
  {
    id: 32, cat: 'D', nombre: 'Etiquetadora', img: 'img/etiquetadora.png',
    resumen: 'Imprime etiquetas resistentes para identificar cables y puertos.',
    definicion: 'Equipo portátil que imprime etiquetas adhesivas de material resistente destinadas a identificar cables, puertos, paneles y equipos de la instalación.',
    funcion: 'Rotular de forma clara, duradera y normalizada los extremos del cableado, los puertos del patch panel y los equipos del rack, cumpliendo con la norma de administración ANSI/TIA-606.',
    caracteristicas: [
      'Impresión térmica por transferencia sobre cinta laminada',
      'Anchos de cinta de 6, 9, 12, 18 y 24 mm',
      'Teclado QWERTY y pantalla de previsualización',
      'Plantillas específicas para cable (banderilla y envolvente), panel y rack',
      'Generación de códigos de barras, símbolos y numeración automática',
      'Conexión USB o Bluetooth para imprimir desde PC o celular',
      'Alimentación por baterías o adaptador de corriente',
      'Etiquetas resistentes al agua, al aceite y a la abrasión'
    ],
    clasificacion: 'Equipo de identificación y documentación.',
    dato: 'La norma TIA-606 exige que cada cable tenga un identificador único: sin él, una red grande se vuelve prácticamente imposible de mantener.',
    tags: ['etiqueta', 'rotular', 'identificacion', 'tia-606', 'label', 'documentar']
  },

  /* ============ E. EQUIPOS Y ELEMENTOS COMPLEMENTARIOS ============ */
  {
    id: 33, cat: 'E', nombre: 'UPS / Sistema de alimentación ininterrumpida', img: 'img/ups.png',
    resumen: 'Entrega energía de respaldo cuando falla la red eléctrica.',
    definicion: 'Uninterruptible Power Supply o sistema de alimentación ininterrumpida. Equipo que almacena energía en baterías internas y la entrega automáticamente a los equipos cuando falla el suministro eléctrico.',
    funcion: 'Mantener encendidos los equipos críticos durante un corte de energía, dar tiempo suficiente para un apagado seguro y proteger la instalación contra picos, caídas y ruido eléctrico.',
    caracteristicas: [
      'Potencia expresada en VA y en vatios, desde 500 VA hasta varios kVA',
      'Topologías offline/standby, línea interactiva con AVR y online de doble conversión',
      'Baterías selladas de plomo-ácido (VRLA) o de litio',
      'Autonomía o tiempo de respaldo medido en minutos',
      'Tomas con respaldo de batería y tomas solo con supresión de picos',
      'Puerto USB, RS-232 o tarjeta SNMP para apagado automático',
      'Pantalla LCD informativa y alarma sonora',
      'Formato torre o montaje en rack'
    ],
    clasificacion: 'Equipo complementario de protección y respaldo eléctrico.',
    dato: 'Una UPS no está pensada para trabajar horas: su verdadero valor es dar los minutos necesarios para apagar todo sin perder datos.',
    tags: ['ups', 'bateria', 'respaldo', 'energia', 'avr', 'corte', 'proteccion']
  },
  {
    id: 34, cat: 'E', nombre: 'Cable de consola', img: 'img/cable-consola.png',
    resumen: 'Conecta el PC al puerto consola para administrar por comandos.',
    definicion: 'Cable de administración, tradicionalmente de color celeste, que conecta un computador con el puerto de consola de un equipo de red para su configuración local.',
    funcion: 'Permitir la configuración y administración por línea de comandos (CLI) de switches, routers y firewalls, incluso cuando el equipo es nuevo, no tiene dirección IP o ha perdido la conectividad de red.',
    caracteristicas: [
      'Conector RJ45 hacia el equipo y DB9 serial o USB hacia el computador',
      'Chip conversor USB-serial (FTDI o Prolific) con sus controladores',
      'Parámetros estándar: 9600 baudios, 8 bits de datos, sin paridad',
      'Un bit de parada y sin control de flujo (configuración 9600 8N1)',
      'Longitud típica de 1.8 metros',
      'Se utiliza con programas como PuTTY, Tera Term o SecureCRT',
      'Versiones modernas con conector USB-C y adaptadores Bluetooth'
    ],
    clasificacion: 'Accesorio de administración y configuración.',
    dato: 'Es el "plan B" del administrador: cuando la red falla por completo, la consola sigue siendo la única puerta de entrada al equipo.',
    tags: ['consola', 'cli', 'serial', 'db9', 'putty', 'rollover', 'configurar']
  },
  {
    id: 35, cat: 'E', nombre: 'Cable de alimentación', img: 'img/cable-alimentacion.webp',
    resumen: 'Lleva la energía eléctrica desde la toma hasta el equipo.',
    definicion: 'Cable eléctrico que conduce la energía desde el tomacorriente, la multitoma o la UPS hasta la fuente de poder del equipo, incluyendo el conductor de puesta a tierra.',
    funcion: 'Alimentar eléctricamente switches, routers, servidores, monitores y todos los equipos activos que componen la infraestructura de la red.',
    caracteristicas: [
      'Conector IEC C13/C14 o C19/C20 en el extremo del equipo',
      'Enchufe NEMA 5-15P u otro estándar según el país',
      'Calibres típicos de 18 o 16 AWG',
      'Capacidad de 10 a 15 amperios a 125 o 250 voltios',
      'Incluye conductor de tierra de seguridad',
      'Certificaciones internacionales UL, VDE o CE',
      'Longitudes comerciales de 1 a 3 metros',
      'Versiones con sistema de bloqueo para racks y servidores'
    ],
    clasificacion: 'Accesorio de conexión eléctrica.',
    dato: 'Los cables con traba se usan en centros de datos porque una vibración o un tirón accidental basta para apagar un servidor entero.',
    tags: ['poder', 'energia', 'iec', 'c13', 'nema', 'corriente', 'enchufe']
  },
  {
    id: 36, cat: 'E', nombre: 'Adaptador USB a Ethernet', img: 'img/adaptador-usb-ethernet.png',
    resumen: 'Añade un puerto de red RJ45 a través de un puerto USB.',
    definicion: 'Adaptador que agrega un puerto de red RJ45 a un equipo que no lo posee, utilizando para ello un puerto USB disponible.',
    funcion: 'Dar conexión de red cableada a portátiles ultradelgados, tabletas, minicomputadores o a equipos cuya tarjeta de red integrada se encuentre averiada.',
    caracteristicas: [
      'Interfaz USB 2.0, USB 3.0 o USB-C',
      'Velocidades de 10/100 Mbps o 10/100/1000 Mbps',
      'Chipsets Realtek o ASIX con reconocimiento plug and play',
      'Algunos modelos son hub e integran puertos USB adicionales y HDMI',
      'Compatible con Windows, macOS, Linux, Android y consolas',
      'Carcasa compacta de aluminio o plástico con LED de actividad',
      'No requiere alimentación externa (se alimenta del propio puerto USB)'
    ],
    clasificacion: 'Accesorio de conectividad (interfaz de red externa).',
    dato: 'Un adaptador USB 2.0 nunca alcanzará el gigabit real: el propio bus limita la velocidad a unos 480 Mbps teóricos.',
    tags: ['adaptador', 'usb', 'ethernet', 'rj45', 'dongle', 'portatil']
  },
  {
    id: 37, cat: 'E', nombre: 'Adaptador inalámbrico Wi-Fi', img: 'img/adaptador-wifi.webp',
    resumen: 'Dota a un equipo de la capacidad de conectarse a redes Wi-Fi.',
    definicion: 'Dispositivo externo o interno que proporciona a un computador la capacidad de conectarse a redes inalámbricas, actuando como su tarjeta de red Wi-Fi.',
    funcion: 'Recibir y transmitir la señal de radio para conectar el equipo a la red inalámbrica sin necesidad de cables, o para reemplazar una tarjeta Wi-Fi averiada.',
    caracteristicas: [
      'Formatos USB tipo memoria, USB con antena externa o tarjeta PCIe',
      'Estándares 802.11 n, ac y ax (Wi-Fi 4, 5 y 6)',
      'Banda simple de 2.4 GHz o doble banda de 2.4 y 5 GHz',
      'Velocidades desde 150 Mbps hasta más de 1200 Mbps',
      'Antenas de alta ganancia desmontables en los modelos potentes',
      'Seguridad WPA2 y WPA3 con instalación por controlador o plug and play',
      'Algunos soportan modo monitor y modo punto de acceso (SoftAP)'
    ],
    clasificacion: 'Accesorio de conectividad inalámbrica.',
    dato: 'Un adaptador con antena externa puede duplicar el alcance frente a uno tipo memoria, porque la antena sobresale del cuerpo metálico del equipo.',
    tags: ['wifi', 'usb', 'adaptador', 'inalambrico', 'antena', 'pcie', 'dongle']
  },
  {
    id: 38, cat: 'E', nombre: 'Transceptor SFP', img: 'img/transceptor-sfp.png',
    resumen: 'Módulo intercambiable que adapta el puerto al medio y la distancia.',
    definicion: 'Small Form-factor Pluggable. Módulo transmisor-receptor intercambiable en caliente que se inserta en la ranura SFP de switches, routers y servidores.',
    funcion: 'Convertir las señales eléctricas del equipo en señales ópticas (o eléctricas) para enlazar dispositivos por fibra o por cobre, permitiendo elegir el medio y la distancia sin cambiar el equipo.',
    caracteristicas: [
      'Intercambio en caliente (hot-swap) sin apagar el equipo',
      'Versiones SFP (1 Gbps), SFP+ (10 Gbps), SFP28 (25 Gbps) y QSFP (40/100 Gbps)',
      'Tipos SX multimodo hasta 550 m, LX monomodo hasta 10 km y ZX hasta 80 km',
      'Existen módulos SFP de cobre con puerto RJ45',
      'Conectores ópticos LC dúplex o SC',
      'Variantes BiDi (un solo hilo) y CWDM/DWDM por longitud de onda',
      'Función DDM/DOM para monitorear potencia óptica, corriente y temperatura',
      'Deben ser compatibles con la marca del equipo anfitrión'
    ],
    clasificacion: 'Módulo de interfaz óptica intercambiable.',
    dato: 'Gracias al SFP un mismo puerto puede servir para 100 metros de cobre o para 80 kilómetros de fibra: solo cambia el módulo.',
    tags: ['sfp', 'gbic', 'fibra', 'modulo', 'optico', 'transceiver', 'lc']
  },
  {
    id: 39, cat: 'E', nombre: 'Inyector PoE', img: 'img/inyector-poe.webp',
    resumen: 'Envía energía eléctrica por el mismo cable de red.',
    definicion: 'Power over Ethernet Injector. Dispositivo que introduce energía eléctrica en el cable de red para alimentar equipos remotos a través del mismo cable que transporta los datos.',
    funcion: 'Alimentar cámaras IP, teléfonos IP y access points instalados en lugares donde no existe un tomacorriente cercano, utilizando un único cable UTP para datos y energía.',
    caracteristicas: [
      'Estándares 802.3af (15.4 W), 802.3at o PoE+ (30 W) y 802.3bt o PoE++ (hasta 100 W)',
      'Voltaje de trabajo típico de 48 voltios en corriente continua',
      'Puertos identificados como "Data In" y "PoE Out"',
      'Detección automática del equipo alimentado para no dañar equipos sin PoE',
      'Distancia máxima de 100 metros igual que el cable de datos',
      'Existen versiones pasivas de 12 o 24 V sin negociación',
      'Formatos de un puerto o multipuerto para montaje en rack'
    ],
    clasificacion: 'Equipo complementario de alimentación por red.',
    dato: 'El inyector convierte cualquier switch común en uno con PoE, evitando tener que reemplazar todo el equipo por uno más caro.',
    tags: ['poe', 'inyector', '802.3af', 'alimentacion', 'camara ip', 'energia']
  },
  {
    id: 40, cat: 'E', nombre: 'Antena inalámbrica', img: 'img/antena-inalambrica.webp',
    resumen: 'Irradia y capta las ondas de radio del sistema inalámbrico.',
    definicion: 'Elemento del sistema inalámbrico encargado de irradiar y captar ondas electromagnéticas, transformando la señal eléctrica del equipo en señal de radio y viceversa.',
    funcion: 'Ampliar el alcance, orientar la dirección y mejorar la calidad de la cobertura inalámbrica de routers, access points y enlaces punto a punto entre edificios.',
    caracteristicas: [
      'Ganancia medida en dBi, desde 2 dBi hasta más de 24 dBi',
      'Patrón de radiación omnidireccional, sectorial o direccional',
      'Conectores SMA, RP-SMA o tipo N',
      'Bandas de 2.4 GHz, 5 GHz o duales',
      'Tipos dipolo, panel, yagi, grilla y parabólica',
      'Polarización vertical, horizontal o dual',
      'Versiones de exterior con protección UV y grado IP65',
      'Incluyen kit de montaje a mástil y, en exteriores, protector de descargas'
    ],
    clasificacion: 'Elemento pasivo del sistema inalámbrico (elemento radiante).',
    dato: 'Más ganancia no siempre es mejor: una antena muy direccional concentra la señal en un haz estrecho y deja sin cobertura los lados.',
    tags: ['antena', 'dbi', 'ganancia', 'omnidireccional', 'direccional', 'sma', 'radio']
  }
];

/* Referencias bibliográficas del catálogo */
const BIBLIOGRAFIA = [
  { autor: 'Tanenbaum, A. S. y Wetherall, D. J.', anio: '2021', titulo: 'Redes de computadoras', edicion: '6.ª edición', editorial: 'Pearson Educación' },
  { autor: 'Stallings, W.', anio: '2018', titulo: 'Comunicaciones y redes de computadores', edicion: '10.ª edición', editorial: 'Pearson Educación' },
  { autor: 'Kurose, J. F. y Ross, K. W.', anio: '2020', titulo: 'Redes de computadoras: un enfoque descendente', edicion: '8.ª edición', editorial: 'Pearson Educación' },
  { autor: 'Cisco Systems', anio: '2023', titulo: 'CCNA 200-301: Introducción a redes (Cisco Networking Academy)', edicion: 'Currículo oficial', editorial: 'Cisco Press' },
  { autor: 'ANSI/TIA', anio: '2017', titulo: 'Norma ANSI/TIA-568.0-D: Cableado estructurado de telecomunicaciones para edificios comerciales', edicion: 'Revisión D', editorial: 'Telecommunications Industry Association' },
  { autor: 'ANSI/TIA', anio: '2012', titulo: 'Norma ANSI/TIA-606-B: Administración e identificación de la infraestructura de telecomunicaciones', edicion: 'Revisión B', editorial: 'Telecommunications Industry Association' },
  { autor: 'IEEE', anio: '2022', titulo: 'IEEE 802.3: Estándar para Ethernet e IEEE 802.11 para redes inalámbricas de área local', edicion: 'Edición vigente', editorial: 'Institute of Electrical and Electronics Engineers' },
  { autor: 'Hallberg, B. A.', anio: '2015', titulo: 'Fundamentos de redes', edicion: '5.ª edición', editorial: 'McGraw-Hill Interamericana' },
  { autor: 'Molina Robles, F. J.', anio: '2019', titulo: 'Instalaciones de telecomunicaciones y redes locales', edicion: '1.ª edición', editorial: 'Editorial Ra-Ma' },
  { autor: 'Panduit Corp.', anio: '2022', titulo: 'Guía técnica de soluciones de infraestructura física de red', edicion: 'Documentación técnica', editorial: 'Panduit' }
];
