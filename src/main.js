
import "./style.css";

import { Llistat } from "./components/Llistat.js";
import { obtenirIncidencies } from "./services/incidenciesService.js";

const app = document.querySelector("#app");

function render() {
    app.innerHTML = Llistat({
        incidencies: obtenirIncidencies()
    });
}

render();
