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


## E03 - Formulari d'alta i edició

### Funcionalitats

- Formulari per crear incidències.
- Validació dels camps obligatoris.
- Comprovació dels estats i prioritats.
- Missatges d'error al formulari.
- Conservació de les dades escrites quan hi ha errors.
- Edició d'incidències existents.
- Reutilització del mateix formulari per crear i editar.
- Conservació de l'ID i la data de creació.
- Opció de cancel·lar.

### Fitxers modificats

- `src/components/Formulari.js`: formulari reutilitzable.
- `src/components/Detall.js`: enllaç d'edició.
- `src/router.js`: ruta d'alta i edició.
- `src/main.js`: validació i gestió dels formularis.
- `src/services/incidenciesService.js`: crear i editar incidències.
- `src/style.css`: estils de l'aplicació.

### Comprovacions

- Alta d'una incidència.
- Validació de camps buits i amb espais.
- Edició d'una incidència.
- Conservació de l'ID i la data.
- Cancel·lació sense modificar les dades.

### Estat

E03 - Formulari d'alta i edició implementat.


## E04 - Eliminació i filtre per estat

### Funcionalitats

- Eliminar incidències amb confirmació.
- Cancel·lar l'eliminació sense perdre dades.
- Filtrar incidències per estat.
- Mostrar totes les incidències.
- Mostrar missatge quan no hi ha incidències.
- Mostrar missatge quan el filtre no té resultats.

### Fitxers modificats

- `src/components/Llistat.js`: botó d'eliminació i filtre.
- `src/main.js`: gestió dels clics i del filtre.
- `src/router.js`: filtratge de les incidències.
- `src/services/incidenciesService.js`: eliminació per ID.

### Comprovacions

- Eliminar una incidència.
- Cancel·lar una eliminació.
- Filtrar per tots els estats.
- Editar una incidència que coincideix amb el filtre.
- Eliminar totes les incidències.
- Comprovar els missatges de resultats buits.

### Estat

E04 - Eliminació i filtre per estat implementats.


## E05 - Persistència i versió final

### Funcionalitats

- Persistència de les incidències amb localStorage.
- Recuperació de les dades en carregar l'aplicació.
- Desament automàtic després de crear, editar i eliminar.
- Conservació de la llista buida després d'eliminar totes les incidències.
- Validació de les dades recuperades.
- Control d'errors de lectura i escriptura.
- Control de JSON incorrecte.
- Missatges d'error quan no es poden llegir o desar les dades.
- Recuperació de les dades en memòria quan falla un desament.

### Fitxers modificats

- `src/services/incidenciesService.js`: lectura, validació i escriptura de localStorage.
- `src/main.js`: gestió dels errors de persistència.
- `src/style.css`: estils dels missatges d'error.

### Comprovacions

- Crear una incidència i recarregar la pàgina.
- Editar una incidència i comprovar que conserva els canvis.
- Eliminar una incidència i recarregar.
- Eliminar totes les incidències i comprovar que la llista continua buida.
- Recarregar directament una vista de detall.
- Comprovar les rutes amb Enrere i Endavant.
- Comprovar el comportament davant JSON incorrecte.
- Comprovar els errors de lectura i escriptura.
- Comprovar que no es dupliquen els esdeveniments.
- Executar `npm run build` i `npm run preview`.

### Estat

E05 - Persistència implementada. Versió final preparada per al lliurament.
