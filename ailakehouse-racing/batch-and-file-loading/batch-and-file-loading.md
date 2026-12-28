# Batch and File Loading Ingest

## Introduction

**Asterion Racing** receives some data continuously and other data in files. Streaming handles live events, while batch loading brings in files such as component master extracts and inventory snapshots.

This scene loads a component master file into the **Bronze** layer before the data is cleaned or reshaped. Bronze preserves the source records so that later processing can be traced back to the file.

The example uses `product_master_raw.csv`. It contains component identifiers, names, categories, prices, costs, and weights used in procurement and inventory planning.

**Oracle Database Actions Data Studio** provides the **Data Load** workflow. It reads the component master CSV from **OCI Object Storage** and writes it to a Bronze table.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Bring a component master file into the Bronze layer.
- Review the file and its settings before loading it.
- Start the file load.
- Verify the row count and distinct normalized SKUs in the Bronze table.

## Task 1: Open the Batch & File Loading demo

![Ingest menu with Batch & File Loading](images/placeholder-asterion-task-1-1.png)

Open the **Batch & File Loading** demo:

1. In the left sidebar, expand **Ingest**.
2. Select **Batch & File Loading (Data Studio)**.
3. Confirm that the page displays **Load Bronze data with Data Studio**.

## Task 2: Open Data Studio from the LiveStack page

![Open Data Studio button on the Batch & File Loading page](images/placeholder-asterion-task-2-1.png)

Open **Data Studio** from the LiveStack page:

1. Click **Open Data Studio**.
2. Sign in to Database Actions with the displayed `PG` username and password.
3. Keep the LiveStack tab open so you can copy the Object Storage URL in Task 4.

## Task 3: Choose Data Load in Database Actions

![Load Data tile in Data Studio](images/placeholder-asterion-task-3-1.png)

Choose **Data Load** in **Database Actions**:

1. In Database Actions, open **Data Studio**.
2. Select **Data Load**.
3. Click the **Load Data** tile to start a new loading job.

## Task 4: Enter the Object Storage PAR URL

![Cloud Store URL field and Bronze file list](images/placeholder-asterion-task-4-cloud-store-par.png)

Enter the Object Storage pre-authenticated request (PAR) URL:

1. Select **Cloud Store**.
2. Return to the LiveStack tab. Under **Object Storage prefix**, click **Copy URL**.
3. In Data Studio, locate **Select Cloud Store Location or enter public URL**. Paste the PAR URL into the **Enter an object store URL** field.
4. Press **Enter** to list the available Bronze files.
5. If the **No Credential Found** banner appears, continue. The PAR grants temporary read access to the supplied prefix without requiring public bucket access.

## Task 5: Select the component master CSV

![Cloud Store file list with product_master_raw.csv selected](images/placeholder-asterion-task-5-select-component-master.png)

Select the component master CSV:

1. In the Cloud Store file list, locate `product_master_raw.csv`.
2. Select only `product_master_raw.csv` for this walkthrough.

## Task 6: Add the file and review settings

![Component master job card with Review Settings](images/placeholder-asterion-task-6-review-settings.png)

Add the file and review the load settings:

1. Double-click `product_master_raw.csv`, or drag it into the loading job panel.
2. Confirm that the job card shows `product_master_raw.csv`.
3. Click **Review Settings**.

## Task 7: Confirm the Bronze table name and CSV header

![Table Name, Column header row, and Field delimiter settings](images/placeholder-asterion-task-7-target-and-csv-settings.png)

Confirm the Bronze table name and CSV header settings:

1. Confirm that the destination schema is `PG` and **Table Name** is `PRODUCT_MASTER_RAW`.
2. Confirm that **Column header row** is checked.
3. Confirm that **Field delimiter** is **Comma**.
4. If `PRODUCT_MASTER_RAW` already exists, use an unused practice table name such as `PRODUCT_MASTER_RAW_DEMO`. Use that name in Task 10.

    ```text
    <copy>
    PRODUCT_MASTER_RAW_DEMO
    </copy>
    ```

## Task 8: Preview the component master file

![Component master preview with SKUs, prices, costs, and weights](images/placeholder-asterion-task-8-component-master-preview.png)

Preview the component master file before loading it:

1. Select **Preview**.
2. Confirm that the preview shows 14 source columns and that fields such as `RAW_SKU`, `PRODUCT_NAME`, `CATEGORY`, `LIST_PRICE`, `COST`, and `WEIGHT_KG` appear in separate columns.
3. Close the settings dialog after the preview and table settings look correct.

## Task 9: Start the load

![Start button for the component master loading job](images/placeholder-asterion-task-9-start-component-load.png)

Start the file load:

1. Confirm that the job card still shows `product_master_raw.csv`.
2. Click **Start**.
3. Wait for Database Actions to finish the load. Confirm that the job completed successfully and check the accepted and rejected row counts.

## Task 10: Verify the loaded Bronze table

![SQL worksheet for verifying the Bronze load](images/placeholder-asterion-task-10-1.png)

Verify the loaded **Bronze** table:

1. Return to the Database Actions Launchpad.
2. Open **Development**.
3. Select **SQL**.
4. Click **Open**.
5. Run the query for the table you loaded. If you used a practice table in Task 7, replace `PRODUCT_MASTER_RAW` with that table name.

    ```sql
    <copy>
    SELECT COUNT(*) AS loaded_rows,
           COUNT(DISTINCT UPPER(TRIM(raw_sku))) AS normalized_skus
    FROM PRODUCT_MASTER_RAW;
    </copy>
    ```

6. For one complete load into an empty table, confirm **91 loaded rows** and **88 distinct normalized SKUs**. The query trims spaces and ignores case when counting SKUs. The source values remain in Bronze.

## Conclusion: Business Outcome

Batch and file loading gives Asterion Racing a repeatable way to bring component master extracts into the AI Lakehouse. Bronze preserves the source records. Silver can standardize component identifiers and validate attributes. Gold can serve that data to procurement, inventory, and engineering applications.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
