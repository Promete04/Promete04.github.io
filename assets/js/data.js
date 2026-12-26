/**
 * ==========================================
 *             USER DATA CONFIGURATION
 * ==========================================
 * INSTRUCTIONS:
 * 1. To add a new item (project, job, post), copy one { ... } block
 *    and paste it inside the square brackets [].
 * 2. Be careful with commas! Each item in a list must be separated by a comma.
 * 3. Text strings must be inside quotes "" or backticks ``.
 * 4. The Spanish version goes in data.es.js; without one, the English text is shown.
 */

const profile = {
    name: "Guillermo Ramos Santos",
    title: "Embedded Systems & Hardware Security",
    tagline: "Specializing in Critical Infrastructure & Defense Technologies",
    // Short version for the home page (2-3 sentences)
    shortBio: `
        Final-year Computer Science and Engineering student at UAH, working where hardware meets security.
        Right now I am accelerating post-quantum cryptography (FrodoKEM) on FPGAs for my Bachelor's thesis,
        and working towards a Master's in Communications Engineering at TUM.
    `,
    // Full version, shown on the resume page
    bio: `
        I am a final-year Computer Science and Engineering student at UAH, passionate about Embedded Systems and the intersection of hardware and software. Over time, a curiosity for hardware tinkering, a Model UN debate representing Portugal on the right to privacy, a growing awareness of how exposed our systems really are, and a rabbit hole or two led me to hardware security and the architectures that protect critical infrastructure. After an Erasmus year at LMU Munich, where I took courses like Cryptography and Security Bug Bounty, I am back in Alcalá working on my Bachelor's thesis on hardware acceleration of post-quantum cryptography (FrodoKEM) on FPGAs, and working towards a Master's in Communications Engineering at TUM, with the hope of building something meaningful from there.
    `,
    quote: "Try everything once.",
    quoteAuthor: "Linus Torvalds",
    location: "Alcalá de Henares, ES",
    email: "guillermo.ramosantos+resume@gmail.com", // e.g. "you@domain.com"; the mail links stay hidden while this is empty
    github: "https://github.com/Promete04",
    linkedin: "https://www.linkedin.com/in/guillermo-ramos-santos-a4313b291",
    // Avatar image path. Ensure this file exists in assets/images/
    avatar: "assets/images/avatar.webp",
    currentFocus: {
        title: "Hardware Acceleration of FrodoKEM on AMD Versal AI Edge",
        description: "Bachelor's thesis: offloading the bottleneck of FrodoKEM, a conservative lattice-based post-quantum KEM, to the FPGA fabric of an Alinx VD100 with HLS, and measuring latency, throughput and energy against a software baseline.",
        linkText: "Read the research log",
        linkTarget: 5 // ID of the blog post
    }
};

