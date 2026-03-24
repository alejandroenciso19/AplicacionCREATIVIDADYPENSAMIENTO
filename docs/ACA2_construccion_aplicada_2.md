# ACTIVIDAD DE CONSTRUCCIÓN APLICADA 2 (ACA 2)

**Proyecto:** ControlGastos — Sistema web de control de gastos personales

**Integrantes:** (Nombre — Código)

**Curso:** Creatividad y Pensamiento Innovador (Escuela de Ingenierías)

**Fecha:** (dd/mm/aaaa)

> Nota: Este documento está alineado a tu **ACA 1** (problema: desorden financiero por falta de registro/análisis de ingresos y gastos en jóvenes trabajadores/estudiantes). Si tu docente te dejó retroalimentación específica para ajustar el ACA 1, pega aquí un bloque con esos cambios y actualiza el texto de este documento para que quede coherente.

---

## 1. Descripción detallada del contexto

### 1.1 Contexto del problema (entorno real)
En jóvenes trabajadores y estudiantes (18–30 años) se presenta **desorden financiero** debido a:
- Registro inexistente o incompleto de ingresos y gastos.
- Baja visibilidad de “gastos hormiga” y compras impulsivas.
- Falta de hábitos de presupuesto y seguimiento.

Esto se traduce en **incertidumbre**: el usuario no sabe cuánto gasta realmente por categorías ni cuánto puede ahorrar al final del periodo.

### 1.2 Sistema donde se desarrolla (delimitación del sistema)
El sistema es una **aplicación web** (ControlGastos) con autenticación por usuario, persistencia en base de datos y visualización de reportes.

**Límite del sistema**
- Incluye: registro/login, registro de ingresos, registro de gastos con categoría, consultas agregadas y dashboard (totales + gráfica + tabla).
- Excluye (por alcance del MVP): integración con bancos, predicción avanzada, inversión, scoring crediticio.

### 1.3 Entradas, procesos y salidas
**Entradas (datos que llegan al sistema)**
- Credenciales: nombre, email, contraseña.
- Ingresos: monto, fecha, descripción.
- Gastos: monto, fecha, categoría, descripción.

**Procesos (transformación de datos)**
- Validación: campos obligatorios, formatos, rangos.
- Persistencia: almacenamiento por usuario en MySQL.
- Agregación/consulta: sumas y listados (ingresos totales, gastos totales, ahorro estimado).
- Visualización: construcción de datasets para el dashboard.

**Salidas (información que entrega el sistema)**
- Indicadores: total de ingresos, total de gastos, ahorro ($ ingresos − $ gastos).
- Reporte visual: comparación ingresos vs gastos (gráfica).
- Historial: tabla de últimos movimientos.

### 1.4 Componentes del sistema e interacciones
**Componentes principales**
- Usuario: ingresa datos y toma decisiones.
- Interfaz web (vistas EJS): formularios de registro, ingresos y gastos; dashboard.
- Backend (Node.js + Express): rutas, controladores, validación y lógica.
- Base de datos (MySQL): tablas `usuarios`, `ingresos`, `gastos`.
- Visualización (Chart.js): renderiza la gráfica en el dashboard.

**Interacción (flujo resumido)**
1) Usuario inicia sesión → 2) registra ingresos/gastos → 3) backend valida y guarda en MySQL → 4) backend consulta agregados → 5) UI presenta dashboard con totales y gráfica.

**Relación del problema con el contexto del sistema**
El problema (desorden financiero) se explica por la **baja calidad y disponibilidad de información**. ControlGastos actúa como un sistema de información: captura datos (entradas), los organiza y los resume (procesos) para producir indicadores y reportes (salidas) que facilitan decisiones.

---

## 2. Antecedentes (mínimo 5) + cuadro comparativo

### 2.1 Criterio de selección de antecedentes
Se seleccionaron herramientas/soluciones ampliamente usadas para control financiero personal (apps y hoja de cálculo) porque abordan el mismo problema base: **registrar y comprender ingresos y gastos** para mejorar hábitos y toma de decisiones.

### 2.2 Cuadro comparativo

