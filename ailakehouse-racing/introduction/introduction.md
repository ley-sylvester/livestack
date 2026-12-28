# Asterion Racing AI Lakehouse LiveStack Guide

## Introduction

**Asterion Racing** is a fictional racing team that uses telemetry, component specifications, demand signals, orders, and inventory to make engineering and procurement decisions. This workshop shows how **Oracle Autonomous AI Lakehouse** brings those sources together for analysis and operational use.

Both Asterion cars experienced reduced power during a race. The recorded observation for car `01` on lap `46` shows a pump temperature of **138 °C** against a **125 °C** operating limit. The telemetry and engineering report document the exceedance. The mechanical cause remains unresolved.

The same data foundation supports questions beyond the incident:

- Which components are attracting demand, and where is stock available?
- What parts, inspections, and test plans does a cooling design require?
- How can procurement teams compare kit orders, facility capacity, and stock coverage?
- Can engineers discover a part by its function or image, then verify its catalog identity?

Simulation evidence supports a **design recommendation**. The engineering record `EC-204` separately approves Design B for **sourcing**. **Human engineering release** requires accepted physical inspection results for the completed kit.

The recommended learning paths take **10, 30, or 60 minutes**. The time for the complete standalone workshop depends on the scenes you choose.

### Objectives

- Load files, stream demand events, and capture source changes in Bronze.
- Prepare reusable Oracle and Iceberg data products and verify their outputs.
- Retrieve engineering evidence, explore requirements, and review component, inventory, and logistics data.
- Inspect generated SQL, recorded agent tool evidence, and model outputs before using them in decisions.

### Prerequisites

Follow [Get Started](?lab=getstarted) to open the Asterion Racing application in your assigned LiveLabs reservation. Check the prerequisites for the scenes you choose.

## Architecture of the Asterion Racing AI Lakehouse

The logical architecture follows data from source systems through **Ingest**, **Process**, **Catalog**, **Serve Data**, and **Serve AI**. Oracle Autonomous AI Database supplies relational storage and database analytics. Apache Iceberg provides an open table format over data files in OCI Object Storage, with a REST catalog that exposes table metadata to compatible engines. Host initialization and service setup are covered separately in the deployment guide.

<!-- Architecture media pending separate review. Use an approved Asterion diagram showing the workshop's data flows and implemented service boundaries. -->

- **Ingest** loads component files with Oracle Data Studio, processes Kafka demand events with Oracle GoldenGate Stream Analytics, and replicates committed customer changes with Oracle GoldenGate.
- **Process** uses Oracle Data Transforms to explore a prepared Iceberg connection, populate a curated Oracle table, and publish prepared data to Iceberg.
- **Catalog** helps engineers find curated data in Oracle Data Studio and use Table AI Assist to draft a reusable view for review and creation.
- **Serve Data** uses relational SQL, Oracle AI Vector Search, SQL Property Graphs, JSON Relational Duality Views, and Oracle Spatial across dashboards, document search, requirements, orders, and maps.
- **Serve AI** uses vector search for component discovery, Oracle Select AI for natural-language data questions, Select AI Agent for registered tool execution, and Oracle Machine Learning for classification and clustering.

The telemetry exercises trace the medallion lifecycle. **Bronze** preserves the source measurements in Iceberg. **Silver** holds the transformed telemetry in Oracle. **Gold** publishes the prepared data as an Iceberg table. Other scenes use curated Oracle records alongside these Iceberg exercises.

## Demo Flow

Choose a recommended path or start with a scene that answers your business question. Some scenes depend on prepared data or a service check. Use the prerequisites in each guide to confirm the starting point.

### 10 Minute Recommended Path

Follow the [10 Minute Recommended Path](?lab=quickstart) to locate the lap-46 observation in **Engineering Operations Dashboard** and check the engineering report in **Engineering Evidence Search**.

### 30 Minute Recommended Path

Follow the [30 Minute Recommended Path](?lab=highlevel) to review the observation and report, compare the simulations in **Ask Your Data**, and connect the recommendation to its required component and checks in **Racing Operations Agents**.

### 60 Minute Recommended Path

Follow the [60 Minute Recommended Path](?lab=extended) to start with the engineering case, run **Transform Iceberg Data**, create the lap view in **Data Catalog and Table AI Assist**, retrieve the report, and compare the simulations.

For procurement and logistics, choose scenes such as **Engineering Component Catalog**, **Kit Orders & Fulfillment Flow**, **Kit Logistics Map**, and **Procurement & Inventory Predictions** from the catalog below.

### Scene Catalog

