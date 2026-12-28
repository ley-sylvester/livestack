# Engineering Requirements Network

## Introduction

**Asterion Racing** uses the Engineering Requirements Network to trace a cooling design to its required component, inspections, and test plan. In this scene, you will follow Design B to the revised mounting bracket and check what the plan requires for each completed kit.

Oracle AI Database uses the SQL/PGQ `GRAPH_TABLE` operator to retrieve directed, single-edge relationships from the `AIEL_ENGINEERING_GRAPH` SQL property graph. The browser draws the returned relationships and lets you explore them by selecting nodes.

Estimated Time: **10 minutes**

### Objectives

In this scene, you will:

- Identify the part and inspections required by Design B.
- Follow an indirect dependency and examine it from the receiving node.
- Verify the required checks in the original test plan.

## Task 1: Open the Engineering Requirements Network

![Serve Data menu with Engineering Requirements Network](images/placeholder-asterion-task-1-1.png)

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Engineering Requirements Network**.
3. Confirm that the page heading is **Design dependencies**.

## Task 2: Inspect Design B’s outgoing relationships

![Design B with its outgoing part and inspection relationships](images/placeholder-asterion-task-2-1.png)

1. Select **Design B** if it is not already selected.
2. In the relationship list, identify **requires part → BRACKET-B**.
3. Find the two **requires check** relationships to **Mounting inspection** and **Leak test**.

## Task 3: Follow an indirect inspection dependency

![Mounting inspection linked to Inspection qualification](images/placeholder-asterion-task-3-1.png)

1. From **Design B**, click **Explore Mounting inspection**.
2. Find the outgoing **requires** relationship to **Inspection qualification**.
3. Trace the indirect path in the display by following two returned relationships: **Design B → Mounting inspection → Inspection qualification**.
4. Click **Explore Inspection qualification**.

## Task 4: Review the incoming relationship

![Inspection qualification with its incoming relationship](images/placeholder-asterion-task-4-1.png)

1. With **Inspection qualification** selected, read the incoming relationship. **Mounting inspection** requires this qualification.
2. If needed, use **Zoom in** and **Zoom out** to inspect the graph. These controls change the display scale. **Reset graph** restores the initial scale and selection.
3. With the qualification selected, click **Explore Mounting inspection** to return to the check.

## Task 5: Verify the checks against the test plan

1. Under **Mounting inspection**, locate **documented in** and click **Explore TP-B-01**.
2. Confirm that the selected test plan has incoming **documented in** links from **Mounting inspection** and **Leak test**. Read each relationship from the check to the plan.

   ![Required check linked to the TP-B-01 test plan](images/placeholder-asterion-task-5-1.png)

3. Open **Serve Data → Engineering Evidence Search**. In **Search the engineering evidence**, enter:

   ```text
   <copy>
   What mounting inspection and leak test are required for a completed Design B kit?
   </copy>
   ```

4. Click **Search** and check that the result identifies `TP-B-01.pdf`. Click **View Source Document ↗** and confirm that each completed Design B kit requires a mounting inspection and a leak test before human engineering release.

   ![TP-B-01 PDF showing the required mounting inspection and leak test](images/placeholder-asterion-task-5-original-test-plan.png)

The graph identifies the required checks and links them to the test plan. Document retrieval provides the supporting passage and a link to the original PDF.

The component catalog can show stock availability. Sourcing approval authorizes obtaining the part. Human engineering release requires accepted inspection results for each completed kit.

If you are following the [Foundation Event Path](?lab=foundation-path), keep `TP-B-01` as the source for the required checks in your sourcing discussion. The [Engineering Evidence Search lab](?lab=thermal-event-monitoring) covers the document retrieval workflow in more detail.

## Conclusion: Business Outcome

Asterion Racing can trace Design B’s part and inspection requirements, identify the qualification needed for mounting inspection, and verify the requirements against the original test plan.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
