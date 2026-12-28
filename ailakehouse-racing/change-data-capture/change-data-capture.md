# Change Data Capture Ingest

## Introduction

Asterion Racing uses change data capture (CDC) to keep operational data current in the AI Lakehouse between batch loads. Oracle GoldenGate captures committed changes in the source database and applies them to the Bronze mirror.

In this exercise, you’ll review and start a prepared pipeline in GoldenGate Studio, insert a sample customer into a NetSuite-style source database, and verify that the same record reaches Bronze.

Estimated Time: **10 minutes**

### Objectives

In this exercise, you will:

- Identify the NetSuite source and its Bronze mirror.
- Start the prepared CDC pipeline and check its Extract and Replicat.
- Insert a customer and verify the change in Bronze.

## Task 1: Open the Change Data Capture demo

![Ingest menu with Change Data Capture selected](images/placeholder-asterion-task-1-1.png)

1. In the left sidebar, expand **Ingest**.
2. Select **Change Data Capture (GoldenGate Studio)**.
3. Confirm that the page title is **Change Data Capture**.

## Task 2: Review GoldenGate access and CDC readiness

![GoldenGate login area and CDC readiness cards](images/placeholder-asterion-task-2-1.png)

1. Locate **Login information** on the Change Data Capture page.
2. Click **Open GoldenGate** to open GoldenGate Studio in a new browser tab.
3. Sign in with the username and password displayed in the application.
4. Return to the Asterion tab. Confirm that **NetSuite Source DB**, **Oracle GoldenGate Studio Free**, and **ADB Bronze Customer Mirror** show **Ready**.
5. If **CDC Flow** shows **Pending**, check the baseline in Task 3 and the pipeline in Task 4.

## Task 3: Review the source-to-Bronze CDC configuration

![CDC configuration with source, target, and baseline counts](images/placeholder-asterion-task-3-1.png)

1. Locate **GoldenGate Studio CDC Configuration**.
2. Confirm that **Source Table** is `NETSUITE.CUSTOMERS`.
3. Confirm that **Target Table** is `PG.BRONZE_NETSUITE_CUSTOMERS`.
4. Review **Extract** and **Replicat**. Before the first start, either field may show **Created by Studio when started**.
5. Confirm that the page shows **Baseline Synced**. Note **Source Rows** and **Bronze Rows** for comparison in Task 6. A clean baseline contains 24 Asterion crew accounts in each table.

## Task 4: Start the prepared CDC pipeline in GoldenGate Studio

1. Return to the GoldenGate Studio tab.
2. Select **Pipelines**.
3. Open the existing `Asterion_NetSuite_Customers_CDC` pipeline.

   ![Prepared NetSuite CDC pipeline in GoldenGate Studio](images/placeholder-asterion-task-4-1.png)

4. Review the pipeline name and deployment. Click **Start** if the pipeline is stopped. If it is already running, leave it running.

   ![Pipeline details with the Start control](images/placeholder-asterion-task-4-2.png)

5. Wait for the **Pipelines** page to show **RUNNING**.

   ![NetSuite CDC pipeline showing RUNNING](images/placeholder-asterion-task-4-3.png)

6. In the pipeline details, open **Runtime** and confirm that the Extract and Replicat are running.

   ![Runtime view with the Extract and Replicat running](images/placeholder-asterion-task-4-4.png)

7. Return to the Asterion tab and wait for **CDC Flow** to show **Ready**.

## Task 5: Insert a customer change

![Simulate Customer Changes with Insert Customer enabled](images/placeholder-asterion-task-5-1.png)

1. Locate **Simulate Customer Changes**.
2. If the panel asks you to start the pipeline, return to Task 4.
3. Click **Insert Customer** once. The simulator adds a sample customer to NetSuite. Its name and account tier can differ from the crew accounts in the baseline.
4. Wait for the result and note the customer ID beginning with `CDC_DEMO_`. Use that ID to find the same change in Bronze.

## Task 6: Verify the Bronze customer mirror

![Inserted customer in the NetSuite source and Bronze mirror](images/placeholder-asterion-task-6-1.png)

1. Find the new customer ID in the **Source** table, `NETSUITE.CUSTOMERS`.
2. Find the same ID in the **Bronze Mirror** table, `PG.BRONZE_NETSUITE_CUSTOMERS`. Compare the **Account tier** and **Email** values.
3. Check the result in **Simulate Customer Changes**. **Replicated** means the check found that ID in Bronze with the same tier and email. If the result shows **Pending**, watch the refreshed Bronze table for that ID. If it remains absent, check **Runtime** in GoldenGate Studio.
4. Compare **Source Rows** and **Bronze Rows** with the counts you noted in Task 3. From a clean baseline, one insert takes each count from **24** to **25** once replication completes.

For a clean replay, use **Clear Demo Rows** after verification. It removes simulator rows from the source and mirror and preserves the crew baseline.

## Conclusion: Business Outcome

You traced one committed NetSuite insert into Asterion’s Bronze mirror by matching the customer ID, account tier, and email. GoldenGate made that record available in the lakehouse without waiting for a batch load.

Bronze preserves the source record. In later stages, Silver can standardize and validate customer data, and Gold can serve it to dashboards, applications, analytics, and AI agents.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
