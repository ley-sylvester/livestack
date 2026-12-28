# Engineering Evidence Search

## Introduction

Both **Asterion Racing** cars experienced reduced power during the race. The fuel-pump observation for car `01` on lap `46` gives engineers a specific record to investigate.

**Oracle AI Vector Search** retrieves engineering report passages by meaning. Use **Engineering Evidence Search** to find the relevant passage, open its source PDF, and check what the report establishes about the incident.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Retrieve a passage about the lap-46 fuel-pump observation.
- Verify the recorded measurements in the original engineering report.
- Distinguish the observation about both cars from the measurements recorded for car `01`.

## Task 1: Open Engineering Evidence Search

![Serve Data menu with Engineering Evidence Search](images/placeholder-asterion-task-1-1.png)

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Engineering Evidence Search**.
3. Confirm that the page heading is **Find the fuel-pump evidence**.

## Task 2: Search for the lap-46 observation

![Lap-46 pressure and flow question in the search field](images/placeholder-asterion-task-2-1.png)

1. Expand **Suggested questions** and select the pressure-and-flow question, or paste it into **Search the engineering evidence**:

   ```text
   <copy>
   What happened to fuel pressure and flow on lap 46?
   </copy>
   ```

2. Click **Search**.
3. Review the document reference, source filename, and **Nearest retrieved passage**.

Oracle Database uses `VECTOR_EMBEDDING` with `ALL_MINILM_L12_V2` to embed the question. It ranks the stored passage embeddings by cosine distance and returns the closest passage. Highlighting marks matching words after retrieval. The page displays existing source text. In a retrieval-augmented generation (RAG) workflow, an LLM would use that text to generate an answer. This exercise ends at retrieval.

If the page reports a search error or **No indexed engineering passages returned**, the search has produced no passage to verify.

## Task 3: Verify the original engineering report

![Retrieved report passage and View Source Document link](images/placeholder-asterion-task-3-1.png)

1. Look for **ENG-RPT-01** and **Source file: ENG-RPT-01.pdf**. The result heading is **Lap 46 fuel-pump temperature, pressure and flow**.
2. If the passage is from another document or does not address the observation, enter the more specific question below, click **Search**, and check the source again.

   ```text
   <copy>
   What fuel pressure and flow were recorded for car 01 on lap 46?
   </copy>
   ```

3. Once the result identifies `ENG-RPT-01.pdf`, click **View Source Document ↗** to open the original report.
4. Find the observation for car `01` on lap `46`. The report records **138 °C** against a **125 °C** operating limit, **3.2 bar** pressure, and **74 L/h** flow. The temperature was **13 °C above the limit**.

   ![Original ENG-RPT-01 PDF with the lap-46 fuel-pump observation](images/placeholder-asterion-task-3-original-engineering-report.png)

## Task 4: Evaluate the scope of the evidence

![Retrieved evidence for the power reduction](images/placeholder-asterion-task-4-1.png)

1. Return to **Engineering Evidence Search**. Select the power-reduction question under **Suggested questions**, or enter it in **Search the engineering evidence**:

   ```text
   <copy>
   What did the engineers observe when the cars reduced power?
   </copy>
   ```

2. Click **Search** and check the returned source against the report you opened.
3. Summarize the evidence from `ENG-RPT-01`. The power reduction affected both cars. The temperature, pressure, and flow readings describe car `01` on lap `46`. The report leaves the mechanical cause unresolved.

If you are following the [Foundation Event Path](?lab=foundation-path), keep `ENG-RPT-01` as your source reference for the evidence discussion. The [Ask Your Data](?lab=ask-your-data) lab covers the separate comparison of cooling-design simulations.

## Conclusion: Business Outcome

Asterion Racing can trace a search result back to the original engineering report before using it in an investigation. The report records the lap-46 temperature exceedance and gives the team a starting point for investigating the power reduction.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
