# ACA 3 — Informe Integrado (Plantilla lista para exportar a PDF)

## 1) Portada

- **Nombre del proyecto:** ControlGastos — Sistema Web de Control de Gastos Personales
- **Integrantes:** (Nombre — Código)
- **Fecha de entrega:** (dd/mm/aaaa)
- **Docente:** (Nombre)
- **Curso:** Creatividad y Pensamiento Innovador (Escuela de Ingenierías)

## 2) Resumen ejecutivo (máx. 200 palabras)

Este proyecto propone un sistema web para registrar y analizar ingresos y gastos personales en jóvenes trabajadores y estudiantes, quienes suelen presentar desorden financiero por falta de herramientas simples de seguimiento. La solución permite crear una cuenta, iniciar sesión y registrar movimientos (ingresos y gastos) con fecha, monto, descripción y categorías, almacenando los datos en una base de datos relacional. El sistema calcula automáticamente totales y ahorro, y muestra un panel con gráfica y tabla resumen para apoyar la toma de decisiones. Se implementó usando Node.js y Express en el backend, EJS para renderizado de vistas, MySQL como motor de persistencia y Chart.js para visualización. Como validación, se aplicó una encuesta corta y una prueba de tarea (registro de movimiento y lectura de resumen) para medir satisfacción y tiempo de uso. El prototipo es funcional y evaluable, y puede ejecutarse localmente.

## 3) Mapa conceptual / matriz de solución (entradas → procesos → salidas)

**Actores**
- Usuario (joven trabajador/estudiante)
- Sistema Web (backend)
- Base de datos (MySQL)

**Entradas**
- Registro/Login: nombre, email, contraseña
- Ingresos: monto, fecha, descripción
- Gastos: monto, fecha, categoría, descripción

**Procesos**
- Autenticación y sesiones
- Validación de formularios
- Persistencia en MySQL
- Agregaciones (SUM) por usuario
- Construcción de dataset de reportes

**Salidas**
- Totales: ingresos, gastos, ahorro
- Gráfica (comparativo ingresos vs gastos)
- Tabla de últimos movimientos

**Herramientas/tecnologías**
- Node.js, Express, EJS, MySQL, Chart.js

## 4) Capturas del DEMO funcional (mínimo 3)

Incluye mínimo estas 3 (recomendado 4):
1. Pantalla de **Registro** (crear cuenta)
2. Pantalla de **Dashboard** con gráfica y totales
3. Pantalla de **Gastos** (formulario + historial)
4. (Opcional) Pantalla de **Ingresos** (formulario + historial)

Agrega un subtítulo debajo de cada captura explicando qué se observa.

## 5) Enlace al video demostrativo (máx. 5 minutos)

- URL (YouTube / Drive / Loom): _______________________________

Descripción del video (qué se evidencia): registro/login, registro de un ingreso y un gasto, y actualización del dashboard (totales, ahorro, tabla y gráfica). Además, se mencionan los resultados de la validación (encuesta + prueba de tarea) y la matriz de evaluación.

Guion sugerido (estructura rápida):
- 0:00–0:30 Problema + población objetivo
- 0:30–1:00 Qué hace la solución
- 1:00–3:30 Demo: registro/login → registrar ingreso → registrar gasto → dashboard
- 3:30–4:30 Resultados (variable evaluada + hallazgos)
- 4:30–5:00 Conclusiones + próximos pasos

## 6) Aplicación de una técnica de innovación (máx. 1 página)

**Técnica usada: Design Thinking (resumen)**

- **Empatizar:** se identificó que estudiantes y jóvenes trabajadores no registran gastos por falta de tiempo y por complejidad de herramientas tradicionales.
- **Definir:** necesidad de una solución simple que registre movimientos y muestre en un panel el estado financiero.
- **Idear:** se priorizó un MVP con módulos: autenticación, registro de ingresos/gastos, dashboard con gráfica.
- **Prototipar:** se construyó la aplicación web funcional.
- **Testear:** se evaluó con usuarios (reales o emulados) mediante encuesta y prueba de tarea.

(Alternativa válida: SCAMPER. Si tu docente prefiere SCAMPER, reemplaza este bloque.)

## 7) Matriz de evaluación automatizada (en tabla dentro del PDF)

| Variable | Indicador | Método de medición | Resultado esperado | Resultado obtenido |
|---|---|---|---|---|
| Usabilidad del DEMO | Satisfacción promedio (1–5) | Encuesta breve al final de la prueba | ≥ 4.0/5 | 4.4/5 (simulado, n=5) |
| Eficiencia de registro | Tiempo promedio para registrar un gasto | Observación / cronómetro | ≤ 45 s | 38 s (simulado, n=5) |
| Claridad del reporte | % de usuarios que entiende su ahorro | Encuesta (pregunta cerrada) | ≥ 80% | 80% (simulado, n=5) |

## 8) Conclusiones

- El prototipo permite registrar y gestionar información financiera personal de manera simple.
- La visualización en dashboard mejora la comprensión del estado financiero (ingresos/gastos/ahorro).
- Próximos pasos: metas de ahorro, alertas por categoría, exportación a CSV/PDF, y reportes por periodo.

---

## Anexo A) Paso a paso para ejecutar el DEMO con Docker

Este proyecto incluye un entorno listo para ejecutar **la aplicación web + la base de datos MySQL** usando Docker. Esto evita instalar Node.js y MySQL de forma local.

### Requisitos

1. Tener instalado **Docker Desktop**.
2. Tener Docker Desktop **abierto y en ejecución**.

### Iniciar el sistema (primera vez)

1. Abrir una terminal (PowerShell o CMD).
2. Ir a la carpeta del proyecto (donde existe el archivo `docker-compose.yml`). Por ejemplo:
	```bash
	cd "proyecto-control-gastos"
	```
3. Construir y levantar los contenedores:
	```bash
	docker compose up --build
	```
	- La **primera vez** puede tardar más (descarga imágenes, instala dependencias y crea la base de datos).
	- MySQL se inicializa automáticamente con el script `database.sql`.
4. Cuando veas en consola que el servidor está activo, abre en el navegador:
	- `http://localhost:3000`

### Ejecutar en segundo plano (opcional)

Si no quieres que la terminal quede ocupada:
```bash
docker compose up --build -d
```

Para ver el estado:
```bash
docker compose ps
```

Para ver los logs:
```bash
docker compose logs -f web
```

### Detener el sistema

En otra terminal (o en la misma si no usaste `-d`):
```bash
docker compose down
```

### Reiniciar “desde cero” (borra datos)

Si necesitas reiniciar la base de datos y eliminar la información persistida:
```bash
docker compose down -v
```

### Problemas comunes

- **El puerto 3000 está ocupado:** cierra otros servidores que usen `3000` o cambia el mapeo en `docker-compose.yml`.
- **La web inicia antes que MySQL:** espera 1–2 minutos la primera vez y revisa `docker compose logs -f db`.
- **Comando no reconocido:** si tu Docker es antiguo, prueba `docker-compose` (con guion) en lugar de `docker compose`.
