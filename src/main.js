import "./style.css";
import { vistaSegonsRuta } from "./router.js";

const app = document.querySelector("#app");

function render() {
    app.innerHTML = vistaSegonsRuta();
}

window.addEventListener("hashchange", render);

render();
