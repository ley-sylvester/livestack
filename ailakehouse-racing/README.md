# Asterion Racing AI Lakehouse LiveStack

Asterion Racing is a fictional team that uses telemetry, engineering documents, component demand, inventory, and orders to make engineering and procurement decisions. This standalone Oracle LiveLabs workshop includes 19 core exercises in data ingestion, processing, cataloging, analytics, and AI.

Follow the investigation after both cars experience reduced power. Trace the lap-46 fuel-pump temperature exceedance for car `01`, compare cooling designs, and identify the evidence needed before engineering release. The recorded exceedance documents the incident without resolving its mechanical cause. The workshop also covers component discovery, inventory planning, and kit logistics.

## Get Started

Open your assigned managed LiveLabs reservation and follow [Get Started](getstarted/getstarted.md). The [workshop introduction](introduction/introduction.md) describes the scenario, architecture, and exercise prerequisites. The repository’s [sandbox manifest](workshops/sandbox/manifest.json) defines the LiveLabs navigation.

### Recommended Learning Paths

These are approximate times with the required services ready. They apply to the recommended paths. The complete workshop takes longer.

| Path | What you’ll do |
| --- | --- |
| [10 Minute Recommended Path](quickstart/quickstart.md) | Locate the lap-46 observation and check the engineering report. |
| [30 Minute Recommended Path](highlevel/highlevel.md) | Review the incident evidence, compare cooling designs, and identify sourcing requirements. |
| [60 Minute Recommended Path](extended/extended.md) | Prepare the telemetry, create a reusable view, and trace the evidence behind a design recommendation. |

Follow the recovery guidance in your selected path if curated telemetry is unavailable in a fresh reservation.

## Lakehouse Architecture

The logical architecture follows data through ingestion, processing, cataloging, and use. Oracle Autonomous AI Database provides relational storage and analytics. Apache Iceberg tables use data files in OCI Object Storage, and the Iceberg REST catalog exposes table metadata to compatible engines.

<!-- Future architecture diagram: use PeakGear’s layout, technology stack, and data flow as the baseline. Adapt the business labels and examples to Asterion Racing and correct any verified technical inaccuracies. -->

The telemetry exercises follow the Bronze, Silver, and Gold lifecycle. **Bronze** retains the source measurements in Iceberg. **Silver** holds the prepared telemetry in Oracle. **Gold** publishes the prepared data to Iceberg. Other exercises use curated Oracle records alongside those Iceberg datasets. Runtime setup and service readiness are covered separately under Configuration and Deployment.

## Scene Catalog

| Stage | Exercise | What you’ll use |
| --- | --- | --- |
| Ingest | [Batch and File Loading Ingest](batch-and-file-loading/batch-and-file-loading.md) | Oracle Data Studio to load a component master file into Bronze. |
| Ingest | [Real-Time Streaming Ingest](real-time-streaming/real-time-streaming.md) | Apache Kafka and Oracle GoldenGate Stream Analytics to ingest component demand events. |
| Ingest | [Change Data Capture Ingest](change-data-capture/change-data-capture.md) | Oracle GoldenGate to replicate a committed customer insert to Bronze. |
| Process | [Explore an Apache Iceberg Catalog Server](add-catalog-server/add-catalog-server.md) | A prepared Oracle Data Transforms connection and Iceberg REST catalog to inspect table metadata. |
| Process | [Transform Iceberg Data](process-bronze-to-silver/process-bronze-to-silver.md) | Oracle Data Transforms to prepare telemetry and verify the Silver-stage Oracle output. |
| Process | [Publish Prepared Data to Iceberg](load-to-iceberg/load-to-iceberg.md) | Oracle Data Transforms to publish prepared data and verify the table metadata and committed snapshot. |
| Catalog | [Data Catalog and Table AI Assist](data-catalog/data-catalog.md) | Oracle Data Studio and Table AI Assist to create and verify a reusable lap view. |
| Serve Data | [Engineering Operations Dashboard](operations-dashboard/operations-dashboard.md) | Relational SQL to trace the dashboard observation to the curated telemetry row. |
| Serve Data | [Supply Operations Dashboard](supply-operations-dashboard/supply-operations-dashboard.md) | Relational SQL, component vector search, and a JSON Relational Duality View to review stock and supply risk. |
| Serve Data | [Engineering Component Catalog](cooling-design-catalog/cooling-design-catalog.md) | Relational joins, filters, and aggregation to find a component and review inventory. |
| Serve Data | [Engineering Evidence Search](thermal-event-monitoring/thermal-event-monitoring.md) | Oracle AI Vector Search to retrieve passages and check them against the original report. |
| Serve Data | [Component Demand Sensing](component-demand-sensing/component-demand-sensing.md) | Oracle AI Vector Search to find candidate components and retrieve engineering demand signals. |
| Serve Data | [Engineering Requirements Network](engineering-requirements-network/engineering-requirements-network.md) | Oracle SQL Property Graphs and `GRAPH_TABLE` to retrieve engineering relationships for interactive exploration. |
| Serve Data | [Kit Logistics Map](kit-logistics-map/kit-logistics-map.md) | Oracle Spatial for stored geography and boundary conversion, with browser-side H3 density and schematic map rendering. |
| Serve Data | [Kit Orders & Fulfillment Flow](kit-orders-and-fulfillment/kit-orders-and-fulfillment.md) | Oracle JSON Relational Duality Views to inspect an order as a document, with route details where available. |
| Serve AI | [Engineering Component Discovery](engineering-discovery/engineering-discovery.md) | Oracle AI Vector Search with separate text and image embeddings to find candidates and verify catalog identity. |
| Serve AI | [Ask Your Data](ask-your-data/ask-your-data.md) | Oracle Select AI to inspect generated SQL and compare simulation results. |
| Serve AI | [Racing Operations Agents](racing-operations-agents/racing-operations-agents.md) | A prepared Oracle Select AI Agent to look up sourcing requirements and inspect recorded tool evidence when available. |
| Serve AI | [Procurement & Inventory Predictions](cooling-and-readiness-predictions/cooling-and-readiness-predictions.md) | Oracle Machine Learning for model scoring and component clustering, with SQL linear regression for the requirements forecast. |

Simulation evidence supports a design recommendation. Sourcing approval is a separate decision, and human engineering release requires accepted physical inspection results.

## Configuration and Deployment

- **Managed LiveLabs reservation.** Use the assigned environment. [LiveStack Configuration](livestack-configuration/livestack-configuration.md) explains readiness indicators and the scope of maintenance and reset controls.
- **Independent OCI tenancy.** [Deploy Asterion Racing with Terraform](deploy-livestack-terraform/deploy-livestack-terraform.md) is provisional. The approved standalone release and independent-tenancy rehearsal are pending.
- **Maintainer reference.** The [image-build and host packaging notes](_deploy/ll-asterion-racing/README.md) describe the repository’s deployment source. The image-build release, host payload, and standalone Terraform stack package serve different purposes.

## 75 Minute Engineering Investigation Path

Follow the [75 Minute Engineering Investigation Path](foundation-path/foundation-path.md) to prepare and verify the fuel-pump lap view, compare cooling designs, and check Design B’s sourcing requirements using the prepared Select AI Agent and engineering documents.

## Need Help?

Use [Need Help](need-help/need-help.md) in the workshop for LiveLabs troubleshooting and support.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
