# ACA 1 — Problema, investigación y objetivos (Plantilla diligenciada)

## 1) Descripción de un problema real

En el entorno de jóvenes trabajadores y estudiantes es común que exista **desorden financiero** por falta de registro y análisis de ingresos y gastos. Esto genera:

- Dificultad para saber cuánto dinero queda disponible al final del mes.
- Decisiones de compra impulsivas por no visualizar el impacto real.
- Falta de control sobre gastos “hormiga” (transporte, domicilios, antojos, suscripciones).
- Ausencia de hábitos de presupuesto (planificación) y seguimiento.

**Necesidad (población real):** contar con una solución sencilla que permita **registrar**, **clasificar** y **visualizar** la información financiera personal para tomar mejores decisiones.

**Materia prima (información):** registros de ingresos y egresos (monto, fecha, categoría, descripción) asociados a cada usuario.

**Acción principal a realizar:** capturar y procesar los datos para producir reportes claros (resumen de ingresos, gastos y ahorro).

**Herramientas tentativas:** aplicación web (Node.js + Express + EJS), base de datos relacional (MySQL), visualizaciones (Chart.js), autenticación y sesiones.

## 2) Población objetivo

**Población objetivo principal:** jóvenes trabajadores y estudiantes (aprox. 18–30 años) en zonas urbanas y periurbanas que reciben ingresos periódicos (salario, auxilios, becas, comisiones) y realizan gastos frecuentes.

**Características cuantitativas (ejemplos para completar con tu contexto):**
- Rango de edad: 18–30
- Frecuencia de ingresos: semanal / quincenal / mensual
- Tipo de gastos: transporte, alimentación, arriendo, ocio, estudios

**Características cualitativas:**
- Uso frecuente de celular y web.
- Necesidad de control rápido (poco tiempo para llevar Excel).
- Sensibles a recordatorios visuales/indicadores simples.

## 3) Pregunta de investigación

¿Cómo puede una aplicación web de control financiero personal, dirigida a jóvenes trabajadores y estudiantes, **mejorar la gestión y procesamiento de la información** de ingresos y gastos, permitiendo generar reportes claros para apoyar la toma de decisiones y promover hábitos de ahorro?

## 4) Hipótesis

Si se implementa un sistema web con:
- Registro de usuarios y sesiones,
- Registro estructurado de ingresos y gastos,
- Clasificación por categorías,
- Cálculo automático de totales y ahorro,
- Visualización de resultados (gráficas y tabla resumen),

entonces los usuarios podrán **reducir la incertidumbre** sobre su estado financiero, registrar movimientos de manera más rápida que con métodos manuales, e identificar patrones de gasto para tomar decisiones informadas.


**Aplicación de cursos/herramientas (ejemplos):**
- Bases de datos: modelo relacional (usuarios, ingresos, gastos), SQL.
- Programación web: Express, rutas, controladores, vistas.
- Seguridad: hash de contraseña (bcrypt), sesiones.
- Ingeniería de software: requerimientos, pruebas básicas, modularidad.

## 5) Objetivo general

Diseñar e implementar una aplicación web para el control de gastos personales, **para** mejorar la gestión de la información financiera de jóvenes trabajadores y estudiantes, **mediante** el registro estructurado de ingresos y gastos y la generación de reportes (resumen, ahorro y visualización gráfica) usando tecnologías web y base de datos.

## 6) Objetivos específicos

1. Levantar y organizar requerimientos funcionales del sistema, **para** definir las necesidades de información, **mediante** la identificación de campos, flujos y reglas de validación.
2. Diseñar el modelo de datos relacional, **para** asegurar integridad y trazabilidad por usuario, **mediante** tablas y relaciones (usuarios, ingresos, gastos).
3. Implementar el módulo de autenticación, **para** controlar el acceso y proteger datos, **mediante** registro, login y sesiones.
4. Implementar el módulo de registro de ingresos, **para** capturar entradas económicas, **mediante** formularios y persistencia en MySQL.
5. Implementar el módulo de registro de gastos con categorías, **para** clasificar egresos y facilitar análisis, **mediante** validaciones y almacenamiento en MySQL.
6. Implementar el dashboard con reportes, **para** visualizar totales y ahorro, **mediante** agregaciones SQL y gráficos.