const projects = [
    {
        code: "GR-01", // datasheet-style ID shown on the card; keep it stable once published
        title: "HomeLab",
        // One line, shown on the home page and the resume
        summary: "A two-node Proxmox cluster and a NAS, with remote FPGA access and clean shutdown on power cuts.",
        description: `
        Building and maintaining a comprehensive HomeLab for network segmentation, service deployment, and security configuration simulations.
        `,
        // Spec rows shown as a table on the card (label: value)
        specs: {
            Nodes: "2× Proxmox (Optiplex 9020, Asus TUF F15)",
            Storage: "TrueNAS on an HP ProLiant MicroServer, Samba",
            Services: "Docker, Node-RED, Jellyfin, Ollama",
            Tooling: "Python, Bash, NUT, GitHub Actions"
        },
        status: "ongoing",
        // Optional photo: a project with one gets a wide card. Describe it in imageAlt.
        image: "assets/images/homelab/desk.webp",
        imageAlt: "The homelab desk: the HP MicroServer and the Asus laptop on the Dell Optiplex, next to the electronics shelf",
        github: "https://github.com/Promete04/homelab", // Repo link (hidden while empty)
        relatedPostId: 1
    },
    {
        code: "GR-02",
        title: "FrodoKEM on Versal AI Edge",
        summary: "Bachelor's thesis: accelerating a post-quantum key encapsulation mechanism in FPGA fabric with HLS.",
        description: `
        Bachelor's thesis (in progress). Hardware acceleration of FrodoKEM, a lattice-based (LWE) post-quantum key encapsulation mechanism, on the Alinx VD100 (AMD Versal AI Edge) using HLS.
        `,
        specs: {
            Board: "Alinx VD100 (AMD Versal AI Edge)",
            Toolchain: "Vivado, Vitis, HLS",
            Algorithm: "FrodoKEM (LWE)",
            Metrics: "Latency, throughput, energy"
        },
        status: "in progress",
        image: "",
        github: "",
        relatedPostId: 5
    },
    {
        code: "GR-03",
        title: "Project Accountability",
        summary: "End-to-end encrypted group chat where only a quorum of escrow authorities can recover a flagged group's key.",
        description: `
        End-to-end encrypted group messaging with accountable, threshold key escrow. Chats are private by default, but a quorum of t-of-n independent escrow authorities (never the server, never a single party) can jointly recover a flagged group's key. Built with Itamar Fink as the final project for the Cryptography practical course at LMU.
        `,
        specs: {
            Language: "C++20",
            Crypto: "Crypto++, Shamir / DKG, ElGamal",
            Storage: "SQLite",
            Interface: "FTXUI terminal client"
        },
        status: "shipped",
        image: "",
        github: "https://github.com/Promete04/project-accountability",
        relatedPostId: 6
    },
    {
        code: "GR-04",
        title: "ForestGuard",
        summary: "Early wildfire detection: a solar-powered ESP32 sensor node and a base station that detects fires without Internet.",
        description: `
        Ubiquitous Computing course project, built by a team of four. ForestGuard is an early-warning wildfire detection system: a solar-powered ESP32 sensor node watches fuel dryness and combustion gases and reports over ESP-NOW Long Range to a base station, which fuses the readings with wind data and raises local and central alarms, with no Internet needed for detection.`,
        specs: {
            Node: "ESP32, BME680, soil moisture probe",
            Link: "ESP-NOW Long Range",
            Backend: "MQTT, Node-RED, InfluxDB",
            Host: "Fedora IoT, Podman Quadlets"
        },
        status: "shipped",
        image: "assets/images/forestguard/card.webp",
        imageAlt: "ForestGuard hardware, side by side: the open sensor node with its ESP32 and battery, and the base station with its mini PC, relays and 24 V supply",
        github: "",
        relatedPostId: 4
    },
    {
        code: "GR-05",
        title: "Solder Fume Extractor",
        summary: "An Arduino-controlled fan that pulls soldering smoke away through ducts.",
        description: `
        An Arduino-controlled extraction system for soldering smoke: a 12 V brushless fan pulls it away from the work and carries it off through ducts.`,
        specs: {
            Controller: "Arduino",
            Fan: "12 V brushless",
            Display: "4-digit, fan speed in %",
            Airflow: "Ducted"
        },
        status: "in progress",
        image: "assets/images/fume-extractor/prototype.webp",
        imageAlt: "The fume extractor prototype on a cork mat: a black fan spinning, wired to an Arduino with a shield whose four-digit display shows the fan speed, 100%",
        github: ""
    }
];

// Shown under "Education" on the resume
const experience = [
    {
        role: "Erasmus Student",
        company: "Ludwig Maximilian University of Munich (LMU)",
        period: "2025 – 2026",
        details: `
            Completed an academic year abroad, focusing on advanced computer science topics such as Cryptography and Security Bug Bounty, and on cultural exchange.
        `,
        relatedPostId: 3
    },
    {
        role: "Computer Science and Engineering Student",
        company: "Universidad de Alcalá (UAH)",
        period: "2023 – 2027 (expected)",
        details: `
            Final year of a Bachelor's degree in Computer Science and Engineering, currently working on my thesis on hardware acceleration of FrodoKEM, a post-quantum key encapsulation mechanism, on AMD Versal AI Edge. <a href="https://www.uah.es/es/estudios/estudios-oficiales/grados/Grado-en-Ingenieria-Informatica/" target="_blank" rel="noopener">Program details</a>.
        `
    }
];

// Shown on the resume. Drafted from the projects and posts above: check and edit freely.
const skills = [
    { group: "Hardware", items: ["FPGA (Versal AI Edge, Artix-7)", "HLS", "VHDL (learning)", "ESP32"] },
    { group: "Toolchains", items: ["Vivado", "Vitis"] },
    { group: "Programming", items: ["C++20", "Python", "Java", "Bash"] },
    { group: "Security", items: ["Post-quantum KEMs", "Threshold cryptography", "Crypto++"] },
    { group: "Infrastructure", items: ["Proxmox", "TrueNAS", "Docker", "Tailscale", "Node-RED", "MQTT"] },
    { group: "Languages", items: ["Spanish (native)", "English (C2)", "German (B1, taking a C1 course)"] }
];

