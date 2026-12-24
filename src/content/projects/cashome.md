---
title: "Cashome — Presupuesto Familiar"
description: "Aplicación web progresiva (PWA) 100 % local para planificar el presupuesto familiar en MXN y USD, con vistas quincenal, mensual y anual, gráficas interactivas y soporte sin conexión."
tags: ["React", "TypeScript", "Tailwind CSS", "PWA", "Zustand"]
lang: "es"
link: "https://jviera.github.io/cashome/"
github: "https://github.com/jviera/cashome"
featured: true
pubDate: 2026-12-23
---

Aplicación web progresiva (PWA) diseñada para administrar y planificar el presupuesto familiar con privacidad total: todos los datos se guardan exclusivamente en el navegador (`localStorage`), sin servidores ni cuentas.

### Características destacadas:
- **Multimoneda (`MXN` y `USD`)**: Registro de ingresos, gastos y ahorro con conversión automática según el tipo de cambio configurado.
- **Periodicidad configurable**: Vista global instantánea en formato **quincenal**, **mensual** o **anual** respetando la frecuencia propia de cada partida.
- **Distribución por porcentajes**: Controles deslizantes para gastos fijos, gastos variables y ahorro con atajos (`50/30/20`, `60/20/20`, `70/20/10`, `40/30/30`) y ajuste automático al 100 %.
- **Flujo de caja y gráficas interactivas**: Comparativa *Meta vs. Asignado vs. Disponible/Excedido* con visualizaciones en **Recharts**.
- **Respaldo y privacidad**: Exportación e importación del presupuesto en formato **JSON**, modo claro/oscuro y soporte offline como PWA.

### Pila tecnológica:
- React 19, TypeScript, Vite 6, Tailwind CSS v4, Lucide React, Recharts, Zustand, `vite-plugin-pwa` y Vitest.
