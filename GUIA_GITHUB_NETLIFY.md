# A24 — Cine distinto

Proyecto académico de diseño web. Se conserva el CSS propio; la portada incorpora bxSlider con jQuery y `pages/peliculas.html` utiliza Bootstrap 5.3.

## Estructura
- `index.html`: portada.
- `pages/peliculas.html`: catálogo responsive con Bootstrap 5.3, tres cards, tabla y botones.
- `pages/contacto.html`: formulario de reservas, tabla y mapa.
- `css/estilos.css`: estilos compartidos originales.
- `css/jquery-slider.css`: apariencia del carrusel de la portada.
- `css/bootstrap-a24.css`: ajustes visuales de Bootstrap, cargados solo en películas.
- `js/jquery-plugin.js`: inicialización de bxSlider dentro de `$(document).ready()`.
- `media/`: imágenes, favicon y video.

## Importante: cómo conseguir commits reales en las dos ramas
Para que GitHub muestre trabajo real en las ramas, no subas primero esta versión final completa a `main` y luego crees ramas vacías. Haz el flujo de abajo usando el ZIP original que enviaste como versión inicial y este ZIP actualizado como fuente de los archivos nuevos.

### 1. Crear el repositorio base
1. Extrae el ZIP original `4597_Gonzales_Vargas.zip.zip`.
2. Abre la carpeta original `A24_Proyecto_Web` en VS Code.
3. Crea un repositorio público en GitHub llamado `A24-Proyecto-Web`, sin README ni .gitignore.
4. Abre la terminal de VS Code dentro de la carpeta original y ejecuta:

```bash
git config --global user.name "TU_NOMBRE_DE_GITHUB"
git config --global user.email "TU_CORREO_DE_GITHUB"
git init
git add .
git commit -m "Crear estructura inicial del sitio A24"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/A24-Proyecto-Web.git
git push -u origin main
```

### 2. Rama de portada
1. Extrae el ZIP actualizado en otra carpeta.
2. En la terminal del proyecto original, ejecuta:

```bash
git switch -c portada
```

3. Desde la carpeta actualizada, copia estos archivos a la carpeta original, reemplazándolos o agregándolos:
   - `index.html`
   - `css/jquery-slider.css`
   - `js/jquery-plugin.js`
4. Copia también `.gitignore` y `GUIA_GITHUB_NETLIFY.md` a la carpeta original si todavía no están.
5. Ejecuta:

```bash
git add index.html css/jquery-slider.css js/jquery-plugin.js .gitignore GUIA_GITHUB_NETLIFY.md
git commit -m "Agregar carrusel bxSlider a la portada"
git push -u origin portada
```

### 3. Rama de películas
Vuelve a la versión principal y crea la segunda rama:

```bash
git switch main
git switch -c peliculas
```

Desde la carpeta actualizada, copia a la carpeta original:
- `pages/peliculas.html`
- `pages/contacto.html`
- `css/bootstrap-a24.css`

Luego ejecuta:

```bash
git add pages/peliculas.html pages/contacto.html css/bootstrap-a24.css
git commit -m "Integrar Bootstrap en el catálogo de películas"
git push -u origin peliculas
```

### 4. Unir las ramas en main

```bash
git switch main
git pull origin main
git merge --no-ff portada
git merge --no-ff peliculas
git push origin main
```

Al terminar, `main` debe contener el sitio actualizado y GitHub debe mostrar las ramas `portada` y `peliculas` con commits propios.

## Publicación en Netlify
1. Inicia sesión en Netlify con GitHub.
2. Selecciona **Add new site → Import an existing project → GitHub**.
3. Elige `A24-Proyecto-Web` y la rama `main`.
4. Deja el comando de build vacío y el directorio de publicación como `/` (o `.` si esa es la opción que muestra Netlify).
5. Publica. Los siguientes pushes a `main` actualizarán el sitio automáticamente.

## Notas
- Bootstrap 5.3 se carga solo en `pages/peliculas.html`.
- jQuery se carga antes que bxSlider; el plugin se inicializa desde `js/jquery-plugin.js`.
- Los horarios y precios de la página de reservas son datos ficticios para el ejercicio.
- Las imágenes se guardan dentro de `media/`; las rutas HTML ya están ajustadas para esa carpeta.
<<<<<<< HEAD
## Registro de desarrollo

## Registro de desarrollo
=======
## Registro de Bootstrap

Se preparó la rama bootstrap para desarrollar y organizar los componentes visuales responsivos del sitio web A24 utilizando Bootstrap 5.3.
## Registro de Bootstrap

Se preparó la rama bootstrap para desarrollar y organizar los componentes visuales responsivos del sitio web A24 utilizando Bootstrap 5.3.
>>>>>>> bootstrap
