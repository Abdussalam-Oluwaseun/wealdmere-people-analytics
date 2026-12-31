---
name: rayfin-connectors
description: "Connect existing Fabric data sources (Lakehouse, Warehouse, SQL Database, semantic model, KQL Database/Eventhouse) to Rayfin apps; not app-owned data models. Includes Fabric IQ/fabriciqmcp, chat with Power BI data, and Fabric Data Agent routing. Use for connector discovery, setup, entity generation, authorization, SDK wiring, inspecting rows, invoking queries, and troubleshooting. Triggers: rayfin connector (add/search/types/inspect/invoke), rayfin up connector apply, connectors:, fabric-sqlanalytics, fabric-warehouse, fabric-sqldatabase, fabric-semanticmodel, eventhouse/KQL, DAX EVALUATE, rayfin/connectors/, metadata.json, AppConnectorsSchema, ConnectorsSchema, connectorsService, client.connectors, connectorConfig, GraphQLBackedConnector, schema.ts, @role, claims.sub, executeQuery, executeCommand, resultSetRowCountLimit, queryServiceUri, databaseName, EventhouseConnectorConfig. Includes connector entity imports/maps causing a blank page after deploy, Uncaught SyntaxError, or Invalid or unexpected token."
rayfin-generated: claude-wrapper
source: .agents/skills/rayfin-connectors/SKILL.md
---

Read `${CLAUDE_SKILL_DIR}/../../../.agents/skills/rayfin-connectors/SKILL.md` with the Read tool and follow its instructions. Resolve its relative paths (references/, scripts/, assets/) and skill-directory references from `${CLAUDE_SKILL_DIR}/../../../.agents/skills/rayfin-connectors/`. Use that path prefix when invoking skill scripts.
