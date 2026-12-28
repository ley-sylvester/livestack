# Batch and File Loading

Load the component master extract from OCI Object Storage into the Bronze layer using Oracle Data Studio. The Iceberg transformation supplies race telemetry separately.

## Load the source file

1. Click **Open Data Studio** and sign in as `PG` using the displayed login information. In Database Actions, open **Data Studio → Data Load → Load Data**.
2. Select **Cloud Store**. Click **Copy URL** under **Object Storage prefix** in LiveStack. Under **Select Cloud Store Location or enter public URL**, paste the supplied pre-authenticated request (PAR) URL into the **Enter an object store URL** field and press **Enter**. The PAR grants temporary read access to the supplied prefix without requiring public bucket access. Add only `product_master_raw.csv` to the job.
3. Open **Review Settings**. Confirm the `PG` schema, **Table Name** `PRODUCT_MASTER_RAW`, **Column header row**, and **Field delimiter** set to **Comma**. If the table already exists, use an unused practice table such as `PRODUCT_MASTER_RAW_DEMO`.
4. Preview the 14 source columns, close the settings dialog, and click **Start**. Check the accepted and rejected row counts.
5. In the SQL worksheet, run the query for the table you loaded. If you used a practice table, replace `PRODUCT_MASTER_RAW` with that table name.

    ```sql
    SELECT COUNT(*) AS loaded_rows,
           COUNT(DISTINCT UPPER(TRIM(raw_sku))) AS normalized_skus
    FROM PRODUCT_MASTER_RAW;
    ```

6. For one complete load into an empty table, confirm **91 loaded rows** and **88 distinct normalized SKUs**.

## Check a reload

Before retrying a load, review the load history, source URL, selected filename, and target action. Appending the same file can duplicate records.

If Data Studio reports `ORA-20011: Invalid object URI`, record the job ID, time, and operation. Compare the saved file selection with a fresh listing from the current Object Storage prefix. Keep the access URL private. Check the existing Bronze table to verify the result of the initial load.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
