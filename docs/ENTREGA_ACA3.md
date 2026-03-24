# Checklist rápido — Entrega ACA 3

## 1) DEMO funcional
- El servidor corre con `npm start`.
- Flujo mínimo que debes mostrar:
  - Registro/Login
  - Registrar ingreso
  - Registrar gasto
  - Dashboard con gráfica + tabla

## 2) Capturas (mínimo 3)
Sugeridas:
- Registro/Login
- Gastos (formulario + historial)
- Dashboard (totales + gráfica)

## 3) Video (máx. 5 min)
- Usa el guion en `docs/video_guion.md`.
- Sube a YouTube/Drive/Loom y copia el enlace.

## 4) Informe único en PDF
Opción A (rápida):
- Abre `docs/ACA3_informe_integrado.html` en tu navegador.
- Completa los campos (nombres, link de video, resultados obtenidos).
- Ctrl+P → Guardar como PDF.

Opción B (si prefieres editar texto):
- Usa `docs/ACA3_informe_integrado.md` en Word/Docs.
- Exporta a PDF.

## 5) Matriz de evaluación
- Está en `docs/matriz_evaluacion.csv` (puedes copiar la tabla al PDF).

## 6) Entrega del proyecto (para que el docente lo ejecute)

### Qué enviar (recomendado)

En una carpeta o archivo .zip:
- La carpeta completa `proyecto-control-gastos/` (sin `node_modules/` si existe).
- El PDF final del informe (exportado desde `docs/ACA3_informe_integrado.html` o `docs/ACA3_informe_integrado.md`).
- El enlace del video (en el mismo PDF y/o en un `.txt`).

### Opción A — El docente lo ejecuta con Docker (la más fácil)

Requisitos del docente:
- Docker Desktop instalado (Windows/Mac) y en ejecución.

Pasos:
1. Descomprimir el `.zip`.
2. Abrir una terminal dentro de la carpeta `proyecto-control-gastos` (donde está `docker-compose.yml`).
3. Ejecutar:
  ```bash
  docker compose up --build
  ```
4. Esperar 1–2 minutos la primera vez (MySQL crea la BD e importa `database.sql`).
5. Abrir en el navegador: `http://localhost:3000`.

Para detener:
```bash
docker compose down
```

Para reiniciar “desde cero” (borra datos):
```bash
docker compose down -v
```

Si `docker compose` no funciona, probar:
```bash
docker-compose up --build
```

### Opción B — Enviar por GitHub/Drive

- **Drive/OneDrive (zip):** subir el `.zip` y compartir el enlace con permisos.
- **GitHub:** subir el repo y compartir el enlace; el docente clona y ejecuta los mismos comandos Docker.

### Cómo crear el .zip en Windows (PowerShell)

1. Ubícate en la carpeta que contiene `proyecto-control-gastos/`.
2. (Opcional) Si existe `node_modules/`, elimínala para que el `.zip` pese menos:
  ```powershell
  Remove-Item -Recurse -Force .\proyecto-control-gastos\node_modules
  ```
3. Crear el comprimido:
  ```powershell
  Compress-Archive -Path .\proyecto-control-gastos -DestinationPath .\ControlGastos_ACA3.zip -Force
  ```

Sugerencia de nombre del archivo:
- `ControlGastos_ACA3_<Apellido1>_<Apellido2>.zip`
