# SGOA: Planificador IA

> **Última actualización:** 6 de diciembre de 2026
>
> ⚠️ **Estado: inactivo.** Este módulo está inutilizado actualmente: no está integrado al flujo de la aplicación, no se levanta con `just` y se conserva únicamente como referencia.

## ¿Qué es?

Microservicio REST desarrollado con **FastAPI** que resuelve la planificación de horarios académicos mediante programación de restricciones con **Google OR-Tools**. Recibía docentes, secciones, aulas y franjas horarias, y devolvía una asignación que cumplía las reglas del negocio.

## Estado actual

- No forma parte del flujo activo del sistema.
- No hay comandos `just` para levantarlo.
- Su código y documentación se mantienen como referencia histórica.
- La integración del backend con este servicio (`planificator-ai`) también queda fuera de uso.

## Tecnologías (referencia)

- **FastAPI** — framework web
- **Google OR-Tools** — solver de programación de restricciones
- **Pydantic** — validación de datos
- **Uvicorn** — servidor ASGI

## Créditos

Desarrollado por **Fredy Vasquez** en la clase de **Tópicos Especiales y Avanzados** — II PAC 2025.