| Antecedente (fuente) | Problema que aborda | Causas que reconoce/implícitas | Método o solución propuesta | Conclusiones / aprendizajes para ControlGastos |
|---|---|---|---|---|
| YNAB (You Need A Budget) | Falta de control del dinero y estrés financiero. | No asignar prioridades al gasto; desconocimiento del estado financiero. | Método de presupuesto ("Give every dollar a job") + herramienta para planificar y dar seguimiento. | Importancia de reglas simples de presupuesto y reportes que muestren prioridades y estado. |
| Spendee | Desorden financiero por no rastrear flujo de caja y hábitos. | Falta de registro; análisis complicado en hojas de cálculo. | Seguimiento del cashflow, visualizaciones, presupuestos por categorías, alertas y recordatorios. | El dashboard debe ser claro y reducir carga cognitiva; alertas/presupuestos son mejoras futuras. |
| Wallet (BudgetBakers) | Falta de control financiero personal/familiar. | Gastos dispersos; baja visibilidad de patrones; olvidos de pagos. | Presupuestos, seguimiento de gastos con categorización, reportes visuales y recordatorios. | Categorías + reportes por periodo son clave; seguridad y confianza del usuario importan. |
| Monefy | Dificultad para llevar registro diario y saber "a dónde se fue" el dinero. | Registro manual tedioso; ausencia de hábito. | Interfaz simple para registrar y categorizar gastos/ingresos, con visualización rápida. | La simplicidad del formulario y el registro rápido es crítico para adopción. |
| Google Sheets (Hojas de cálculo) | Necesidad de organizar datos numéricos y calcular totales. | No hay herramienta especializada; se recurre a plantillas manuales. | Hojas de cálculo con fórmulas/funciones para crear presupuestos y reportes manuales. | Una app dedicada puede reducir errores y fricción vs. fórmulas manuales; pero debe permitir exportación futura. |

### 2.3 Síntesis (qué dejan los antecedentes)
- Las soluciones exitosas reducen fricción de registro (UX simple) y aumentan claridad (gráficas y categorías).
- La “gestión de hábitos” suele apoyarse en presupuestos, recordatorios y visualizaciones.
- Para un MVP académico, el mínimo viable es: registro + categorización + dashboard + tabla.

---

## 3. Organización teórica (matriz de análisis / mapa conceptual)

### 3.1 Matriz de conceptos teóricos fundamentales

| Concepto | Definición breve (en el contexto del proyecto) | Por qué es esencial para la solución | Fuente |
|---|---|---|---|
| Presupuesto / asignación del dinero | Plan para asignar ingresos a categorías/objetivos, evitando gasto impulsivo. | Permite convertir datos en decisiones (gastar/ahorrar). | YNAB (s. f.) |
| Seguimiento de gastos (expense tracking) | Registro estructurado de egresos e ingresos a lo largo del tiempo. | Sin registro no hay datos; sin datos no hay análisis. | BudgetBakers (s. f.); Spendee (s. f.); Monefy (s. f.) |
| Categorización | Clasificación de gastos para detectar patrones (alimentación, transporte, etc.). | Habilita análisis comparativo y priorización por rubros. | Spendee (s. f.); BudgetBakers (s. f.) |
| Usabilidad (heurísticas) | Principios para que la interfaz sea fácil, consistente y con errores prevenibles. | Incrementa adopción y disminuye abandono del registro. | Nielsen Norman Group (2024) |
| Visualización de información | Uso de gráficas/tablas para entender tendencias y comparaciones. | Reduce carga cognitiva y mejora comprensión del estado financiero. | Spendee (s. f.); BudgetBakers (s. f.) |
| Seguridad en aplicaciones web | Prácticas para reducir riesgos comunes (autenticación, validación, etc.). | Es información sensible; fallas afectan confianza y datos. | OWASP (s. f.) |

### 3.2 Mapa conceptual (para pegar como diagrama)

Puedes pegar este diagrama en un editor que soporte Mermaid (o exportarlo como imagen para el PDF):

```mermaid
flowchart TD
  P[Problema: desorden financiero\n+ baja visibilidad de gastos] --> C1[Registro estructurado\n(ingresos/gastos)]
  C1 --> C2[Categorización]
  C2 --> C3[Agregación y métricas\n(totales/ahorro)]
  C3 --> C4[Visualización\n(dashboard)]
  C4 --> R[Resultados: claridad,\nmejor decisión, hábitos]

  U[Usabilidad] -.-> C1
  U -.-> C4
  S[Seguridad] -.-> C1
  S -.-> C3
```

