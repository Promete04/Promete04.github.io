/**
 * Spanish version of data.js. Loaded when the browser's first language is Spanish, or when picked with the language button.
 *
 * Anything missing here is shown in English, so a new project or entry can go in data.js first.
 * - projects: by `code` · posts: by `id` · education: by English `company` · entries: by English `title`
 * - text: short strings (buttons, labels, network map, skills), by their exact English text
 * If you rename an entry in data.js, rename its key here too. Links always use the English title.
 */

const es = {
    profile: {
        title: "Sistemas embebidos y seguridad hardware",
        shortBio: `
            Estudiante de último curso del Grado en Ingeniería Informática en la UAH, trabajo donde el hardware se cruza con la seguridad.
            Ahora mismo estoy acelerando criptografía poscuántica (FrodoKEM) en FPGA para mi Trabajo de Fin de Grado,
            con la vista puesta en el máster en Communications Engineering de la TUM.
        `,
        bio: `
            Soy estudiante de último curso del Grado en Ingeniería Informática en la UAH, y me apasionan los sistemas embebidos y el punto en el que se encuentran hardware y software. Con el tiempo, la curiosidad por trastear con hardware, un debate de Model UN en el que representé a Portugal sobre el derecho a la privacidad, la conciencia cada vez mayor de lo expuestos que están en realidad nuestros sistemas y algún que otro tema en el que me metí hasta el fondo me llevaron a la seguridad hardware y a las arquitecturas que protegen las infraestructuras críticas. Tras un año de Erasmus en la LMU de Múnich, donde cursé asignaturas como Cryptography y Security Bug Bounty, he vuelto a Alcalá para hacer mi Trabajo de Fin de Grado sobre aceleración hardware de criptografía poscuántica (FrodoKEM) en FPGA, con la vista puesta en el máster en Communications Engineering de la TUM y la esperanza de construir algo que merezca la pena a partir de ahí.
        `,
        quote: "Pruébalo todo una vez."
    },

    currentFocus: {
        title: "Aceleración hardware de FrodoKEM en AMD Versal AI Edge",
        description: "Trabajo de Fin de Grado: llevar el cuello de botella de FrodoKEM, un KEM poscuántico conservador basado en retículos, a la lógica FPGA de una Alinx VD100 con HLS, y medir latencia, rendimiento y energía frente a una versión software de referencia.",
        linkText: "Leer el diario de investigación"
    },

    projects: {
        "GR-01": {
            summary: "Un clúster Proxmox de dos nodos y un NAS, con acceso remoto a una FPGA y apagado limpio en los cortes de luz.",
            description: "Montaje y mantenimiento de un HomeLab completo para segmentar redes, desplegar servicios y simular configuraciones de seguridad.",
            specs: {
                Nodos: "2× Proxmox (Optiplex 9020, Asus TUF F15)",
                Datos: "TrueNAS en un HP ProLiant MicroServer, Samba",
                Servicios: "Docker, Node-RED, Jellyfin, Ollama",
                Software: "Python, Bash, NUT, GitHub Actions"
            },
            imageAlt: "La mesa del homelab: el HP MicroServer y el portátil Asus encima del Dell Optiplex, junto a la estantería de electrónica"
        },
        "GR-02": {
            title: "FrodoKEM en Versal AI Edge",
            summary: "Trabajo de Fin de Grado: acelerar un mecanismo poscuántico de encapsulado de claves en la lógica de una FPGA con HLS.",
            description: "Trabajo de Fin de Grado (en curso). Aceleración hardware de FrodoKEM, un mecanismo poscuántico de encapsulado de claves basado en retículos (LWE), en la Alinx VD100 (AMD Versal AI Edge) con HLS.",
            specs: {
                Placa: "Alinx VD100 (AMD Versal AI Edge)",
                Software: "Vivado, Vitis, HLS",
                Algoritmo: "FrodoKEM (LWE)",
                Métricas: "Latencia, rendimiento, energía"
            }
        },
        "GR-03": {
            summary: "Chat de grupo cifrado de extremo a extremo en el que solo un quórum de autoridades de custodia puede recuperar la clave de un grupo denunciado.",
            description: "Mensajería de grupo cifrada de extremo a extremo con custodia de claves por umbral y rendición de cuentas. Los chats son privados por defecto, pero un quórum de t de n autoridades de custodia independientes (nunca el servidor, nunca una sola parte) puede recuperar conjuntamente la clave de un grupo denunciado. Hecho con Itamar Fink como proyecto final de las prácticas de Cryptography en la LMU.",
            specs: {
                Lenguaje: "C++20",
                Cripto: "Crypto++, Shamir / DKG, ElGamal",
                Datos: "SQLite",
                Interfaz: "Cliente de terminal con FTXUI"
            }
        },
        "GR-04": {
            summary: "Detección temprana de incendios forestales: un nodo sensor ESP32 con energía solar y una estación base que detecta el fuego sin Internet.",
            description: "Proyecto de la asignatura Computación Ubicua, hecho por un equipo de cuatro. ForestGuard es un sistema de detección temprana de incendios forestales: un nodo sensor ESP32 con energía solar vigila la sequedad del combustible vegetal y los gases de combustión, y los envía por ESP-NOW Long Range a una estación base, que cruza las lecturas con datos de viento y activa alarmas locales y centrales, sin necesitar Internet para la detección.",
            specs: {
                Nodo: "ESP32, BME680, sonda de humedad del suelo",
                Enlace: "ESP-NOW Long Range",
                Backend: "MQTT, Node-RED, InfluxDB",
                Servidor: "Fedora IoT, Podman Quadlets"
            },
            imageAlt: "El hardware de ForestGuard, lado a lado: el nodo sensor abierto con su ESP32 y su batería, y la estación base con el mini PC, los relés y la fuente de 24 V"
        },
        "GR-05": {
            title: "Extractor de humos de soldadura",
            summary: "Un ventilador controlado por Arduino que se lleva el humo de soldar por conductos.",
            description: "Un sistema de extracción del humo de soldadura controlado por Arduino: un ventilador sin escobillas de 12 V lo aparta del trabajo y se lo lleva por conductos.",
            specs: {
                Control: "Arduino",
                Motor: "Ventilador de 12 V sin escobillas",
                Pantalla: "4 dígitos, velocidad del ventilador en %",
                Aire: "Por conductos"
            },
            imageAlt: "El prototipo del extractor sobre una base de corcho: un ventilador negro en marcha, conectado a un Arduino con una shield cuya pantalla de cuatro dígitos muestra la velocidad del ventilador, 100 %"
        }
    },

    education: {
        "Ludwig Maximilian University of Munich (LMU)": {
            role: "Estudiante Erasmus",
            company: "Ludwig-Maximilians-Universität München (LMU)",
            details: "Un curso académico en el extranjero, centrado en temas avanzados de informática como Cryptography y Security Bug Bounty, y en el intercambio cultural."
        },
        "Universidad de Alcalá (UAH)": {
            role: "Estudiante del Grado en Ingeniería Informática",
            period: "2023 – 2027 (previsto)",
            details: `Último curso del Grado en Ingeniería Informática. Ahora trabajo en mi Trabajo de Fin de Grado sobre aceleración hardware de FrodoKEM, un mecanismo poscuántico de encapsulado de claves, en AMD Versal AI Edge. <a href="https://www.uah.es/es/estudios/estudios-oficiales/grados/Grado-en-Ingenieria-Informatica/" target="_blank" rel="noopener">Detalles del grado</a>.`
        }
    },

    posts: {
        1: {
            excerpt: "Montaje y mantenimiento de un HomeLab completo para segmentar redes, desplegar servicios y simular configuraciones de seguridad.",
            intro: "Montaje y mantenimiento de un HomeLab completo para segmentar redes, desplegar servicios y simular configuraciones de seguridad."
        },
        6: {
            excerpt: "Cómo un chat de grupo cifrado de extremo a extremo puede seguir rindiendo cuentas: custodia de claves por umbral, en quién hay que confiar y para qué, y los límites del prototipo.",
            intro: "Project Accountability es un chat de grupo cifrado de extremo a extremo con custodia de claves por umbral. Lo hice con Itamar Fink como proyecto final de las prácticas de Cryptography en la LMU de Múnich."
        },
        5: {
            title: "Aceleración hardware de FrodoKEM",
            excerpt: "Diario de investigación de mi Trabajo de Fin de Grado: acelerar por hardware el KEM poscuántico FrodoKEM en AMD Versal AI Edge.",
            intro: "Este diario documenta mi Trabajo de Fin de Grado: acelerar por hardware FrodoKEM, un mecanismo poscuántico de encapsulado de claves conservador y basado en retículos (LWE), en AMD Versal AI Edge."
        },
        3: {
            title: "Un año en la LMU de Múnich",
            excerpt: "Mis experiencias y mi recorrido académico durante el año en la Ludwig-Maximilians-Universität de Múnich.",
            intro: "Este diario recoge mis experiencias, retos y aprendizajes durante mi año en la LMU de Múnich."
        },
        4: {
            title: "Computación Ubicua",
            excerpt: "Diario del proyecto de Computación Ubicua: ForestGuard, un sistema de detección temprana de incendios forestales, y el anterior nodo de cómputo portátil.",
            intro: "Este diario sigue mi proyecto de la asignatura Computación Ubicua. El entregable principal es ForestGuard, un sistema de detección temprana de incendios forestales; también conserva las notas anteriores sobre el nodo de cómputo portátil."
        }
    },

    entries: {
        "A Real UPS: NUT Replaces the Ping Script": {
            title: "Un SAI de verdad: NUT sustituye al script de ping",
            body: `
                <p>
                Desde el apagón de abril de 2025, mi «SAI» era en realidad una suposición: un script hacía ping al router, esperaba dos minutos, volvía a hacer ping y, si fallaban los dos, daba por hecho que se había ido la luz y forzaba el apagado con <code>upsmon -c fsd</code>. Funcionaba, pero un reinicio del router era idéntico a un apagón; por eso acabó teniendo un flag <code>[DEBUG_MODE]</code> y por eso mi familia sabía que el router no se toca.
                </p>
                <p>
                He cambiado el SAI por un <strong>Salicru SPS One</strong> de la misma capacidad, que se comunica por USB, así que ahora <strong>NUT</strong> (Network UPS Tools) lee el estado real de la batería:
                </p>
                <ul>
                    <li><strong>Entrypoint</strong> tiene conectado el cable USB del SAI y ejecuta el servidor NUT: el driver <code>usbhid-ups</code>, <code>upsd</code> y <code>upsmon</code> como primario.</li>
                    <li><strong>asus</strong> ejecuta <code>upsmon</code> como secundario, y <strong>TrueNAS</strong> usa su servicio de SAI integrado como otro cliente NUT de Entrypoint.</li>
                    <li>El apagado empieza con la señal de <strong>batería baja</strong> del SAI: primero caen los clientes, después Entrypoint, y la opción AC recovery de la BIOS lo arranca todo cuando vuelve la luz.</li>
                    <li>Solo está en el SAI el switch no gestionable que une el homelab; el router y el otro switch no, así que los nodos siguen hablando entre sí durante un corte.</li>
                </ul>
                <p>
                El script de ping queda jubilado: se acabaron los apagados en falso y el flag de depuración, y reiniciar el router vuelve a ser solo reiniciar el router.
                </p>
            `
        },
        "An FPGA Joins the Lab": {
            title: "Una FPGA se une al laboratorio",
            body: `
                <p>
                La mayor novedad es una placa <strong>ALINX AX7035B</strong> (Artix-7), conectada a Entrypoint para poder aprender VHDL desde cualquier sitio. Un nuevo <strong>LXC de Node-RED</strong> lleva todo el laboratorio de FPGA:
                </p>
                <ul>
                    <li><strong>Alimentación</strong>: el adaptador de 5 V pasa por un relé USB, así que un flujo de Node-RED protegido con token enciende, apaga o reinicia la placa.</li>
                    <li><strong>Serie</strong>: la UART de la placa sale por TCP en crudo, lo que sustituye a mi antiguo script <code>fpga-power</code> y a ser2net.</li>
                    <li><strong>Cámara</strong>: un móvil Android viejo apunta a la placa y transmite por scrcpy, así que veo los LED y el display de 7 segmentos en remoto.</li>
                </ul>
                <img src="assets/images/homelab/fpga-cam.webp" width="1200" height="900" loading="lazy"
                    alt="La placa ALINX Artix-7 vista por la cámara del laboratorio, con un LED verde encendido y el display de 7 segmentos a la vista">
                <p>
                Desde cualquier máquina de la LAN o por Tailscale, todo se reduce a tres comandos: <code>fpga_pwr</code>, <code>fpga_uart</code> y <code>fpga_cam</code>. Una regla de udev da nombres estables a los adaptadores del relé y de la UART para que sobrevivan a reinicios y reconexiones.
                </p>
                <p>
                Otros cambios desde la última entrada:
                </p>
                <ul>
                    <li>La VM de Docker de asus ahora es un LXC de Docker, y Entrypoint también tiene el suyo.</li>
                    <li>Servicios nuevos: <strong>BookOrbit</strong> (sustituye a Booklore) en Entrypoint y <strong>Crafty Controller</strong> en asus. Open WebUI se ha reubicado en Entrypoint, y Home Assistant OS va por la 17.1.</li>
                    <li>El disco muerto por fin ha desaparecido de la documentación, y la errata de cloudflared está corregida.</li>
                </ul>
                <p>
                Ahora un workflow de GitHub Actions exporta automáticamente a SVG el diagrama de draw.io, así que la imagen del README ya no puede quedarse desfasada respecto al archivo original.
                </p>
            `
        },
        "Two Nodes Are Better Than One": {
            title: "Dos nodos mejor que uno",
            body: `
                <p>
                Una actualización bastante grande del laboratorio mientras he estado fuera. Mi portátil gaming, un Asus TUF Dash F15 (i7-12650H, RTX 3060, 16 GB DDR5), ya es un nodo Proxmox completo y forma un clúster de dos nodos con el Dell Optiplex 9020. El Optiplex sigue siendo <strong>Entrypoint</strong> (red, automatización, notas) y el portátil pasa a ser <strong>asus</strong>, el caballo de batalla con GPU.
                </p>
                <p>
                Lo que se ha mudado al nodo asus:
                </p>
                <ul>
                    <li><strong>LXC de Ollama</strong>, con modelos de 7B y 9B parámetros y la RTX 3060 en passthrough.</li>
                    <li><strong>LXC de Jellyfin</strong>, también acelerado por GPU, para que la transcodificación deje de ahogar al Optiplex.</li>
                    <li><strong>LXC del servidor de Minecraft</strong>, que libera recursos en el nodo principal.</li>
                    <li><strong>Un segundo LXC de Tailscale</strong> como respaldo: si el túnel principal se cae mientras estoy fuera, sigo teniendo una forma de entrar.</li>
                </ul>
                <p>
                Algo que no salió bien: intenté rescatar un disco que ya estaba dañado montándolo dentro del Optiplex y leyendo los sectores sanos, pero estaba demasiado mal. Es irrecuperable y ahí se ha quedado, sin hacer nada. Buen recordatorio de que hay que tener copias de seguridad.
                </p>
                <div class="gallery">
                    <img src="assets/images/homelab/asus-node.webp" width="720" height="900" loading="lazy"
                        alt="El portátil Asus TUF de pie sobre el Dell Optiplex, los dos nodos Proxmox">
                    <img src="assets/images/homelab/damaged-drive.webp" width="720" height="900" loading="lazy"
                        alt="Interior del Optiplex: el disco dañado montado entre los cables de alimentación">
                </div>
            `
        },
        "Year Abroad Preparations": {
            title: "Preparativos para el año fuera",
            body: `
                <p>
                Esta es mi primera entrada desde que empecé mi año en Alemania. Para dejar listo el homelab he tomado algunas medidas:
                </p>
                <ul>
                    <li>Limpieza a fondo de los servidores y revisión de todas las conexiones (suelo limpiarlos cada 3 meses, así que es fácil)</li>
                    <li>Instrucciones a mi familia (si reinician el router, saben que mi script a modo de SAI apagará el homelab)</li>
                    <li>Rezar para que no se rompa nada</li>
                </ul>
                <p>
                Con los preparativos hechos, llevo un par de semanas migrando de Tailscale a un montaje con Wireguard + piHole||Adguard. Todavía no lo he terminado, pero al cambiar la configuración del router me encontré con algunos problemas. Algunos de esos cambios lo reiniciaron y, con mala suerte en el momento, el homelab se apagó. Para solucionarlo he añadido un flag [DEBUG_MODE] a mi script de SAI, que se salta el apagado.
                </p>
            `
        },
        "Backlog Updates": {
            title: "Tareas pendientes al día",
            body: `
                <p>
                Hoy he hecho algunos cambios que tenía pendientes.
                </p>
                <ul>
                    <li>He actualizado el diagrama de draw.io con los cambios de la última entrada y con el nuevo servicio, booklore.</li>
                    <li>Aunque quizá sea obvio, no había montado mi recurso compartido de Samba en el servidor principal, así que usar Jellyfin era un engorro porque tenía que duplicar los datos. Ahora puedo guardarlos en el NAS y usarlos sin más.</li>
                </ul>
            `
        },
        "Power Shortage & Migration": {
            title: "Apagón y migración",
            body: `
                <p>
                A partir de hoy, 31/05/2025, documentaré aquí los cambios más pequeños que no modifiquen el archivo readme.
                </p>
                <p>
                Ha habido cambios importantes. Por el apagón del 28/04/2025 en España, y como no estaba del todo preparado, mi equipo sufrió daños y perdí un disco (sin pérdida de datos). Aquello me hizo replantearme cómo llevo el homelab, y he hecho varios cambios:
                </p>
                <ul>
                    <li>He cambiado el sistema operativo del servidor principal de Ubuntu a Proxmox, con mucha más capacidad para contenedores y máquinas virtuales.</li>
                    <li>He hecho un script que simula un SAI, con el que puedo apagarlo todo de forma automática y segura. Está aquí: docs/Scripts/UPS</li>
                    <li>He activado AC recovery en la BIOS de los dos servidores, para que no haga falta intervenir a mano.</li>
                </ul>
            `
        },
        "How It Works, and Where It Falls Short": {
            title: "Cómo funciona y dónde se queda corto",
            body: `
                <p>
                El cifrado de extremo a extremo y la rendición de cuentas suelen presentarse como opuestos: o el operador puede leerlo todo, o no puede nadie. Este proyecto explora el punto medio. Los chats son privados por defecto, pero si se denuncia un grupo, un quórum de <strong>autoridades de custodia</strong> independientes puede recuperar su clave de forma conjunta. En la configuración actual hacen falta <strong>tres de cinco</strong>.
                </p>
                <p>
                Participan tres programas, y en cada uno se confía lo mínimo posible:
                </p>
                <ul>
                    <li><strong>Servidor</strong>: gestiona las cuentas y almacena y reenvía los mensajes. Nunca ve en claro un mensaje ni una clave de grupo.</li>
                    <li><strong>Usuario</strong>: un cliente de chat de terminal hecho con FTXUI, que guarda sus propias claves.</li>
                    <li><strong>Custodio</strong>: guarda una parte de la clave umbral de cada grupo, que por sí sola no sirve de nada.</li>
                </ul>
                <p>
                La vida de un grupo es así:
                </p>
                <ol>
                    <li>Los custodios ejecutan una <strong>generación distribuida de claves</strong> y publican una única clave pública umbral. La clave privada correspondiente no se reconstruye nunca en ningún sitio.</li>
                    <li>Quien crea el grupo elige el secreto y cifra una copia para cada miembro con RSA, más otra para los custodios con ElGamal bajo la clave umbral.</li>
                    <li>Los mensajes se cifran con AES-CBC, se autentican con HMAC y los firma su remitente con RSA-PSS antes de llegar al servidor.</li>
                    <li>Para recuperar un grupo denunciado, un custodio abre una solicitud y al menos otros dos responden con un descifrado parcial y una <strong>prueba de Chaum–Pedersen</strong> de que es correcto. El solicitante los combina y descifra los mensajes en local.</li>
                </ol>
                <p>
                Los descifrados parciales también pasan por el servidor, pero cifrados para el custodio que los pidió, así que el servidor no conoce ni la clave ni los mensajes.
                </p>
                <p>
                Es un prototipo educativo, no algo con lo que proteger conversaciones reales:
                </p>
                <ul>
                    <li>El código no se ha auditado, y el repositorio contiene secretos de demostración.</li>
                    <li>Las copias RSA del secreto de grupo no usan relleno OAEP.</li>
                    <li>Todo el grupo comparte un mismo secreto, y las firmas de los mensajes no impiden que el servidor los repita, los borre o los reordene.</li>
                </ul>
                <p>
                El código y la documentación completa del protocolo están <a href="https://github.com/Promete04/project-accountability" target="_blank" rel="noopener">en GitHub</a>.
                </p>
            `
        },
        "Thesis Scope, Platform, and Plan": {
            title: "Alcance, plataforma y plan del TFG",
            body: `
                <p>
                El objetivo es la placa <strong>Alinx VD100</strong>, con un dispositivo <strong>AMD Versal AI Edge</strong>, usando <strong>Vivado</strong> para la integración hardware, <strong>Vitis</strong> para el desarrollo software y <strong>HLS</strong> para describir los aceleradores.
                </p>
                <p>
                <strong>FrodoKEM</strong> es un KEM poscuántico conservador a propósito: su seguridad se apoya en el problema Learning With Errors (LWE) sin más, sin ninguna estructura adicional de anillos o módulos. El precio son matrices grandes y mucha aritmética, lo que lo convierte en un buen candidato para la aceleración hardware.
                </p>
                <p>
                El plan: primero, perfilar la implementación software para ver en qué se va realmente el tiempo; después, llevar ese cuello de botella a la lógica de la FPGA. Si resulta que la generación de matrices limita el rendimiento, también se acelerará.
                </p>
                <p>
                La evaluación compara el diseño acelerado con una versión software de referencia en <strong>latencia</strong>, <strong>rendimiento</strong> y <strong>consumo de energía</strong>.
                </p>
                <p>
                En lo estratégico, este trabajo encaja con mi objetivo de cursar el <a href="https://www.tum.de/en/studies/degree-programs/detail/communications-engineering-master-of-science-msc" target="_blank" rel="noopener">MSc in Communications Engineering de la TUM</a>, porque demuestra un trabajo de codiseño hardware/software medible y centrado en la seguridad.
                </p>
            `
        },
        "Closing the Chapter": {
            title: "Fin de una etapa",
            body: `
                <p>
                El año fuera se ha acabado y he vuelto a la UAH para hacer el último curso. Escribo esto desde Alcalá, y Múnich se siente a la vez muy reciente y extrañamente lejos.
                </p>
                <p>
                La parte académica es a lo que fui. Asignaturas como <strong>Cryptography</strong> y <strong>Security Bug Bounty</strong> me metieron más de lleno en la seguridad y me aclararon qué quiero hacer después. Pero no es lo que más voy a recordar. Con lo que me quedo es con la gente: los internacionales que cambiaron mi forma de ver las cosas, y los amigos que hice en Múnich, a los que no pienso perder.
                </p>
                <p>
                Si algo me ha dejado claro este año es que quiero volver. El plan ahora es terminar aquí el grado y el TFG, y después regresar a Múnich para el máster en la TUM. Bis bald.
                </p>
            `
        },
        "Midway Through, Courses, People & the City": {
            title: "A mitad de camino: asignaturas, gente y la ciudad",
            body: `
                <p>
                Llevo unos meses aquí y Múnich me ha conquistado por completo. La ciudad tiene una cualidad poco común: en su tranquilidad hay también un «je ne sais quoi» que me entusiasma, ya sea por sus preciosos edificios o por la naturaleza impresionante que tiene alrededor (y dentro). Es algo que no se puede describir con palabras.
                </p>
                <p>
                Decir que la parte social ha ido bien sería quedarse corto. Juntarme con internacionales era de esperar, y me ha ayudado a ampliar horizontes, a entender otros puntos de vista y a tener la mente más abierta. Por otro lado, la gente de aquí. No sé cómo recalcar lo afortunado que he sido en esto, porque he hecho amistades con gente increíble que espero que duren mucho. Esa mezcla me ha enriquecido de una forma que no podría haber previsto.
                </p>
                <p>
                En lo académico, todas las asignaturas aprobadas. Me queda el examen de la <strong>Blockvorlesung sobre sistemas inteligentes</strong> impartida por <strong>Juan Bernabé Moreno</strong>, que afronto con ganas, porque el curso me ha dado una base sólida sobre la que construir.
                </p>
            `
        },
        "The Beginning": {
            title: "El comienzo",
            body: `
                <p>
                Llegar a Múnich marca el inicio de una nueva etapa. Tengo ganas de sumergirme en el ambiente académico de la LMU y de explorar la ciudad.
                </p>
            `
        },
        "ForestGuard: Prototype Built": {
            title: "ForestGuard: prototipo construido",
            body: `
                <p>
                <strong>ForestGuard</strong> ya no es un documento. Hemos construido un nodo sensor físico y la estación base, y toda la cadena funciona en los dos sentidos: una lectura viaja del nodo al mapa, y una orden desde el navegador vuelve hasta la sirena.
                </p>
                <div class="gallery">
                    <img src="assets/images/forestguard/sensor-node.webp" width="900" height="1600" loading="lazy"
                        alt="El nodo sensor abierto: placa perforada con el ESP32, el zumbador y la batería 18650 dentro de una caja blanca, con el panel solar encima y la sonda de humedad del suelo colgando de un cable">
                    <img src="assets/images/forestguard/base-station.webp" width="900" height="1600" loading="lazy"
                        alt="La estación base: mini PC, placa de relés y ESP32 receptor en una caja abierta, junto a la fuente de 24 V y la torre de señalización con la luz verde encendida">
                </div>
                <ul>
                    <li><strong>Nodo sensor</strong>: cableado a mano en placa perforada. En cada ciclo despierta del Deep Sleep, lee los sensores, envía una trama de 18 bytes y recibe un ACK de 3 bytes, que le dice cuánto dormir y si tiene que hacer sonar la sirena.</li>
                    <li><strong>Estación base</strong>: un mini PC con <strong>Fedora IoT</strong> que ejecuta cinco contenedores Podman como Quadlets de systemd (Mosquitto, la pasarela serie-MQTT, el conector meteorológico, Node-RED e InfluxDB), más una torre de señalización Siemens de 24 V accionada por relés.</li>
                    <li><strong>Panel web</strong>: mapa en vivo, gráficas históricas, control manual de la torre y un simulador con nodos virtuales, que es como probamos los escenarios que necesitan más de uno.</li>
                </ul>
                <p>
                Este es el panel durante un incendio simulado. El nodo 1 lo ha confirmado con dos lecturas seguidas, el cono sigue al viento y el nodo 2, que está en su camino, informa ahora cada 30 segundos:
                </p>
                <a href="assets/images/forestguard/panel-fire.webp" target="_blank" rel="noopener"><img src="assets/images/forestguard/panel-fire.webp" width="1600" height="936" loading="lazy"
                    alt="Pestaña de mapa y estado: un aviso rojo indica fuego en el nodo 1, una tabla recoge las lecturas de cuatro nodos y un mapa por satélite muestra un cono rojo que se extiende hacia el noreste desde el nodo 1"></a>
                <p>
                La pestaña de histórico dibuja lo que ha enviado cada nodo. Los picos son incendios simulados:
                </p>
                <a href="assets/images/forestguard/panel-history.webp" target="_blank" rel="noopener"><img src="assets/images/forestguard/panel-history.webp" width="1600" height="922" loading="lazy"
                    alt="Pestaña de histórico: gráficas de temperatura, humedad del aire, gas, humedad del suelo, batería, viento, alarma local e índice de riesgo de cuatro nodos"></a>
                <p>
                Desde la pestaña de control podemos accionar la torre a mano, cambiar cada cuánto informa un nodo y lanzar cada escenario:
                </p>
                <a href="assets/images/forestguard/panel-simulator.webp" target="_blank" rel="noopener"><img src="assets/images/forestguard/panel-simulator.webp" width="1600" height="903" loading="lazy"
                    alt="Pestaña de control y simulador: botones para los relés de la torre, un control deslizante del intervalo de lectura y una lista de escenarios como riesgo alto, incendio confirmado, manipulación y nodo caído"></a>
                <p>
                Varias cosas cambiaron en el camino del papel al hardware:
                </p>
                <ul>
                    <li><strong>El viento</strong> viene de Open-Meteo en lugar de AEMET: sin clave de API, y una sola petición cubre las coordenadas de todos los nodos.</li>
                    <li><strong>Índice de riesgo</strong>: nuestros pesos originales sumaban 0,90. Ahora suman 1, y para salir de riesgo alto hacen falta tres lecturas tranquilas seguidas, así la luz roja no parpadea.</li>
                    <li><strong>¿Caído o solo sacudido?</strong> El BME680 también mide la presión, así que una vibración sin cambio de altura cuenta como manipulación, mientras que una bajada brusca de unos metros deja enclavado el estado «caído» hasta que alguien revise el nodo.</li>
                    <li><strong>Cono de propagación</strong>: cuando se confirma un incendio, el mapa dibuja un cono según el viento local, y cualquier nodo al que alcance empieza a informar cada 30 segundos.</li>
                </ul>
                <p>
                Nuestras siete pruebas de extremo a extremo pasan, desde el flujo normal hasta un incendio confirmado y la pérdida del enlace USB. Un matiz: el cifrado por nodo del enlace de radio está implementado, pero se desactivó para la demo.
                </p>
            `
        },
        "ForestGuard: The Access Point That Crashed When Asked": {
            title: "ForestGuard: el punto de acceso que se colgaba si le preguntaban",
            body: `
                <p>
                La idea era que la estación base sirviera el panel por su propia red Wi-Fi. En lugar de eso, el firmware de la tarjeta Intel del mini PC (Wireless-AC 3165) se colgaba y se reiniciaba cada 15 segundos más o menos, y echaba a todo el mundo. En la universidad registramos 50 cuelgues en 24 minutos.
                </p>
                <p>
                No era la carga: pasaba sin ningún cliente conectado. Cambiar de canal, ocultar el SSID y desactivar IPv6, el ahorro de energía y la coexistencia con Bluetooth no cambió nada. Lo que sí influía era qué dispositivos había cerca:
                </p>
                <ul>
                    <li>Con un móvil, una tableta y un portátil que conocían la red cerca: <strong>38 cuelgues en 11 minutos</strong>.</li>
                    <li>Con el Wi-Fi del móvil y la tableta apagado, y la red borrada del portátil: <strong>ninguno en casi 8 minutos</strong>.</li>
                </ul>
                <p>
                Los dispositivos que recuerdan una red oculta preguntan por ella por su nombre en cada escaneo, y una sola respuesta a uno de esos sondeos bastaba para tumbar el firmware. Conectarse fallaba por lo mismo.
                </p>
                <p>
                Así que el punto de acceso está apagado y al panel se llega con un cable Ethernet: la estación base reparte una dirección por DHCP y ya está. Si queremos recuperar el Wi-Fi, el plan es un adaptador USB con buen soporte de punto de acceso.
                </p>
            `
        },
        "ForestGuard: System Specified": {
            title: "ForestGuard: sistema especificado",
            body: `
                <p>
                En un equipo de cuatro, hemos terminado la especificación de <strong>ForestGuard</strong>, un sistema de detección temprana de incendios forestales. Las torres, las patrullas y los satélites solo ven un incendio cuando el humo supera las copas de los árboles; la idea aquí es detectarlo bajo los árboles, en sus primeros minutos, y avisar de las condiciones peligrosas antes de que haya fuego.
                </p>
                <ul>
                    <li><strong>Nodo sensor</strong>: un ESP32 en una caja IP65 sobre el tronco de un árbol, con un BME680 (temperatura, humedad, gases de combustión), una sonda capacitiva de humedad del suelo para la sequedad del combustible vegetal y un sensor de vibración que lo despierta si alguien lo manipula o se cae el árbol. Pasa casi todo el tiempo en Deep Sleep, funciona con una batería 18650 y un pequeño panel solar, y cubre un radio de 60 m (unas 1,13 ha).</li>
                    <li><strong>Enlace</strong>: ESP-NOW en modo Long Range, cifrado y directo a la estación base. Sin router, sin módulo LoRa y sin necesidad de cobertura móvil.</li>
                    <li><strong>Estación base</strong>: un ESP32 receptor conectado por USB a un PC pequeño con el broker MQTT, reglas de contexto en Node-RED y un panel con mapa, más una torre de señalización industrial de 24 V (verde, rojo, zumbador) accionada por relés.</li>
                </ul>
                <p>
                El servidor cruza las lecturas de los nodos con los datos de viento de la API de AEMET en un índice de riesgo basado en la regla «30-30-30», y los nodos se adaptan a él: una lectura cada 5 minutos en condiciones normales, cada minuto con riesgo alto y cada 30 segundos ante la sospecha de incendio. Un incendio se confirma tras dos lecturas sospechosas consecutivas (la resistencia del gas cae muy por debajo de su línea base a la vez que hay un pico de temperatura), y si un nodo pierde el enlace hace sonar su propio zumbador igualmente.
                </p>
                <p>
                Cada nodo detector sale por menos de 60 € a precio de tienda. Lo siguiente: construir el prototipo de dos nodos.
                </p>
            `
        },
        "Mobile Compute Node: Setting Objectives": {
            title: "Nodo de cómputo portátil: definir los objetivos",
            body: `
                <p>
                El objetivo principal de este proyecto es diseñar e implementar una plataforma de cómputo portátil, fácil de desplegar en operaciones de campo y lugares remotos. El nodo debería poder con tareas de cómputo variadas y resistir las condiciones del entorno.
                El nodo consiste en un all-in-one destripado (daré más información). Tiene una batería, un SSD SATA y los botones de encendido/apagado y reinicio. La placa lleva un módulo eMMC de 32 GB, una tarjeta WiFi, 4 GB de RAM y una placa hija con RJ45 Gigabit.
                Ahora mismo está configurado para acceder por SSH por WiFi (la tarjeta WiFi funciona como AP) y por Ethernet. El Ethernet se puede poner en modo cliente o servidor; en este último hace de servidor DHCP. Habrá más funciones.
                </p>
            `
        }
    },

    text: {
        // Navigation and controls
        "~/home": "~/inicio",
        "~/projects": "~/proyectos",
        "~/resume": "~/cv",
        // The language button names the other language
        "ES": "EN",
        "Español (ES)": "English (EN)",
        "Español": "English",
        "Skip to content": "Saltar al contenido",
        "Main": "Principal",
        "search": "buscar",
        "Search": "Buscar",
        "search projects, posts, sections…": "busca proyectos, artículos, secciones…",
        "Results": "Resultados",
        "No matches": "Sin resultados",
        "section": "sección",
        "project": "proyecto",
        "post": "artículo",
        "Email": "Correo",
        "Switch to light theme": "Cambiar al tema claro",
        "Switch to dark theme": "Cambiar al tema oscuro",
        "Open menu": "Abrir menú",
        "Close menu": "Cerrar menú",

        // Pages
        "Embedded & Hardware Security": "Sistemas embebidos y seguridad hardware",
        "Portrait of": "Retrato de",
        "Now": "Ahora",
        "Projects": "Proyectos",
        "all projects": "todos los proyectos",
        "Latest log entries": "Últimas entradas",
        "all posts": "todos los artículos",
        "Discover what I am fiddling with.": "Descubre con qué estoy trasteando.",
        "Read the log": "Leer el diario",
        "Source": "Código",
        "Resume": "Currículum",
        "Contact": "Contacto",
        "Save as PDF": "Guardar como PDF",
        "About": "Sobre mí",
        "Education": "Formación",
        "Skills & languages": "Conocimientos e idiomas",
        "Logs & Notes": "Diarios y notas",
        "Running logs of what I build and learn, newest first.": "Diarios de lo que construyo y aprendo, lo más reciente primero.",
        "Entries": "Entradas",
        "entry": "entrada",
        "entries": "entradas",
        "updated": "actualizado",
        "Link to this entry": "Enlace a esta entrada",
        "ongoing": "activo",
        "in progress": "en curso",
        "shipped": "terminado",

        // Skills
        "Toolchains": "Herramientas",
        "Programming": "Programación",
        "Security": "Seguridad",
        "Infrastructure": "Infraestructura",
        "Languages": "Idiomas",
        "VHDL (learning)": "VHDL (aprendiendo)",
        "Post-quantum KEMs": "KEM poscuánticos",
        "Threshold cryptography": "Criptografía de umbral",
        "Spanish (native)": "Español (nativo)",
        "English (C2)": "Inglés (C2)",
        "German (B1, taking a C1 course)": "Alemán (B1, haciendo un curso de C1)",

        // Network map
        "System overview": "Vista general",
        "Network map": "Mapa de red",
        "ISP router": "Router de la operadora",
        "Unmanaged switch": "Switch no gestionable",
        "Network & automation": "Red y automatización",
        "Network": "Red",
        "Tailscale (primary)": "Tailscale (principal)",
        "Automation": "Automatización",
        "Apps": "Aplicaciones",
        "FPGA lab": "Laboratorio de FPGA",
        "USB relay: power on/off/reset": "Relé USB: encender, apagar, reiniciar",
        "UART bridged to TCP": "UART por TCP",
        "Camera feed of the board": "Cámara que apunta a la placa",
        "GPU workhorse": "Caballo de batalla con GPU",
        "RTX 3060 passed through to Jellyfin and Ollama": "RTX 3060 en passthrough para Jellyfin y Ollama",
        "Remote access": "Acceso remoto",
        "Tailscale (failover)": "Tailscale (respaldo)",
        "Media & AI": "Multimedia e IA",
        "Game servers": "Servidores de juegos",
        "Storage": "Almacenamiento",
        "2.54 TB": "2,54 TB",
        "nightly": "cada noche",
        "Services": "Servicios",
        "Samba share": "Recurso compartido Samba",
        "usable": "útiles",
        "one disk": "un disco",
        "disks": "discos",
        "of parity": "de paridad",
        "Power": "Alimentación",
        "The UPS (Salicru SPS One) reports over USB to NUT on Entrypoint, with asus and TrueNAS as clients; on low battery the nodes shut down cleanly, and AC recovery in the BIOS brings them back. The homelab switch is on the UPS too.":
            "El SAI (Salicru SPS One) informa por USB a NUT en Entrypoint, con asus y TrueNAS como clientes; con la batería baja los nodos se apagan limpiamente, y la opción AC recovery de la BIOS los vuelve a arrancar. El switch del homelab también está en el SAI."
    }
};
