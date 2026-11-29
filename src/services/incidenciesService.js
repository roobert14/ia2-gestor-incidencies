const CLAU_LOCAL = "gestor-incidencies";

const DADES_MOSTRA = [
    { id: "inc-1", titol: "Ordinador no arrenca", descripcio: "L'ordinador de recepció no encén.", estat: "obert", prioritat: "alta", dataCreacio: "2025-09-20", assignat: "Joan García" },
    { id: "inc-2", titol: "Problema amb impressora", descripcio: "No imprimeix documents PDF.", estat: "en procés", prioritat: "mitjana", dataCreacio: "2025-09-21", assignat: "Maria López" },
    { id: "inc-3", titol: "Actualització de software", descripcio: "Cal actualitzar l'antivirus.", estat: "en procés", prioritat: "baixa", dataCreacio: "2025-09-22", assignat: "Pere Martínez" },
    { id: "inc-4", titol: "Canvi de monitor", descripcio: "El monitor mostra línies estranyes.", estat: "obert", prioritat: "mitjana", dataCreacio: "2025-09-23", assignat: "Anna Torres" },
    { id: "inc-5", titol: "Recuperació de fitxers", descripcio: "S'han esborrat fitxers importants.", estat: "tancat", prioritat: "alta", dataCreacio: "2025-09-23", assignat: "Carlos Ruiz" },
];


let errorPersistencia = "";
let lecturaCorrecta = true;


function dadesValides(dades) {
    if (!Array.isArray(dades)) {
        return false;
    }

    const ids = [];

    for (const incidencia of dades) {
        if (
            !incidencia ||
            typeof incidencia.id !== "string" ||
            typeof incidencia.titol !== "string" ||
            typeof incidencia.descripcio !== "string" ||
            typeof incidencia.estat !== "string" ||
            typeof incidencia.prioritat !== "string" ||
            typeof incidencia.dataCreacio !== "string" ||
            typeof incidencia.assignat !== "string"
        ) {
            return false;
        }

        if (incidencia.id.trim() === "") {
            return false;
        }

        if (!["obert", "en procés", "tancat"].includes(incidencia.estat)) {
            return false;
        }

        if (!["baixa", "mitjana", "alta"].includes(incidencia.prioritat)) {
            return false;
        }

        if (ids.includes(incidencia.id)) {
            return false;
        }

        ids.push(incidencia.id);
    }

    return true;
}


function carregarIncidencies() {
    let dadesGuardades;

    try {
        dadesGuardades = localStorage.getItem(CLAU_LOCAL);
    } catch (error) {
        errorPersistencia = "No s'han pogut llegir les dades guardades.";
        lecturaCorrecta = false;
        return [];
    }


    if (dadesGuardades === null) {
        try {
            localStorage.setItem(CLAU_LOCAL, JSON.stringify(DADES_MOSTRA));
        } catch (error) {
            errorPersistencia = "No s'han pogut guardar les dades inicials.";
        }

        return DADES_MOSTRA;
    }


    let dades;

    try {
        dades = JSON.parse(dadesGuardades);
    } catch (error) {
        errorPersistencia = "Les dades guardades tenen un format JSON incorrecte.";
        lecturaCorrecta = false;
        return [];
    }


    if (!dadesValides(dades)) {
        errorPersistencia = "Les dades guardades no són vàlides.";
        lecturaCorrecta = false;
        return [];
    }

    return dades;
}


function guardarIncidencies() {
    if (!lecturaCorrecta) {
        return false;
    }

    try {
        localStorage.setItem(CLAU_LOCAL, JSON.stringify(incidencies));
        errorPersistencia = "";
        return true;
    } catch (error) {
        errorPersistencia = "No s'han pogut desar les incidències.";
        return false;
    }
}


export function obtenirErrorPersistencia() {
    return errorPersistencia;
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

    if (!guardarIncidencies()) {
        incidencies.pop();
        return null;
    }

    return nuevaIncidencia;
}


export function editarIncidencia(id, datos) {
    const incidencia = incidencies.find(function(incidencia) {
        return incidencia.id === id;
    });

    if (!incidencia) {
        return null;
    }

    const anterior = { ...incidencia };

    incidencia.titol = datos.titol;
    incidencia.descripcio = datos.descripcio;
    incidencia.estat = datos.estat;
    incidencia.prioritat = datos.prioritat;
    incidencia.assignat = datos.assignat;

    if (!guardarIncidencies()) {
        Object.assign(incidencia, anterior);
        return null;
    }

    return incidencia;
}


export function eliminarIncidencia(id) {
    const indice = incidencies.findIndex(function(incidencia) {
        return incidencia.id === id;
    });

    if (indice === -1) {
        return false;
    }

    const eliminada = incidencies.splice(indice, 1)[0];

    if (!guardarIncidencies()) {
        incidencies.splice(indice, 0, eliminada);
        return false;
    }

    return true;
}