### 3.3 Desarrollo breve de conceptos esenciales

**Presupuesto y control del gasto.** Un presupuesto puede entenderse como una regla de asignación: definir en qué se va a usar el dinero disponible (por categoría o propósito) antes de gastarlo. En herramientas como YNAB, el presupuesto se operacionaliza como un método guiado (por ejemplo, asignar “un trabajo” a cada unidad monetaria) para convertir ingresos en decisiones de gasto y ahorro. En ControlGastos, aunque el MVP no implementa presupuestos formales, el dashboard (ingresos, gastos y ahorro) es la base cuantitativa para que el usuario empiece a planificar (YNAB, s. f.).

**Seguimiento y categorización.** El seguimiento (tracking) es el proceso de registrar cada transacción; la categorización agrupa esas transacciones (alimentación, transporte, etc.) para facilitar el análisis de patrones y priorización. Soluciones comerciales suelen destacar que la visualización por categorías reduce la necesidad de “Excel complicado” y acelera la comprensión de hábitos (Spendee, s. f.; BudgetBakers, s. f.). En ControlGastos, esto se implementa con la tabla `gastos.categoria` y consultas agregadas por usuario.

**Usabilidad.** La usabilidad influye directamente en la adopción: si registrar un gasto toma mucho tiempo, el usuario abandona y el sistema pierde su función principal (generar datos). Las heurísticas de Nielsen (visibilidad del estado del sistema, prevención de errores, consistencia, etc.) sirven como guía práctica para diseñar formularios simples, mensajes claros y un dashboard que reduzca la carga cognitiva (Nielsen Norman Group, 2024).

**Seguridad en aplicaciones web.** Aunque el proyecto es académico, el dominio es sensible (datos financieros personales). Por eso, el marco de riesgos comunes en aplicaciones web (p. ej., OWASP Top 10) se toma como referencia conceptual para justificar prácticas como validación del lado del servidor, manejo cuidadoso de autenticación y protección de información (OWASP, s. f.).

---

## 4. Variables (dependientes e independientes)

> Recomendación: formula variables de forma **medible** (con indicadores claros).

### 4.1 Variables independientes

| Variable independiente | Descripción | Valores posibles / escala | Cómo se mide (operacionalización) |
|---|---|---|---|
| Uso de ControlGastos | Si el participante usa el sistema durante el periodo de estudio. | 0 = No usa, 1 = Sí usa | Registro de participación + acceso/login (sí/no) |
| Intensidad de uso | Qué tanto registra movimientos. | Conteo: # ingresos, # gastos por semana | Consultas a BD por usuario y periodo |
| Frecuencia de registro | Cada cuánto registra (diario/semanal). | Días con al menos 1 registro por semana (0–7) | Conteo de fechas distintas en ingresos/gastos |
| Tiempo de exposición | Semanas usando el sistema. | 1, 2, 3, 4 semanas (según diseño) | Calendario del estudio |

### 4.2 Variables dependientes

| Variable dependiente | Descripción | Valores posibles / escala | Cómo se mide |
|---|---|---|---|
| Claridad del estado financiero | Qué tan bien comprende su balance (ingresos/gastos/ahorro). | Likert 1–5 | Encuesta (ítems de claridad) |
| Eficiencia de registro | Qué tan rápido registra un gasto/ingreso. | Segundos (variable continua) | Prueba de tarea con cronómetro |
| Satisfacción / usabilidad percibida | Qué tan usable percibe el sistema. | Likert 1–5 (promedio) | Encuesta posterior (heurísticas / SUS simplificada) |
| Ahorro estimado del periodo | Diferencia entre ingresos y gastos registrados. | $ (continuo) | A partir de SUM(ingresos) − SUM(gastos) por usuario |

---

## 5. Diseño de investigación cuantitativa (selección y cómo se realiza)

### 5.1 Diseño propuesto: **Cuasi-experimental (pretest–postest) con un solo grupo**

**Justificación**
- En contexto académico suele ser difícil asignar participantes al azar o construir un grupo control real.
- Aun así, se puede medir el cambio **antes** y **después** de usar ControlGastos, observando diferencias en claridad, satisfacción y hábitos de registro.

