# ADR 007: Select the database transport by environment

## Status
Accepted

## Context
The Neon Prisma adapter uses WebSockets for application queries. Some mobile hotspot networks reject or disrupt the HTTP 101 WebSocket upgrade, while direct PostgreSQL TCP works. Production is already deployed on Vercel with Neon and must keep its current transport.

## Decision
Use one shared Prisma client factory. `DB_DRIVER=pg` selects `@prisma/adapter-pg` with `pg` for direct TCP connections; `DB_DRIVER=neon` selects the existing Neon WebSocket adapter. When unset, development/test selects `pg` and production selects `neon`; explicit values always win. Prisma CLI continues to use `DIRECT_URL` through Prisma config.

The `pg` pool uses max 5, 10 second connection timeout, 30 second idle timeout, TCP keepalive, and connection-string SSL settings.

## Dependency justification
`@prisma/adapter-pg` and `pg` provide Prisma 7's supported PostgreSQL TCP driver and its Node connection pool. They are needed to develop on networks that block WebSocket upgrades.

## Consequences
Developers can use TCP from a hotspot while Vercel production remains on the Neon adapter. `db:check` compares both transports. If a network blocks both TCP and WebSockets, the documented Docker/PostgreSQL local option keeps development independent of internet database connectivity.
