// BASE DE DATOS ECOLÓGICA DE LAS 45 ESPECIES REGISTRADAS EN LA FINCA
const speciesDb = [
    // AVES (23 especies)
    { name: "Colirrojo tizón", scientific: "Phoenicurus ochruros", category: "ave", status: "LESRPE", obs: "Habitante común en zonas de roca y edificaciones rústicas de la dehesa." },
    { name: "Pinzón común", scientific: "Fringilla coelebs", category: "ave", status: "Preocupación Menor", obs: "Frecuente en dehesas aclaradas y zonas arboladas densas de la finca." },
    { name: "Abubilla", scientific: "Upupa epops", category: "ave", status: "LESRPE", obs: "Estival nidificante. Controla invertebrados en el suelo de pastizal." },
    { name: "Abejaruco europeo", scientific: "Merops apiaster", category: "ave", status: "LESRPE", obs: "Estival de gran belleza. Nidifica en taludes de arena y áreas riparias." },
    { name: "Rabilargo ibérico", scientific: "Cyanopica cooki", category: "ave", status: "Preocupación Menor", obs: "Endemismo ibérico gregario, sumamente característico de la dehesa." },
    { name: "Mosquitero común", scientific: "Phylloscopus collybita", category: "ave", status: "LESRPE", obs: "Invernante muy activo en las copas de encinas buscando insectos menores." },
    { name: "Curruca cabecinegra", scientific: "Curruca melanocephala", category: "ave", status: "LESRPE", obs: "Especie residente asociada a zonas arbustivas densas de monte mediterráneo." },
    { name: "Creúsa ...", scientific: "Especie en proceso de determinación", category: "ave", status: "Datos Insuficientes", obs: "Avistamiento de campo o registro dudoso bajo estudio de confirmación científica." },
    { name: "Curruca capirotada", scientific: "Curruca atricapilla", category: "ave", status: "LESRPE", obs: "Presente de manera habitual en el denso sotobosque de la ribera fluvial." },
    { name: "Cogujada común", scientific: "Galerida cristata", category: "ave", status: "LESRPE", obs: "Especie típica de caminos rústicos y claros arcillosos." },
    { name: "Carbonero común", scientific: "Parus major", category: "ave", status: "LESRPE", obs: "Nidifica de forma activa en las cajas nido instaladas en los árboles." },
    { name: "Gorrión común", scientific: "Passer domesticus", category: "ave", status: "Preocupación Menor", obs: "Asociado a las antiguas construcciones de piedra seca de la reserva." },
    { name: "Oropéndola", scientific: "Oriolus oriolus", category: "ave", status: "LESRPE", obs: "Estival en las copas de chopos y sauces. Elevada dependencia de riberas sanas." },
    { name: "Tórtola europea", scientific: "Streptopelia turtur", category: "ave", status: "Vulnerable (Libro Rojo)", obs: "Especie prioritaria. Encuentra en el matorral denso un refugio para cría." },
    { name: "Alimoche común", scientific: "Neophron percnopterus", category: "ave", status: "Vulnerable (CEEA)", obs: "Campea de forma regular sobre las dehesas abiertas en busca de carroña." },
    { name: "Milano negro", scientific: "Milvus migrans", category: "ave", status: "LESRPE", obs: "Estival planeador en busca de carroña y pequeños reptiles." },
    { name: "Milano real", scientific: "Milvus milvus", category: "ave", status: "En Peligro de Extinción (CEEA)", obs: "Invernante de alto valor ecológico presente en llanos aclarados." },
    { name: "Buitre leonado", scientific: "Gyps fulvus", category: "ave", status: "LESRPE", obs: "Observaciones en vuelo de campeo desde las colonias de cortados rocosos." },
    { name: "Buitre negro", scientific: "Aegypius monachus", category: "ave", status: "Vulnerable (CEEA)", obs: "Campea frecuentemente sobre la finca. Símbolo de la conservación regional." },
    { name: "Busardo ratonero", scientific: "Buteo buteo", category: "ave", status: "LESRPE", obs: "Raptor residente muy activo en la linde del bosque mediterráneo." },
    { name: "Águila real", scientific: "Aquila chrysaetos", category: "ave", status: "LESRPE", obs: "Raptor supremo que sobrevuela ocasionalmente el norte de la reserva." },
    { name: "Águila culebrera", scientific: "Circaetus gallicus", category: "ave", status: "LESRPE", obs: "Estival. Gran cazadora de ofidios en pastizales de solana." },
    { name: "Cigüeña negra", scientific: "Ciconia nigra", category: "ave", status: "Vulnerable (CEEA)", obs: "Especie prioritaria de ribera. Se alimenta con sigilo en zonas fluviales tranquilas." },

    // ANFIBIOS (6 especies)
    { name: "Rana común", scientific: "Pelophylax perezi", category: "anfibio", status: "Preocupación Menor", obs: "Abundante en el curso del río y en las charcas de nueva creación." },
    { name: "Sapo corredor", scientific: "Epidalea calamita", category: "anfibio", status: "LESRPE", obs: "Se reproduce con alto éxito en los charcos temporales excavados en dehesa." },
    { name: "Ranita meridional", scientific: "Hyla meridionalis", category: "anfibio", status: "LESRPE", obs: "Asociada a vegetación arbustiva perimetral de microhumedales." },
    { name: "Tritón ibérico", scientific: "Lissotriton boscai", category: "anfibio", status: "LESRPE", obs: "Endemismo del cuadrante noroccidental peninsular. Requiere aguas limpias." },
    { name: "Sapillo pintojo ibérico", scientific: "Discoglossus galganoi", category: "anfibio", status: "LESRPE", obs: "Típico de medios acuáticos estacionales de poca profundidad." },
    { name: "Sapo común / de dehesa", scientific: "Bufo spinosus", category: "anfibio", status: "Preocupación Menor", obs: "Hábitos terrestres fuera de cría. Activo bajo piedras húmedas." },

    // REPTILES (4 especies)
    { name: "Lagartija colirroja", scientific: "Acanthodactylus erythrurus", category: "reptil", status: "LESRPE", obs: "Habita en pedregales y áreas arenosas soleadas de la finca." },
    { name: "Lagartija cenicienta", scientific: "Psammodromus hispanicus", category: "reptil", status: "LESRPE", obs: "Rápido movimiento entre el pastizal denso y matorral bajo de secano." },
    { name: "Culebra de cogulla ibérica", scientific: "Macroprotodon brevis", category: "reptil", status: "LESRPE", obs: "Pequeño ofidio de hábitos discretos y subterráneos bajo losas." },
    { name: "Culebra bastarda", scientific: "Malpolon monspessulanus", category: "reptil", status: "LESRPE", obs: "El mayor reptil censado. Control biológico muy eficaz sobre roedores." },

    // MAMÍFEROS (12 especies)
    { name: "Murciélago de herradura (spp)", scientific: "Rhinolophus spp.", category: "mamifero", status: "Vulnerable (CEEA) / LESRPE", obs: "Quiróptero cavernícola que utiliza la dehesa para capturas nocturnas." },
    { name: "Tejón común", scientific: "Meles meles", category: "mamifero", status: "Preocupación Menor", obs: "Presencia confirmada por huellas y tejoneras activas en laderas arcillosas." },
    { name: "Zorro común", scientific: "Vulpes vulpes", category: "mamifero", status: "Preocupación Menor", obs: "Mamífero carnívoro generalista presente en todo el territorio." },
    { name: "Garduña", scientific: "Martes foina", category: "mamifero", status: "Preocupación Menor", obs: "Mustélido forestal nocturno confirmado mediante cámaras de fototrampeo." },
    { name: "Meloncillo", scientific: "Herpestes ichneumon", category: "mamifero", status: "Preocupación Menor", obs: "Única mangosta europea. Activa de día entre matorrales cerrados." },
    { name: "Gineta", scientific: "Genetta genetta", category: "mamifero", status: "Preocupación Menor", obs: "Especie nocturna arborícola ágil. Hábitos alimentarios forestales." },
    { name: "Jabalí", scientific: "Sus scrofa", category: "mamifero", status: "Preocupación Menor", obs: "Estable en zonas densas de matorral. Remueve y oxigena suelos de ribera." },
    { name: "Gamo", scientific: "Dama dama", category: "mamifero", status: "No Amenazado", obs: "Presencia incidental o ejemplares de paso en la comarca del Alagón." },
    { name: "Murciélago común", scientific: "Pipistrellus pipistrellus", category: "mamifero", status: "LESRPE", obs: "Quiróptero de gran adaptabilidad, activo sobre las láminas de agua de charcas." },
    { name: "Musaraña spp.", scientific: "Crocidura spp. / Sorex spp.", category: "mamifero", status: "LESRPE", obs: "Pequeño insectívoro activo bajo la hojarasca del suelo forestal." },
    { name: "Ratón de campo spp.", scientific: "Apodemus sylvaticus / Mus spretus", category: "mamifero", status: "Preocupación Menor", obs: "Base alimentaria crítica para predadores terrestres y alados de la reserva." }
];

