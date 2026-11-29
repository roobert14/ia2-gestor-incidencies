const DADES_MOSTRA = [
    { id: "inc-1", titol: "Ordinador no arrenca", descripcio: "L'ordinador de recepció no encén.", estat: "obert", prioritat: "alta", dataCreacio: "2025-09-20", assignat: "Joan García" },
    { id: "inc-2", titol: "Problema amb impressora", descripcio: "No imprimeix documents PDF.", estat: "en procés", prioritat: "mitjana", dataCreacio: "2025-09-21", assignat: "Maria López" },
    { id: "inc-3", titol: "Actualització de software", descripcio: "Cal actualitzar l'antivirus.", estat: "en procés", prioritat: "baixa", dataCreacio: "2025-09-22", assignat: "Pere Martínez" },
    { id: "inc-4", titol: "Canvi de monitor", descripcio: "El monitor mostra línies estranyes.", estat: "obert", prioritat: "mitjana", dataCreacio: "2025-09-23", assignat: "Anna Torres" },
    { id: "inc-5", titol: "Recuperació de fitxers", descripcio: "S'han esborrat fitxers importants.", estat: "tancat", prioritat: "alta", dataCreacio: "2025-09-23", assignat: "Carlos Ruiz" },
];


const CLAU_LOCAL = "gestor-incidencies";


function carregarIncidencies() {
    const dadesGuardades = localStorage.getItem(CLAU_LOCAL);

    if (dadesGuardades === null) {
        localStorage.setItem(CLAU_LOCAL, JSON.stringify(DADES_MOSTRA));
        return DADES_MOSTRA;
    }

    const dades = JSON.parse(dadesGuardades);

    if (!Array.isArray(dades)) {
        throw new Error("Les dades desades no són vàlides.");
    }

    return dades;
}


function guardarIncidencies() {
    localStorage.setItem(CLAU_LOCAL, JSON.stringify(incidencies));
}

let incidencies = carregarIncidencies();


export function obtenirIncidencies() {
    return incidencies;
}


export function obtenirIncidencia(id) {
    return incidencies.find(function(incidencia) {
        return incidencia.id === id;
    });
}

export function crearIncidencia(datos) {
    const nuevaIncidencia = {
        id: crypto.randomUUID(),
        titol: datos.titol,
        descripcio: datos.descripcio,
        estat: datos.estat,
        prioritat: datos.prioritat,
        dataCreacio: new Date().toISOString().slice(0, 10),
        assignat: datos.assignat
    };

    incidencies.push(nuevaIncidencia);
    guardarIncidencies();

    return nuevaIncidencia;
}


export function editarIncidencia(id, datos) {
    const incidencia = incidencies.find(function(incidencia) {
        return incidencia.id === id;
    });

    if (!incidencia) {
        return null;
    }

    incidencia.titol = datos.titol;
    incidencia.descripcio = datos.descripcio;
    incidencia.estat = datos.estat;
    incidencia.prioritat = datos.prioritat;
    incidencia.assignat = datos.assignat;

    guardarIncidencies();
    return incidencia;
}


export function eliminarIncidencia(id) {
    const indice = incidencies.findIndex(function(incidencia) {
        return incidencia.id === id;
    });

    if (indice === -1) {
        return false;
    }

    incidencies.splice(indice, 1);
    guardarIncidencies();

    return true;
}

