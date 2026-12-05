---
name: arch-discover
description: Discover the current architecture of a codebase, covering modules, entry points, integrations, data stores and cross-cutting concerns, and summarise it as C4-style context and container views.
---

# Architecture Discovery

Builds an accurate picture of the system as it is today, from the code and its configuration, so that design work starts from facts.

## When to use

- Before designing a change in an area you have not mapped yet.
- When the existing architecture documents are missing or out of date.

## Inputs

- The design scope: web, android, java-backend or cross-channel.
- The repository or repositories for that scope.
- Existing architecture documents, if any (`docs/architecture/`, `docs/adr/`).

## Steps

1. **Inventory.** List the build units: Maven or Gradle modules, npm workspaces, Android modules. Note each one's language and framework version.
2. **Entry points.** Find how each unit is reached: REST controllers and their base paths, message listeners, scheduled jobs, web routes, android activities and navigation graphs, deep links.
3. **Integrations.** Find outbound calls: HTTP clients and their base URLs (as configuration keys, never values), message topics, third-party SDKs (payments, analytics, maps).
4. **Data.** Find data stores, schema migration folders, caches, and on-device storage (Room, DataStore, browser storage).
5. **Cross-cutting concerns.** Authentication and authorisation, feature toggles, logging, metrics and tracing, error handling, configuration and secrets handling, localisation.
6. **Views.** Draw a C4 context view (the system, its users and external systems) and a container view (deployable units and how they talk) in Mermaid.
7. **Gaps and risks.** List what you could not determine, code that contradicts the documents, and hotspots (very large classes, circular module dependencies, missing tests).

## Outputs

A discovery summary with: the inventory table, entry points, integrations, data stores, cross-cutting concerns, the two Mermaid views, and the gaps and risks list. Every statement cites the file or folder it came from.

## Example

```mermaid
flowchart LR
  shopper([Shopper]) --> web[Web storefront<br/>React]
  shopper --> app[Android app<br/>Kotlin]
  web --> api[Storefront API<br/>Spring Boot]
  app --> api
  api --> catalog[(Catalog DB)]
  api --> pay[[Payment provider]]
```

| Unit | Kind | Stack | Evidence |
|------|------|-------|----------|
| storefront-api | Service | Java 21, Spring Boot 3 | `storefront-api/pom.xml` |
| web | SPA | React 18, Vite | `web/package.json` |
| app | Android app | Kotlin, Compose | `app/build.gradle.kts` |

## Rules

- Report configuration keys, never configuration values.
- Say "not found" rather than guessing.