let activeFilterCategory = "all";

// RENDERIZADO INTERACTIVO DE FICHAS DE BIODIVERSIDAD
function renderSpeciesList(list) {
    const grid = document.getElementById('species-grid');
    grid.innerHTML = '';

    list.forEach(sp => {
        // Determinar estilo de color de conservación según tipo oficial de España
        let classColor = "status-lc";
        if (sp.status.includes("Peligro")) {
            classColor = "status-danger";
        } else if (sp.status.includes("Vulnerable")) {
            classColor = "status-vulnerable";
        } else if (sp.status.includes("LESRPE")) {
            classColor = "status-lesrpe";
        } else if (sp.status.includes("Insuficientes")) {
            classColor = "status-dd";
        }

        const card = document.createElement('div');
        card.className = "species-card";
        card.innerHTML = `
            <span class="sp-class">${sp.category}s</span>
            <h4 class="sp-name">${sp.name}</h4>
            <p class="sp-scientific">${sp.scientific}</p>
            <span class="sp-status ${classColor}">${sp.status}</span>
            <p class="sp-desc">${sp.obs}</p>
        `;
        grid.appendChild(card);
    });
}

// BUSCADOR EN TIEMPO REAL CON FILTRO SIMULTÁNEO
function searchAndFilterSpecies() {
    const searchVal = document.getElementById('species-search').value.toLowerCase();
    
    const filteredList = speciesDb.filter(sp => {
        const matchesCategory = (activeFilterCategory === 'all' || sp.category === activeFilterCategory);
        const matchesQuery = (sp.name.toLowerCase().includes(searchVal) || sp.scientific.toLowerCase().includes(searchVal));
        return matchesCategory && matchesQuery;
    });

    renderSpeciesList(filteredList);
}

