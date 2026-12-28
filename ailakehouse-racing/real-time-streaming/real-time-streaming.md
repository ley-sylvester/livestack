# Real-Time Streaming Ingest

## Introduction

**Asterion Racing** uses component demand signals to see changing requirements before the next report. A signal might record an assembly site checking stock for a fuel-pump assembly or an engineering crew looking up a mounting bracket.

Apache Kafka carries these synthetic events to **Oracle GoldenGate Stream Analytics**, which processes them through a prepared pipeline and writes them to the **Bronze** layer of the AI Lakehouse.

In this scene, you will start and stop the signal generator and verify that one of its events reaches Bronze.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Identify the Kafka source and Bronze target.
- Start and stop the component demand-signal generator.
- Verify that a generated event reaches Bronze.

## Task 1: Open the Real-Time Streaming demo

![Ingest menu with Real-Time Streaming](images/placeholder-asterion-task-1-1.png)

1. In the left sidebar, expand **Ingest**.
2. Select **Real-Time Streaming**.
3. Confirm that the page title is **Real-Time Streaming**.

## Task 2: Review GoldenGate Stream Analytics access

![Open OSA and streaming readiness cards](images/placeholder-asterion-task-2-1.png)

1. Click **Open OSA** to open GoldenGate Stream Analytics in a new browser tab.
2. Sign in with the credentials displayed under **Login information**.
3. Locate the prepared `PeakGear_Realtime_Demand_Pipeline` and confirm that it is published and running. Leave the pipeline configuration in place.

   ![Prepared demand pipeline published and running in Oracle GoldenGate Stream Analytics](images/placeholder-asterion-task-2-published-osa-pipeline.png)

4. Return to the Asterion Racing tab. Confirm that **Signal Generator**, **GoldenGate Stream Analytics**, and **AI Lakehouse Bronze Target** show **Ready**.

## Task 3: Confirm the Kafka-to-Bronze pipeline values

![OSA Pipeline Inputs with the Kafka source and Bronze target](images/placeholder-asterion-task-3-1.png)

1. Locate **OSA Pipeline Inputs**.
2. Confirm **Kafka Bootstrap** is `localhost:19092` and **Kafka Topic** is `peakgear.demand.signals.raw`.
3. Confirm **ADB Connection** is `PeakGear_ADB`.
4. Confirm **Target Table** is `PG.BRONZE_DEMAND_SIGNALS`.
5. After checking the prepared pipeline in OSA, select **OSA pipeline has been created** if it is unchecked. This confirms the pipeline for the generator controls.

## Task 4: Start the live component demand-signal stream

![Running generator controls and a recent LIVE signal ID](images/placeholder-asterion-task-4-component-demand-stream.png)

1. Under **Generator Control**, click **Prepare Topic**.
2. Click **Start Stream** and confirm that the generator shows **Running**.
3. Let several events run through the pipeline. Watch **Events Produced** and **Lakehouse Rows** for progress. The counters can differ because of prior runs or ingestion lag.
4. Under **Recent Demand Signals**, note a new `LIVE-` signal ID and its message, region, and displayed score.
5. Click **Stop** and confirm that the signal generator shows **Stopped**. The OSA pipeline remains running so events already sent can reach Bronze.

## Task 5: Verify the Bronze demand signals

1. In Asterion Racing, open **Ingest → Batch & File Loading (Data Studio)**. Click **Open Data Studio** and sign in with the displayed `PG` credentials. In the Database Actions Launchpad, select **Development → SQL → Open**.
2. Run the query below. Replace `YOUR_LIVE_SIGNAL_ID` with the signal ID you noted in Task 4.

   ```sql
   <copy>
   SELECT signal_id, signal_text, region, criticality_score
   FROM PG.BRONZE_DEMAND_SIGNALS
   WHERE signal_id = 'YOUR_LIVE_SIGNAL_ID';
   </copy>
   ```

3. Confirm that the query returns one row and that the message, region, and score match the generated event.

   ![SQL worksheet with the matching LIVE event in Bronze](images/placeholder-asterion-task-5-verify-bronze-signal.png)

If the row has yet to arrive, give the pipeline time to process the event and rerun the query.

For a clean replay only, use **Clear Live Rows** after stopping the generator and allowing events already sent to reach Bronze. This removes all `LIVE-` rows from the Bronze target, including rows from earlier runs.

## Conclusion: Business Outcome

Real-time streaming gives Asterion Racing earlier visibility into changing component demand. Bronze preserves the raw events. In later stages, Silver can standardize and enrich them, and Gold can serve them to procurement, inventory, and planning applications.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
