---
title: "Espirales celulares"
description: "Espirales continuas dentro de celdas irregulares, con trazos ondulados, separación ajustable y un grosor que responde al puntero."
category: geometria
component: "SpiralCellsBackground"
props:
  - name: "density"
    label: "Densidad"
    type: "number"
    default: 54
    min: 5
    max: 100
    step: 1
  - name: "spacing"
    label: "Separación (px)"
    type: "number"
    default: 7
    min: 1
    max: 15
    step: 0.5
  - name: "irregularity"
    label: "Irregularidad de las celdas"
    type: "number"
    default: 0.8
    min: 0
    max: 1
    step: 0.05
  - name: "lineIrregularity"
    label: "Irregularidad de línea"
    type: "number"
    default: 0.6
    min: 0
    max: 1
    step: 0.05
  - name: "cellGap"
    label: "Separación entre polígonos (px)"
    type: "number"
    default: 7.5
    min: 0
    max: 20
    step: 0.5
  - name: "lineWidth"
    label: "Grosor de línea (px)"
    type: "number"
    default: 1.1
    min: 0.5
    max: 4
    step: 0.1
  - name: "opacity"
    label: "Opacidad"
    type: "number"
    default: 0.15
    min: 0
    max: 1
    step: 0.05
  - name: "interactionStrength"
    label: "Fuerza del ratón (px)"
    type: "number"
    default: 2
    min: 0
    max: 8
    step: 0.1
  - name: "seed"
    label: "Semilla"
    type: "number"
    default: 12345
    min: 0
    max: 99999
    step: 1
---

## Uso

Cada celda de Voronoi contiene una espiral continua formada por sus contornos interiores. `irregularity` modifica la distribución de las celdas y `lineIrregularity` ondula el trazo. `cellGap` controla el espacio entre polígonos, mientras que `spacing` separa las vueltas de cada espiral. El patrón es reproducible con `seed` y hereda el color de texto del tema. Al acercarse al puntero, las líneas aumentan su grosor de manera lineal dentro de un radio de 180 px; `interactionStrength` fija el aumento máximo en píxeles y puede desactivar el efecto con 0.

```tsx
<SpiralCellsBackground density={54} spacing={7} irregularity={0.8} lineIrregularity={0.6} cellGap={7.5} lineWidth={1.1} opacity={0.15} interactionStrength={2} seed={12345} />
```

`spacing` debe ser mayor que cero para mantener separadas las vueltas. `opacity` controla la intensidad del trazo, de 0 (invisible) a 1 (opaco).