| Scene | Lakehouse stage | Business outcome | Technology or feature in use |
| --- | --- | --- | --- |
| [Batch and File Loading Ingest](?lab=batch-and-file-loading) | Ingest | Load a component master file into Bronze. | Oracle Data Studio Data Load, OCI Object Storage |
| [Real-Time Streaming Ingest](?lab=real-time-streaming) | Ingest | Verify that live component demand events reach Bronze. | Apache Kafka, Oracle GoldenGate Stream Analytics |
| [Change Data Capture Ingest](?lab=change-data-capture) | Ingest | Verify that a committed customer insert reaches the Bronze mirror. | Oracle GoldenGate, GoldenGate Studio |
| [Explore an Apache Iceberg Catalog Server](?lab=add-catalog-server) | Process | Discover a Bronze telemetry table and inspect its metadata. | Oracle Data Transforms, Iceberg REST catalog, OCI Object Storage |
| [Transform Iceberg Data](?lab=process-bronze-to-silver) | Process | Prepare telemetry and verify the Silver-stage Oracle output. | Oracle Data Transforms, Apache Iceberg source, Oracle SQL `MERGE` |
| [Publish Prepared Data to Iceberg](?lab=load-to-iceberg) | Process | Publish prepared data and verify its table metadata and committed snapshot. | Oracle Data Transforms, Iceberg incremental load, REST catalog |
| [Data Catalog and Table AI Assist](?lab=data-catalog) | Catalog | Create and verify a reusable view of fuel-pump temperature deviations. | Oracle Data Studio Catalog, Table AI Assist, Oracle SQL |
| [Engineering Operations Dashboard](?lab=operations-dashboard) | Serve Data | Trace the lap-46 observation to the curated Oracle row. | Relational SQL retrieval, application-side temperature difference |
| [Engineering Component Catalog](?lab=cooling-design-catalog) | Serve Data | Find the specified component and check inventory by facility. | Relational SQL joins, filtering, and aggregation |
| [Engineering Evidence Search](?lab=thermal-event-monitoring) | Serve Data | Retrieve the report passage and verify it against the source PDF. | Oracle AI Vector Search, in-database text embeddings |
| [Engineering Requirements Network](?lab=engineering-requirements-network) | Serve Data | Trace a design to its part, checks, and test plan. | Oracle SQL Property Graphs, `GRAPH_TABLE`, browser graph visualization |
| [Kit Logistics Map](?lab=kit-logistics-map) | Serve Data | Review facility capacity, requesting-team density, and a draft kit route. | Oracle Spatial for geographic data and boundary conversion, browser-side `h3-js` and schematic map rendering |
| [Kit Orders & Fulfillment Flow](?lab=kit-orders-and-fulfillment) | Serve Data | Review a draft order across its relational, JSON, and transfer views. | Oracle JSON Relational Duality Views, Oracle Spatial distance and optional driving-route calculations |
| [Engineering Component Discovery](?lab=engineering-discovery) | Serve AI | Find candidates by description or image and verify the catalog SKU. | Oracle AI Vector Search, separate text and image embeddings |
| [Ask Your Data](?lab=ask-your-data) | Serve AI | Inspect generated SQL and use the simulation rows to recommend a design. | Oracle Select AI, OCI Generative AI, Oracle SQL |
| [Racing Operations Agents](?lab=racing-operations-agents) | Serve AI | Retrieve sourcing requirements and inspect recorded tool evidence when available. | Oracle Select AI Agent, registered PL/SQL lookup tool |
| [Procurement & Inventory Predictions](?lab=cooling-and-readiness-predictions) | Serve AI | Review demand risk, team patterns, component groups, and stock coverage. | Oracle Machine Learning for model scoring and component model rebuilds, SQL regression for the quantity forecast |

### Configuration and Deployment

- [LiveStack Configuration](?lab=livestack-configuration) explains the readiness indicators and when maintenance is appropriate.
- [Take It Home (OCI): Deploy Asterion Racing with Terraform](?lab=deploy-livestack-terraform) is a provisional deployment guide. The standalone release and independent-tenancy rehearsal are pending.

### Foundation Event Path (Optional)

The [Foundation Event Path (75 Minutes)](?lab=foundation-path) follows Anthony Marino’s Foundation Developer Kit. Join this path if you are participating in the Foundation event.

- **F1 — Prepare and explore data.** Prepare the telemetry, verify `AIEL_PUMP_LAPS` in your assigned Oracle schema, and inspect the prepared Select AI Agent’s sourcing lookup. Save the actual view owner and name in the private checkpoint and retain the assigned external catalog reference for F2.
- **F2 — Build and deploy an agent.** In Oracle AI Data Platform, build a separate agent with document retrieval, Oracle SQL tools, and the prepared ontology. Read the F1 view through the external catalog. Save the editable flow, deployed endpoint, catalog and schema references, and learner scope for F3.
- **F3 — Extend the F2 agent.** Add a parameterized SQL tool that compares expected kit checks with recorded outcomes. Test and redeploy the same flow to demonstrate complete, missing, and failed inspection cases.

## Learn More

- [Oracle AI Database documentation](https://docs.oracle.com/en/database/oracle/oracle-database/26/index.html)
- [Oracle GoldenGate documentation](https://docs.oracle.com/en/database/goldengate/index.html)
- [Oracle GoldenGate Stream Analytics documentation](https://docs.oracle.com/en/database/goldengate/stream-analytics/index.html)
- [Oracle Property Graph documentation](https://docs.oracle.com/en/database/oracle/property-graph/)
- [Oracle Machine Learning for SQL documentation](https://docs.oracle.com/en/database/oracle/machine-learning/oml4sql/tasks.html)

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
