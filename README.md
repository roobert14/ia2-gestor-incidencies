# Gestor d'incidències

Projecte IA2 de DAW: aplicació SPA creada amb JavaScript i Vite.

## E01 - Model, mòduls i llistat

### Funcionalitats

- Servei inicial d'incidències en memòria.
- Llistat de les incidències en una taula.
- Mostra cinc incidències inicials.
- Missatge quan no hi ha incidències.
- Escapat de text HTML.

### Estructura

- `src/main.js`: inici i renderització de l'aplicació.
- `src/components/Llistat.js`: component de la taula.
- `src/services/incidenciesService.js`: dades inicials.
- `src/utils.js`: funció per escapar HTML.

### Comprovacions

- Visualització de les cinc incidències.
- Comprovació del llistat buit.
- Comprovació de text amb etiquetes HTML.

### Estat

E01 en desenvolupament.



## E02 - Navegació i vista de detall

### Funcionalitats

- Navegació mitjançant rutes hash.
- Vista de llistat d'incidències.
- Vista de detall d'una incidència.
- Consulta de les dades mitjançant el seu ID.
- Missatge quan una incidència no existeix.
- Missatge quan una ruta no és vàlida.
- Enllaç per tornar al llistat.

### Fitxers modificats

- `src/main.js`: renderització i detecció de canvis de ruta.
- `src/router.js`: gestió de les rutes.
- `src/components/Llistat.js`: enllaç per consultar el detall.
- `src/components/Detall.js`: informació completa de la incidència.
- `src/services/incidenciesService.js`: cerca d'incidències per ID.

### Comprovacions

- Navegació del llistat al detall.
- Retorn del detall al llistat.
- Consulta d'una incidència inexistent.
- Comprovació d'una ruta desconeguda.
- Navegació amb Enrere i Endavant.
- Accés directe a una ruta de detall.

### Estat

E02 - Navegació i vista de detall implementada.
