# Sistema Web de Control de Gastos

Demo académico para jóvenes trabajadores y estudiantes que necesitan registrar ingresos, gastos y reportes dinámicos.

## Tecnologías
- Node.js + Express
- MySQL + mysql2 (pool de conexiones)
- EJS como motor de vistas
- HTML5, CSS3 y JavaScript vanilla (Chart.js para visualizaciones)
- Tailwind CSS (compilado con CLI)

## Instalación y ejecución
1. **Instalar Node.js** (v18+ recomendado):
   - Visite [https://nodejs.org](https://nodejs.org) y descargue el instalador LTS.
   - Ejecute el instalador, acepte los términos y mantenga la opción *Add to PATH* activada.
   - Verifique con `node -v` y `npm -v` desde PowerShell.
2. **Clonar o copiar el proyecto** en su máquina.
3. **Instalar dependencias** dentro de la carpeta `proyecto-control-gastos`:
   ```bash
   npm install
   ```
4. **Compilar los estilos Tailwind** (solo es necesario una vez, o ejecute `npm run dev:css` para modo watch):
   ```bash
   npm run build:css
   ```
5. **Configurar variables de entorno** creando un archivo `.env` a partir de `.env.example`:
   ```env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=su_password
   DB_NAME=control_gastos
   SESSION_SECRET=control-gastos-demo
   PORT=3000
   ```
6. **Crear la base de datos** en MySQL Workbench 8.0 CE:
   - Abra Workbench, conecte su instancia local.
   - Cree un nuevo *query tab* y ejecute el contenido del archivo `database.sql` (incluye `CREATE DATABASE control_gastos;`).
   - Verifique que las tablas `usuarios`, `ingresos` y `gastos` se creen correctamente.
7. **Levantar el servidor**:
   ```bash
   node app.js
   ```
   - También puede usar `npm run dev` si desea recarga automática con nodemon.
8. **Acceder a la aplicación** mediante `http://localhost:3000`.

## Ejecución para docentes (recomendado: Docker)

Si el docente no quiere instalar MySQL ni Node localmente, puede ejecutar todo con Docker (incluye MySQL y la carga automática de `database.sql`).

1. Instalar **Docker Desktop**.
2. Abrir Docker Desktop y esperar a que quede **en ejecución**.
3. Abrir una terminal (PowerShell / CMD) y ubicarse en la carpeta `proyecto-control-gastos` (donde está `docker-compose.yml`).
4. Ejecutar:
   ```bash
   docker compose up --build
   ```
   - La primera vez puede tardar más (descarga imágenes y crea la BD).
   - MySQL se inicializa automáticamente ejecutando `database.sql`.
5. Abrir la aplicación en: `http://localhost:3000`.

Opcional (modo segundo plano):
```bash
docker compose up --build -d
```

Ver contenedores:
```bash
docker compose ps
```

Ver logs de la app:
```bash
docker compose logs -f web
```

Si el puerto 3000 está ocupado, cierre otros servidores locales antes de ejecutar Docker.

Para detener:
```bash
docker compose down
```

Para reiniciar desde cero (borra datos):
```bash
docker compose down -v
```

Si tu Docker es antiguo y `docker compose` no funciona, prueba `docker-compose`.

## Estructura de carpetas
```
proyecto-control-gastos/
├── app.js
├── database.sql
├── db.js
├── controllers/
├── middleware/
├── public/
│   ├── css/
│   └── js/
├── src/
│   └── styles/
├── routes/
├── views/
└── README.md
```

El flujo Usuario → Formulario HTML → JS → Express → MySQL → Respuesta → Actualización Dashboard se encuentra implementado mediante formularios EJS, `public/js/dashboard.js`, controladores Express y consultas MySQL asincrónicas. Tailwind CSS se compila desde `src/styles/tailwind.css` hacia `public/css/styles.css` para mantener una UI coherente y utilitaria.