// ACCIÓN DE LOS BOTONES FILTRADORES
function setCategoryFilter(category) {
    activeFilterCategory = category;

    // Actualizar estilo visual del botón activo
    const buttons = document.querySelectorAll('.filter-pill');
    buttons.forEach(btn => btn.classList.remove('active'));

    event.currentTarget.classList.add('active');

    searchAndFilterSpecies();
}

// SISTEMA DE NAVEGACIÓN SPA ENTRE SECCIONES (TABS)
function switchTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => content.classList.remove('active'));

    const targetContent = document.getElementById(tabId);
    if (targetContent) {
        targetContent.classList.add('active');
    }

    // Actualizar estados activos de los botones de escritorio
    const navBtns = document.querySelectorAll('.nav-btn');
    navBtns.forEach(btn => {
        if (btn.getAttribute('data-tab') === tabId) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    // Desplazar automáticamente hacia el inicio superior
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// CONTROL MENÚ MÓVIL DESPLEGABLE
const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
const mobileNav = document.getElementById('mobile-nav');

function toggleMobileMenu() {
    mobileNav.classList.toggle('hidden');
}

if (mobileMenuToggle && mobileNav) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
}

// AL CARGAR EL DOCUMENTO COMPLETAMENTE
document.addEventListener("DOMContentLoaded", function() {
    switchTab('inicio');
    renderSpeciesList(speciesDb);
    
    // Sincronizar el número exacto del contador de especies
    const speciesCounterElement = document.getElementById('counter-species');
    if (speciesCounterElement) {
        speciesCounterElement.innerText = speciesDb.length;
    }
});