const blogPosts = [
    // --- COPY A WHOLE { ... } BLOCK TO ADD A NEW POST ---
    // Entry bodies are plain HTML: <p>, <ul><li>, <strong>, <code>, <a href>, <img>. No classes needed.
    // Two pictures side by side: wrap the <img> tags in <div class="gallery">.
    {
        id: 1,
        title: "HomeLab",
        excerpt: "Building and maintaining a comprehensive HomeLab for network segmentation, service deployment, and security configuration simulations.",
        intro: "Building and maintaining a comprehensive HomeLab for network segmentation, service deployment, and security configuration simulations.",
        // Optional network map drawn under the intro (rendered by renderTopology in app.js)
        topology: {
            uplink: ["Internet", "ISP router", "Unmanaged switch"],
            nodes: [
                {
                    name: "Entrypoint",
                    role: "Network & automation",
                    hw: "Dell Optiplex 9020 · i5-4590 · 16 GB DDR3",
                    os: "Proxmox · LXC + Docker",
                    groups: [
                        { label: "Network", items: ["Tailscale (primary)", "AdGuard DNS"] },
                        { label: "Automation", items: ["Home Assistant OS", "n8n", "Node-RED"] },
                        { label: "Apps", items: ["Open WebUI", "Joplin Server", "BookOrbit", "Shelfmark", "Web-Check", "BentoPDF", "draw.io", "qBittorrent"] }
                    ],
                    // Hardware hanging off this node
                    attached: {
                        name: "FPGA lab",
                        link: "USB",
                        items: ["ALINX AX7035B (Artix-7)", "USB relay: power on/off/reset", "UART bridged to TCP", "Camera feed of the board"]
                    }
                },
                {
                    name: "asus",
                    role: "GPU workhorse",
                    hw: "Asus TUF Dash F15 · i7-12650H · 16 GB DDR5",
                    os: "Proxmox · LXC + Docker",
                    gpu: "RTX 3060 passed through to Jellyfin and Ollama",
                    groups: [
                        { label: "Remote access", items: ["Tailscale (failover)", "Cloudflare Tunnel"] },
                        { label: "Media & AI", items: ["Jellyfin", "Ollama"] },
                        { label: "Game servers", items: ["Crafty Controller", "Discopanel"] }
                    ]
                },
                {
                    name: "NAS",
                    role: "Storage",
                    hw: "HP ProLiant MicroServer G7 · Turion II N54L · 16 GB DDR3",
                    os: "TrueNAS",
                    pool: { name: "Piscina", layout: "RAID-Z1", disks: 4, diskSize: "1 TB", usable: "2.54 TB", snapshots: "nightly" },
                    groups: [
                        { label: "Services", items: ["Samba share", "Immich"] }
                    ]
                }
            ],
            note: "The UPS (Salicru SPS One) reports over USB to NUT on Entrypoint, with asus and TrueNAS as clients; on low battery the nodes shut down cleanly, and AC recovery in the BIOS brings them back. The homelab switch is on the UPS too."
        },
        // Newest entry first. The post's date is its newest entry's date.
        entries: [
            {
                title: "A Real UPS: NUT Replaces the Ping Script",
                date: "2026-11-29",
                body: `
                    <p>
                    Since the April 2025 blackout, my "UPS" was really a guess: a script pinged the router, waited two minutes, pinged again, and if both failed it assumed a power cut and forced a shutdown with <code>upsmon -c fsd</code>. It worked, but a router reboot looked exactly like a blackout, which is why it grew a <code>[DEBUG_MODE]</code> flag and why my family knew not to touch the router.
                    </p>
                    <p>
                    I swapped the UPS for a <strong>Salicru SPS One</strong> with the same capacity, which talks over USB, so <strong>NUT</strong> (Network UPS Tools) now reads the real battery state:
                    </p>
                    <ul>
                        <li><strong>Entrypoint</strong> has the UPS's USB cable and runs the NUT server: the <code>usbhid-ups</code> driver, <code>upsd</code> and <code>upsmon</code> as primary.</li>
                        <li><strong>asus</strong> runs <code>upsmon</code> as a secondary, and <strong>TrueNAS</strong> uses its built-in UPS service as another NUT client of Entrypoint.</li>
                        <li>Shutdown starts on the UPS's <strong>low battery</strong> signal: the clients go down first, then Entrypoint, and AC recovery in the BIOS brings everything back when power returns.</li>
                        <li>Only the unmanaged switch that joins the homelab is on the UPS; the router and the other switch are not, so the nodes keep talking to each other during a cut.</li>
                    </ul>
                    <p>
                    The ping script is retired: no more false shutdowns, no more debug flag, and a router restart is just a router restart again.
                    </p>
                `
            },
            {
                title: "An FPGA Joins the Lab",
                date: "2026-10-23",
                body: `
                    <p>
                    The biggest addition is an <strong>ALINX AX7035B</strong> (Artix-7) board, plugged into Entrypoint so I can learn VHDL from anywhere. A new <strong>Node-RED LXC</strong> runs the whole FPGA lab:
                    </p>
                    <ul>
                        <li><strong>Power</strong>: the 5V adapter goes through a USB relay, so a token-protected flow on Node-RED switches the board on, off or resets it.</li>
                        <li><strong>Serial</strong>: the board's UART is bridged to raw TCP, replacing my old <code>fpga-power</code> script and ser2net.</li>
                        <li><strong>Camera</strong>: an old Android phone pointed at the board streams through scrcpy, so I can see the LEDs and the 7-segment display remotely.</li>
                    </ul>
                    <img src="assets/images/homelab/fpga-cam.webp" width="1200" height="900" loading="lazy"
                        alt="The ALINX Artix-7 board seen through the lab camera, a green LED lit and the 7-segment display visible">
                    <p>
                    From any machine on the LAN or over Tailscale it all comes down to three shell commands: <code>fpga_pwr</code>, <code>fpga_uart</code> and <code>fpga_cam</code>. A udev rule gives the relay and UART adapters stable names so they survive reboots and replugs.
                    </p>
                    <p>
                    Other changes since the last entry:
                    </p>
                    <ul>
                        <li>The Docker VM on asus is now a Docker LXC, and Entrypoint got its own Docker LXC as well.</li>
                        <li>New services: <strong>BookOrbit</strong> (replacing Booklore) on Entrypoint, and <strong>Crafty Controller</strong> on asus. Open WebUI got reshuffled on Entrypoint, and Home Assistant OS is on 17.1.</li>
                        <li>The dead drive is finally gone from the docs, and the cloudflared typo is fixed.</li>
                    </ul>
                    <p>
                    The draw.io diagram is now exported to SVG automatically by a GitHub Actions workflow, so the picture in the README can no longer drift from the source file.
                    </p>
                `
            },
            {
                title: "Two Nodes Are Better Than One",
                date: "2026-03-18",
                body: `
                    <p>
                    A fairly big update to the lab while I've been away. My gaming laptop, an Asus TUF Dash F15 (i7-12650H, RTX 3060, 16 GB DDR5), is now a full Proxmox node, joining the Dell Optiplex 9020 to form a two-node cluster. The Optiplex stays as <strong>Entrypoint</strong> (networking, automation, notes) and the laptop becomes <strong>asus</strong>, the GPU workhorse.
                    </p>
                    <p>
                    What moved to the asus node:
                    </p>
                    <ul>
                        <li><strong>Ollama LXC</strong>, running 7B and 9B parameter models with GPU passthrough via the RTX 3060.</li>
                        <li><strong>Jellyfin LXC</strong>, also GPU-accelerated so transcoding no longer throttles the Optiplex.</li>
                        <li><strong>Minecraft server LXC</strong>, freeing up resources on the primary node.</li>
                        <li><strong>Second Tailscale LXC</strong> as a failover, so if the primary tunnel goes down while I'm remote I still have a way back in.</li>
                    </ul>
                    <p>
                    One thing that didn't pan out: I tried to salvage a previously damaged drive by mounting it internally in the Optiplex and reading the undamaged sectors, but it was too far gone. It's unrecoverable and is now just sitting there doing nothing. Good reminder to keep backups.
                    </p>
                    <div class="gallery">
                        <img src="assets/images/homelab/asus-node.webp" width="720" height="900" loading="lazy"
                            alt="The Asus TUF laptop standing on top of the Dell Optiplex, the two Proxmox nodes">
                        <img src="assets/images/homelab/damaged-drive.webp" width="720" height="900" loading="lazy"
                            alt="Inside the Optiplex: the damaged drive mounted internally among the power cables">
                    </div>
                `
            },
            {
                title: "Year Abroad Preparations",
                date: "2025-11-04",
                body: `
                    <p>
                    This is my first entry since I started my year abroad in Germany. In order to prepare my homelab for it I've taken some measures:
                    </p>
                    <ul>
                        <li>Deep clean my servers and checked all connections (usually I clean them every 3 months, allowing for an easy process)</li>
                        <li>Instructed my family (If they restart the router they know that my UPS-ish script will turn the homelab off)</li>
                        <li>Prayed that nothing breaks</li>
                    </ul>
                    <p>
                    Preparations out of the way, for a couple of weeks I have been working on migrating from Tailscale to a Wireguard + piHole||Adguard setup. Although I haven't finished that, while changing the config in my router I encountered some issues. Some of those changes made my router restart, making (with unlucky timing) my homelab to turn off. In order to solve this issue I have added a [DEBUG_MODE] flag to my UPS script, bypassing the shutting down functionality.
                    </p>
                `
            },
            {
                title: "Backlog Updates",
                date: "2025-07-20",
                body: `
                    <p>
                    Today I made some changes I had on my backlog.
                    </p>
                    <ul>
                        <li>Changed the draw.io diagram to reflect the changes made in the last entry and also the adding of the service booklore.</li>
                        <li>Although, maybe obvious, I hadn't mounted my samba share in my primary server, so using Jellyfin was as hassle as I had to duplicate the data. Now I can easily save data in my NAS and use it.</li>
                    </ul>
                `
            },
            {
                title: "Power Shortage & Migration",
                date: "2025-05-31",
                body: `
                    <p>
                    Since as of today, 31/05/2025, I will be documenting here more subtle changes that won't change the readme file.
                    </p>
                    <p>
                    Some important changes have been made. Due to the power shortage that happened the 28/04/2025 in Spain, and me not being fully prepared, my setup suffered damages, and I lost one drive (no data was lost). This event made me rethink how I run my homelab, and several changes were made:
                    </p>
                    <ul>
                        <li>Changed the OS of my primary server from Ubuntu to Proxmox, boosting my Containerization and VM capabilities.</li>
                        <li>Made a script that simulates a UPS, so I am able to automatically turn off safely everything. It is located here: docs/Scripts/UPS</li>
                        <li>Turned on AC recovery on both of the servers BIOSes, so no manual interaction is needed.</li>
                    </ul>
                `
            }
        ]
    },

    {
        id: 6,
        title: "Project Accountability",
        excerpt: "How an end-to-end encrypted group chat can still be accountable: threshold key escrow, who has to be trusted with what, and the limits of the prototype.",
        intro: "Project Accountability is an end-to-end encrypted group chat with threshold key escrow. I built it with Itamar Fink as the final project for the Cryptography practical course at LMU Munich.",
        // Newest entry first. The post's date is its newest entry's date.
        entries: [
            {
                title: "How It Works, and Where It Falls Short",
                date: "2026-12-25",
                body: `
                    <p>
                    End-to-end encryption and accountability are usually presented as opposites: either the operator can read everything, or nobody can. This project explores the middle ground. Chats are private by default, but if a group is flagged, a quorum of independent <strong>escrow authorities</strong> can recover its key together. In the current configuration that takes <strong>three out of five</strong>.
                    </p>
                    <p>
                    Three programs take part, and each one is trusted with as little as possible:
                    </p>
                    <ul>
                        <li><strong>Server</strong>: handles accounts and stores and relays messages. It never sees a message or a group key in the clear.</li>
                        <li><strong>User</strong>: a terminal chat client built with FTXUI, which holds its own keys.</li>
                        <li><strong>Escrow</strong>: holds one share of each group's threshold key, which is useless on its own.</li>
                    </ul>
                    <p>
                    The life of a group goes like this:
                    </p>
                    <ol>
                        <li>The escrows run a <strong>distributed key generation</strong> and publish one threshold public key. The matching private key is never assembled anywhere.</li>
                        <li>The creator picks the group secret and encrypts one copy for each member with RSA, plus one copy for the escrows with ElGamal under the threshold key.</li>
                        <li>Messages are encrypted with AES-CBC, authenticated with HMAC and signed by their sender with RSA-PSS before they reach the server.</li>
                        <li>To recover a flagged group, one escrow opens a request and at least two others answer with a partial decryption and a <strong>Chaum–Pedersen proof</strong> that it is correct. The requester combines them and decrypts the messages locally.</li>
                    </ol>
                    <p>
                    The partial decryptions also pass through the server, but encrypted for the escrow that asked, so the server learns neither the key nor the messages.
                    </p>
                    <p>
                    It is an educational prototype, not something to protect real conversations with:
                    </p>
                    <ul>
                        <li>The code has not been audited, and the source tree contains demo secrets.</li>
                        <li>The RSA copies of the group secret use no OAEP padding.</li>
                        <li>The whole group shares one secret, and message signatures do not stop the server from replaying, deleting or reordering messages.</li>
                    </ul>
                    <p>
                    The code and the full protocol documentation are <a href="https://github.com/Promete04/project-accountability" target="_blank" rel="noopener">on GitHub</a>.
                    </p>
                `
            }
        ]
    },

    {
        id: 5,
        title: "Hardware Acceleration of FrodoKEM",
        excerpt: "Research log for my Bachelor's thesis: accelerating the FrodoKEM post-quantum KEM in hardware on AMD Versal AI Edge.",
        intro: "This research log documents my Bachelor's thesis: accelerating FrodoKEM, a conservative lattice-based (LWE) post-quantum key encapsulation mechanism, in hardware on AMD Versal AI Edge.",
        // Newest entry first. The post's date is its newest entry's date.
        entries: [
            {
                title: "Thesis Scope, Platform, and Plan",
                date: "2026-10-14",
                body: `
                    <p>
                    The target is the <strong>Alinx VD100</strong> board with an <strong>AMD Versal AI Edge</strong> device, using <strong>Vivado</strong> for hardware integration, <strong>Vitis</strong> for software development, and <strong>HLS</strong> to describe the accelerators.
                    </p>
                    <p>
                    <strong>FrodoKEM</strong> is a deliberately conservative post-quantum KEM: its security rests on the plain Learning With Errors (LWE) problem, with no extra ring or module structure. The price is large matrices and heavy arithmetic, which makes it a good candidate for hardware acceleration.
                    </p>
                    <p>
                    The plan: first profile the software implementation to find where the time actually goes, then offload that bottleneck to the FPGA fabric. If matrix generation turns out to limit throughput, it will be accelerated as well.
                    </p>
                    <p>
                    The evaluation compares the accelerated design against a software baseline in terms of <strong>latency</strong>, <strong>throughput</strong>, and <strong>energy consumption</strong>.
                    </p>
                    <p>
                    Strategically, this thesis aligns with my goal of pursuing the <a href="https://www.tum.de/en/studies/degree-programs/detail/communications-engineering-master-of-science-msc" target="_blank" rel="noopener">MSc in Communications Engineering at TUM</a>, by showing measurable, security-focused hardware/software co-design work.
                    </p>
                `
            }
        ]
    },

    {
        id: 3,
        title: "Year Abroad at LMU Munich",
        excerpt: "Documenting my experiences and academic journey during my year abroad at Ludwig Maximilian University of Munich.",
        intro: "This log captures my experiences, challenges, and learnings during my year abroad at LMU Munich.",
        // Newest entry first. The post's date is its newest entry's date.
        entries: [
            {
                title: "Closing the Chapter",
                date: "2026-10-14",
                body: `
                    <p>
                    The year abroad is over, and I am back at UAH for my final year. Writing this from Alcalá, Munich feels both very recent and strangely far away.
                    </p>
                    <p>
                    The academic side is what I came for. Courses like <strong>Cryptography</strong> and <strong>Security Bug Bounty</strong> pushed me further into security and gave a clearer direction to what I want to do next. But it is not what I will remember most. What stays with me are the people: the internationals who changed how I see things, and the friends I made in Munich, whom I fully intend to keep.
                    </p>
                    <p>
                    If anything, this year made one thing clear: I want to come back. The plan now is to finish my degree and thesis here, and then return to Munich for the Master's at TUM. Bis bald.
                    </p>
                `
            },
            {
                title: "Midway Through, Courses, People & the City",
                date: "2026-03-18",
                body: `
                    <p>
                    A few months in and Munich has completely won me over. The city has a rare quality, in its quiet tranquility also resides a "je ne sais quoi" that excites me, be it its precious buildings or its breathtaking surrounding (and inner) nature. It's something that can't be described with words.
                    </p>
                    <p>
                    Saying that the social side has been good would be an understatement. Mingling with internationals was expected and has helped me broaden my horizons, allowing me to understand different views and making oneself more open-minded. On the other side, locals. I can't state strongly enough how lucky I have been in this aspect, as I have been able to make what are expected to be long-lasting friendships with amazing people. This mixture has been enriching in a way I could not have predicted.
                    </p>
                    <p>
                    On the academic front, all courses passed. I have yet to sit the exam for the <strong>Blockvorlesung on Intelligent Systems</strong> given by <strong>Juan Bernabé Moreno</strong>, which I look forward to, as the course gave me a solid foundation to build on.
                    </p>
                `
            },
            {
                title: "The Beginning",
                date: "2025-11-28",
                body: `
                    <p>
                    Arriving in Munich marks the start of a new chapter. I'm looking forward to diving into the academic environment at LMU and exploring the city.
                    </p>
                `
            }
        ]
    },

    {
        id: 4,
        title: "Ubiquitous Computing",
        excerpt: "Course project log on ubiquitous computing: ForestGuard, an early-warning wildfire detection system for forests, plus the earlier Mobile Compute Node.",
        intro: "This log follows my Ubiquitous Computing course project. The main deliverable is ForestGuard, an early-warning wildfire detection system for forests; the log also keeps the earlier notes on the Mobile Compute Node.",
        // Newest entry first. The post's date is its newest entry's date.
        entries: [
            {
                title: "ForestGuard: Prototype Built",
                date: "2026-12-10",
                body: `
                    <p>
                    <strong>ForestGuard</strong> is no longer a document. We have built one physical sensor node and the base station, and the whole chain works in both directions: a reading travels from the node to the map, and an order from the browser travels back to the siren.
                    </p>
                    <div class="gallery">
                        <img src="assets/images/forestguard/sensor-node.webp" width="900" height="1600" loading="lazy"
                            alt="The open sensor node: perfboard with the ESP32, buzzer and 18650 cell inside a white enclosure, solar panel on top and the soil moisture probe hanging from a cable">
                        <img src="assets/images/forestguard/base-station.webp" width="900" height="1600" loading="lazy"
                            alt="The base station: mini PC, relay board and ESP32 receiver in an open enclosure, next to the 24 V supply and the signal tower with its green light on">
                    </div>
                    <ul>
                        <li><strong>Sensor node</strong>: hand-wired on perfboard. Each cycle it wakes from Deep Sleep, reads its sensors, sends an 18-byte frame and gets a 3-byte ACK back, which tells it how long to sleep and whether to sound the siren.</li>
                        <li><strong>Base station</strong>: a mini PC with <strong>Fedora IoT</strong> running five Podman containers as systemd Quadlets (Mosquitto, the serial-to-MQTT bridge, the weather connector, Node-RED and InfluxDB), plus a Siemens 24 V signal tower driven through relays.</li>
                        <li><strong>Web panel</strong>: live map, history charts, manual control of the tower, and a simulator with virtual nodes, which is how we test scenarios that need more than one.</li>
                    </ul>
                    <p>
                    This is the panel (in Spanish) during a simulated fire. Node 1 has confirmed it with two readings in a row, the cone follows the wind, and node 2, which is in its path, now reports every 30 seconds:
                    </p>
                    <a href="assets/images/forestguard/panel-fire.webp" target="_blank" rel="noopener"><img src="assets/images/forestguard/panel-fire.webp" width="1600" height="936" loading="lazy"
                        alt="Map and status tab: a red banner reads fire at node 1, a table lists the readings of four nodes, and a satellite map shows a red cone spreading north-east from node 1"></a>
                    <p>
                    The history tab charts what each node has sent. The spikes are simulated fires:
                    </p>
                    <a href="assets/images/forestguard/panel-history.webp" target="_blank" rel="noopener"><img src="assets/images/forestguard/panel-history.webp" width="1600" height="922" loading="lazy"
                        alt="History tab: line charts of temperature, air humidity, gas, soil moisture, battery, wind, local alarm and risk index for four nodes"></a>
                    <p>
                    From the control tab we can switch the signal tower by hand, change how often a node reports, and trigger each scenario:
                    </p>
                    <a href="assets/images/forestguard/panel-simulator.webp" target="_blank" rel="noopener"><img src="assets/images/forestguard/panel-simulator.webp" width="1600" height="903" loading="lazy"
                        alt="Control and simulator tab: buttons for the signal tower relays, a reading interval slider, and a list of scenarios such as high risk, confirmed fire, tampering and fallen node"></a>
                    <p>
                    Several things changed on the way from paper to hardware:
                    </p>
                    <ul>
                        <li><strong>Wind</strong> comes from Open-Meteo instead of AEMET: no API key, and one request covers the coordinates of every node.</li>
                        <li><strong>Risk index</strong>: our original weights added up to 0.90. They now add up to 1, and leaving high risk takes three calm readings in a row, so the red light does not flicker.</li>
                        <li><strong>Fallen or just shaken?</strong> The BME680 also measures pressure, so a vibration with no change in height counts as tampering, while a sudden drop of a few metres latches a "fallen" state until someone checks the node.</li>
                        <li><strong>Spread cone</strong>: once a fire is confirmed, the map draws a cone following the local wind, and any node it reaches starts reporting every 30 seconds.</li>
                    </ul>
                    <p>
                    All seven of our end-to-end tests pass, from normal flow to a confirmed fire and a lost USB link. One caveat: per-node encryption of the radio link is implemented, but was switched off for the demo.
                    </p>
                `
            },
            {
                title: "ForestGuard: The Access Point That Crashed When Asked",
                date: "2026-12-09",
                body: `
                    <p>
                    The base station was meant to serve its panel over its own Wi-Fi network. Instead, the mini PC's Intel card (Wireless-AC 3165) crashed its firmware and restarted about every 15 seconds, kicking everyone off. At the university we logged 50 crashes in 24 minutes.
                    </p>
                    <p>
                    It was not load: it happened with no clients connected. Changing channel, hiding the SSID, and disabling IPv6, power saving and Bluetooth coexistence made no difference. What did was which devices were nearby:
                    </p>
                    <ul>
                        <li>With a phone, a tablet and a laptop that knew the network nearby: <strong>38 crashes in 11 minutes</strong>.</li>
                        <li>With Wi-Fi off on the phone and tablet, and the network forgotten on the laptop: <strong>none in almost 8 minutes</strong>.</li>
                    </ul>
                    <p>
                    Devices that remember a hidden network ask for it by name every time they scan, and a single reply to one of those probes was enough to bring the firmware down. Joining failed for the same reason.
                    </p>
                    <p>
                    So the access point is off, and you reach the panel with an Ethernet cable: the base station hands out an address over DHCP and that is it. If we want Wi-Fi back, the plan is a USB adapter with proper access point support.
                    </p>
                `
            },
            {
                title: "ForestGuard: System Specified",
                date: "2026-10-23",
                body: `
                    <p>
                    As a team of four, we have finished the specification of <strong>ForestGuard</strong>, an early-warning system for forest fires. Towers, patrols and satellites only see a fire once the smoke clears the canopy; the idea here is to catch it under the trees, in its first minutes, and to flag dangerous conditions before there is a fire at all.
                    </p>
                    <ul>
                        <li><strong>Sensor node</strong>: an ESP32 in an IP65 box on a tree trunk, with a BME680 (temperature, humidity, combustion gases), a capacitive soil moisture probe for fuel dryness, and a vibration sensor that wakes it if someone tampers with it or the tree falls. It spends almost all its time in Deep Sleep, runs on an 18650 cell and a small solar panel, and covers a 60 m radius (about 1.13 ha).</li>
                        <li><strong>Link</strong>: ESP-NOW in Long Range mode, encrypted, straight to the base station. No router, no LoRa module, no mobile coverage needed.</li>
                        <li><strong>Base station</strong>: an ESP32 receiver over USB to a small PC running the MQTT broker, Node-RED context rules and a map dashboard, plus a 24 V industrial signal tower (green, red, buzzer) driven through relays.</li>
                    </ul>
                    <p>
                    The server fuses node readings with wind data from the AEMET API into a risk index based on the "30-30-30" rule, and the nodes adapt to it: a reading every 5 minutes normally, every minute under high risk, every 30 seconds on suspicion of fire. A fire is confirmed after two consecutive suspicious readings (gas resistance dropping well below its baseline together with a temperature spike), and if a node loses its link it will sound its own buzzer anyway.
                    </p>
                    <p>
                    Each detector node comes in under 60 € at retail prices. Next up: building the two-node prototype.
                    </p>
                `
            },
            {
                title: "Mobile Compute Node: Setting Objectives",
                date: "2026-01-11",
                body: `
                    <p>
                    The primary goal of this project is to design and implement a portable computing platform that can be easily deployed in field operations and remote locations. This node should be capable of handling various computational tasks while being resilient to environmental challenges.
                    The compute node consists of a gutted all-in-one (more info to come). It has a battery pack, a SATA SSD and the on/off and reset buttons. The board itself has a 32GB eMMC module, a WiFi card, 4GB of RAM and a Gigabit RJ45 daughter board.
                    Right now I have configured it so it is SSH accessible via WiFi (the wifi card functions as an AP) and Ethernet. The Ethernet can be set to client or server mode, in the latter it becomes the DHCP server, more functionality to come.
                    </p>
                `
            }
        ]
    }
];
