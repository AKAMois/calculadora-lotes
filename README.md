# Calculadora de riesgo y diario de trades

Calculadora de lotes para forex y diario de operaciones, hecho con HTML, JavaScript y Bootstrap.

**Demo:** https://akamois.github.io/calculadora-lotes/

## Qué hace
- Calcula los lotes según balance, % de riesgo, pips de stop y valor del pip.
- Guarda trades en el diario y permite borrarlos.
- Muestra resultado total, R:R medio, % de aciertos y mejor y peor trade.

## Tecnologías
HTML, JavaScript (vanilla), Bootstrap 5 y localStorage.

## Cómo usarlo
Clona el repo y abre `index.html` en el navegador. No necesita instalación.

```bash
git clone https://github.com/AKAMois/calculadora-lotes.git
```

## Limitaciones y siguientes pasos
- Los datos viven en `localStorage`, así que son de cada navegador y dispositivo.
- Pendiente: editar trades y exportar a CSV.
- Siguiente fase: backend con Laravel y SQLite para guardar los datos de forma permanente.