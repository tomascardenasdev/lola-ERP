# Arquitectura

La aplicación combina cuatro patrones: **screaming architecture** para la organización de carpetas, **hexagonal liviana (ports & adapters)** para el acceso a datos, **atomic design** para el design system y **container-presentational** dentro de cada feature. El backend todavía no está conectado: cada feature se comunica con adaptadores en memoria detrás de interfaces, por lo que conectar la API real implica cambiar una línea por feature.

## Mapa rápido

```
app/                      Solo rutas (capa delgada). Cada página monta la pantalla de una feature.
  (dashboard)/            Route group con el layout principal (sidebar + body).
shared/
  ui/atoms/               Primitivas del design system (Button, Input, Switch, ...).
  ui/molecules/           Primitivas compuestas (Modal, Table, Tabs, ...).
  layout/                 Sidebar, MobileNav, DashboardShell.
  lib/                    Utilidades independientes del framework (cn, format-money, use-async-data).
features/
  <feature>/
    domain/               Tipos de los datos que muestra la UI. Sin reglas de negocio.
    application/ports/    Interfaces de repositorio (el contrato con el backend).
    infrastructure/       Adaptadores (en memoria por ahora) + index.ts como punto de composición.
    ui/                   Containers y componentes de presentación.
docs/
  architecture.md         Este archivo.
  backend-integration.md  Ports, estructuras de datos y preguntas abiertas para el backend.
```

Features actuales: `sales` y `products`.

## Los cuatro patrones

| Patrón | Dónde | Qué significa en este proyecto |
|--------|-------|--------------------------------|
| Screaming architecture | Raíz del repositorio | Las carpetas de primer nivel nombran el negocio (`sales`, `products`), no el framework. `app/` solo conecta rutas con pantallas de cada feature. |
| Hexagonal liviana | `features/*/{domain,application,infrastructure}` | La UI depende de interfaces (ports) como `ProductRepository` o `InvoiceRepository`. Los adaptadores en memoria las implementan con los datos de ejemplo del diseño. |
| Atomic design | `shared/ui` | Los átomos y moléculas forman el design system. Las pantallas de cada feature funcionan como organismos. |
| Container-presentational | `features/*/ui` | Los containers (por ejemplo, `ProductsAbmScreen`) manejan el estado y la obtención de datos. Los componentes de presentación (por ejemplo, `ProductsTable`, `ProductFormModal`) solo reciben props. |

Regla de estilos: los componentes usan únicamente design tokens (definidos en `@theme` dentro de `app/globals.css`). No hay colores hardcodeados fuera de ese archivo. El layout es mobile first.

## Por qué está bien combinar patrones

No son cuatro arquitecturas que compiten entre sí. Cada una responde una pregunta distinta en un nivel distinto, por lo que no se superponen:

| Patrón | Pregunta que responde | Nivel |
|--------|-----------------------|-------|
| Screaming | ¿Cómo se organizan las carpetas? | Proyecto |
| Hexagonal | ¿Hacia dónde apuntan las dependencias? ¿Cómo se aísla el backend? | Dentro de cada feature |
| Atomic design | ¿Cómo se construye el design system? | Componentes de UI compartidos |
| Container-presentational | ¿Quién maneja los datos y quién solo los muestra? | Cada pantalla |

Una analogía con una casa: el plano organizado por ambientes es screaming architecture; los enchufes estándar que permiten cambiar un electrodoméstico sin romper una pared son hexagonal; los ladrillos y aberturas estandarizados son atomic design; y separar a quien diseña un ambiente de quien lo pinta es container-presentational. Nadie diría que una casa "mezcla arquitecturas" por tener un plano y una instalación eléctrica.

**Lo que está mal es combinar dos respuestas a la misma pregunta.** Evitar:

- **Dos criterios de carpetas a la vez**: `features/products/` junto con carpetas globales `components/`, `hooks/` o `services/` que contienen código de productos. Nadie sabe dónde buscar.
- **Dos formas de acceder a datos**: una feature pasa por ports y otra hace `fetch` directamente desde un componente. La regla deja de ser una regla.
- **Capas de Clean Architecture y de hexagonal con nombres distintos para lo mismo**, según quién escribió cada feature.

Regla práctica: un patrón por cada decisión, aplicado de la misma forma en todo el proyecto.

## Desvíos conocidos respecto de la hexagonal clásica

Son intencionales, no descuidos.

| Desvío | Ejemplo | Por qué es aceptable hoy |
|--------|---------|--------------------------|
| No hay casos de uso | `application/` contiene solo ports; los containers llaman a los repositorios directamente. | El frontend todavía no tiene reglas de negocio propias, y no deben inventarse antes de que el backend las defina. Un caso de uso solo reenviaría la llamada, así que sería una capa vacía. |
| La UI importa desde `infrastructure` | `features/products/ui/ProductsAbmScreen.tsx` importa `productRepository` desde `../infrastructure`. | La dependencia apunta hacia afuera, pero los valores exportados están tipados con el port, así que la UI no queda acoplada a la implementación en memoria. |

## Cuándo evolucionarla

Agregar las capas faltantes cuando aparezca lógica del lado del cliente, como validaciones cruzadas o pasos que combinen varios repositorios:

1. Crear `features/<feature>/application/use-cases/` para esa lógica.
2. Agregar un composition root (por ejemplo, `features/<feature>/composition.ts`) que conecte los casos de uso con los adaptadores.
3. Hacer que `ui/` dependa solo de `application/`, nunca de `infrastructure/`.

| | Agregarlo ahora | Agregarlo después |
|---|-----------------|-------------------|
| Costo | Más archivos y un salto extra por cada llamada | Bajo: los ports ya existen |
| Beneficio | Casos de uso testeables sin UI y dirección de dependencias correcta | Sin capas vacías mientras no haya lógica |

## Conectar el backend

1. Implementar el port (por ejemplo, `ProductRepository`) con un adaptador HTTP en `features/<feature>/infrastructure/`.
2. Cambiar el adaptador en `features/<feature>/infrastructure/index.ts`.
3. Resolver las preguntas abiertas listadas en `docs/backend-integration.md`.
4. Eliminar los marcadores `TODO(backend)` a medida que se responde cada uno.

## Checklist para nuevas features

- [ ] La carpeta está en `features/<nombre-de-negocio>/`.
- [ ] Los tipos de dominio contienen solo los campos que la UI usa.
- [ ] El acceso a datos pasa por un port en `application/ports/`.
- [ ] Un único punto de composición selecciona el adaptador.
- [ ] Los componentes de presentación solo reciben props; no obtienen datos.
- [ ] Los estilos usan solo tokens y breakpoints mobile first.