### 5.2 ¿Cómo se realiza este diseño (paso a paso)?
1. **Selección de participantes**: jóvenes trabajadores/estudiantes (ej.: n=10–30). Definir criterios (edad, acceso a internet, disposición a registrar).
2. **Pretest (línea base)**:
   - Encuesta inicial (claridad financiera, hábitos de registro actuales, herramienta usada: Excel/Notas/Ninguna).
   - Tarea inicial (si aplica): pedir que estimen su gasto semanal por categorías (sin ayuda del sistema).
3. **Intervención** (2–4 semanas):
   - Dar acceso a ControlGastos.
   - Indicar reglas mínimas: registrar cada gasto/ingreso dentro de 24h.
4. **Postest**:
   - Repetir encuesta (misma escala) + encuesta de satisfacción/usabilidad.
   - Prueba de tarea: registrar 1 ingreso + 1 gasto; medir tiempo y errores.
5. **Análisis cuantitativo**:
   - Comparar promedios pre vs post (por ejemplo, claridad percibida).
   - Correlacionar intensidad de uso (número de registros) con claridad/satisfacción.

> Si tu docente exige “correlacional” o “descriptivo” (sin pretest): puedes adaptar y usar un diseño **descriptivo-correlacional** en un solo momento, midiendo uso y resultados al final.

---

## 6. Método de estudio cuantitativo (instrumento detallado)

### 6.1 Método principal: **Encuesta** (autoadministrada)

**Justificación**
- Permite cuantificar percepciones (claridad, satisfacción, estrés financiero) en escalas comparables.

**Estructura sugerida del instrumento (Google Forms o Microsoft Forms)**

**Sección A — Perfil (3–5 preguntas)**
- Edad (numérica)
- Ocupación (estudia/trabaja/ambos)
- Frecuencia de ingresos (semanal/quincenal/mensual/variable)
- Herramienta previa (ninguna/Excel/Notas/app)

**Sección B — Hábitos y claridad financiera (pre y post, Likert 1–5)**
- “Tengo claridad de cuánto gasto en una semana.”
- “Sé cuánto dinero me queda después de cubrir mis gastos.”
- “Identifico mis categorías de gasto principales.”

**Sección C — Usabilidad/satisfacción (solo post, Likert 1–5)**
- “Registrar un gasto es fácil.”
- “El dashboard me ayuda a entender mi situación.”
- “La aplicación es consistente y no me confunde.”
- “Volvería a usar esta herramienta.”

**Codificación**
- Likert: 1 = Totalmente en desacuerdo … 5 = Totalmente de acuerdo.
- Resultado por variable: promedio de ítems.

### 6.2 Método complementario: **Análisis de datos secundarios (logs del sistema)**

A partir de la base de datos:
- # de ingresos registrados por usuario.
- # de gastos registrados por usuario.
- # de días con registros.
- Totales por categoría.

Esto permite validar si “usar el sistema” realmente ocurrió (no solo percepción).

### 6.3 Prueba de tarea (medición objetiva de eficiencia)
- Tarea: “Registra un ingreso de $X con fecha de hoy y un gasto de $Y en categoría ‘Alimentación’.”
- Métrica: tiempo (segundos) + # errores (campos mal diligenciados, intentos).

---

## Referencias (formato APA)

- BudgetBakers. (s. f.). *Wallet – Personal & Family Finance Manager*. Recuperado el 8 de marzo de 2026, de https://budgetbakers.com/en/products/wallet/
- Google. (s. f.). *Usar Hojas de cálculo de Google*. Recuperado el 8 de marzo de 2026, de https://support.google.com/docs/answer/6000292?hl=es
- Monefy. (s. f.). *Take control of your finances*. Recuperado el 8 de marzo de 2026, de https://monefy.com/
- Nielsen Norman Group. (2024, 30 de enero). *10 Usability Heuristics for User Interface Design*. https://www.nngroup.com/articles/ten-usability-heuristics/
- OWASP. (s. f.). *OWASP Top Ten Web Application Security Risks*. Recuperado el 8 de marzo de 2026, de https://owasp.org/www-project-top-ten/
- Spendee. (s. f.). *The only app that gets your money into shape*. Recuperado el 8 de marzo de 2026, de https://www.spendee.com/
- YNAB. (s. f.). *YNAB can help (budgeting app)*. Recuperado el 8 de marzo de 2026, de https://www.ynab.com/
