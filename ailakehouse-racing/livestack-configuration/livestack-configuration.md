# LiveStack Configuration

## Introduction

Before starting an Asterion Racing exercise, check the reservation’s service connections and the data required for that exercise. Use **LiveStack Configuration** to review readiness and identify any setup that needs attention.

> **Warning:** Do not use **Reset Lakehouse** or **Seed Lakehouse** during routine workshop exercises. Either control can drop and rebuild the existing `PG` schema, removing learner-created objects and audit records. A schema reset can invalidate saved Foundation checkpoint references even when the checkpoint files remain intact.

Estimated Time: **5 minutes**

### Objectives

- Check the active database connection and service readiness.
- Verify the prepared demo data and the CDC crew baseline.
- Identify when an optional warehouse load or sourcing replay is appropriate.

## Task 1: Check LiveStack Configuration

1. In the sidebar, expand **LiveStack Admin** and select **LiveStack Configuration**.
2. Under **AI Lakehouse Connections**, check the active Autonomous Database service and connected user. Use the displayed `PG` sign-in details when a workshop exercise asks for them.
3. Review **Runtime Check** and expand **Service connection details** if an indicator needs attention.

   ![Active database and LiveStack service status](images/placeholder-asterion-task-1-1.png)

   - **Autonomous Database** reflects the active configured connection and its recorded seed status.
   - **GoldenGate Stream Analytics** checks whether the service can authenticate and find its configured database connection. Check the pipeline separately in the streaming exercise.
   - **OCI GenAI** checks that the configured `PG` AI profile is enabled and has no pending reconciliation. Verify successful model inference in the relevant AI exercise.
   - **Demo data load** reflects the check for required Gold tables and row counts.

Use these indicators to identify setup issues. Verify end-to-end behavior in the relevant workshop exercise.

## Task 2: Verify the demo baseline

1. Under **Demo Maintenance**, review the counts for **Products**, **Demand Signals**, **Orders**, **Product Vectors**, **Spatial Zones**, and **Demand Regions**. Review **Lakehouse demo readiness** separately for catalog and Data Transforms setup.

   ![Demo Maintenance counts and refresh controls](images/placeholder-asterion-task-2-1.png)

2. If you are preparing for [Change Data Capture Ingest](?lab=change-data-capture), check **Baseline Synced**, **Source Rows**, and **Bronze Rows** on the CDC page. A clean baseline contains 24 Asterion engineering crew records in `NETSUITE.CUSTOMERS` and 24 in `PG.BRONZE_NETSUITE_CUSTOMERS`. Prior CDC activity can change the counts.

   Configured startup recovery replaces the rows in both CDC tables with the crew baseline and resets the associated pipeline assets. **Clear Demo Rows** targets CDC demo records in the source and Bronze tables.

3. If setup is incomplete, record the affected service or data and contact workshop support. Use **Verify & Refresh Demo** or **Load Demo Data** only when maintenance is needed in a preparation or recovery reservation. These controls check counts and can write selected missing data. Review the progress messages and final counts for remaining gaps.

## Task 3: Review the optional full warehouse load

1. Expand **Advanced maintenance** and locate **Optional Warehouse Data → Full data set**. Review the table and row counts. The prepared data supports the standard workshop, including the Foundation investigation.

   ![Optional Warehouse Data status and full-load control](images/placeholder-asterion-optional-warehouse-data.png)

2. Use **Load full data set** only in a preparation reservation where the assigned work requires extended CSV-backed tables. The job uses the provisioned Autonomous Database and requires its configured wallet and `PG` access.
3. Check the completion message before querying the optional tables. You can return to this page to check progress. The loader reports a conflict if a populated table has a different row count from its CSV. It commits data per table, so previously completed tables can remain populated if a later table fails.

## Task 4: Clear the sourcing conversation for a replay (Optional)

1. In the sidebar, open **Serve AI → Racing Operations Agents**. On **Engineering Sourcing Assistant**, locate **Conversation**.
2. If you intend to replay the exchange, click **Clear history** and start again with the prompt in [Racing Operations Agents](?lab=racing-operations-agents). The next request starts a new conversation. Persisted agent action records remain available under **Recent Agent Actions**.

   ![Engineering Sourcing Assistant conversation and Clear history control](images/placeholder-asterion-task-4-1.png)

If you are following the [Foundation Event Path](?lab=foundation-path), keep your view and its saved references in the same reservation.

## Conclusion: Business Outcome

The readiness panel gives Asterion Racing a starting point for troubleshooting. Check each exercise’s service and data separately, and reserve maintenance for preparation or recovery.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
