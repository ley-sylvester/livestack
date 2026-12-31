# Component Demand Sensing

## Introduction

Asterion Racing reviews engineering demand signals to decide which teams need a stock check and which components may need sourcing follow-up. **Component Demand Sensing** uses Oracle AI Vector Search to find relevant catalog components and engineering bulletins from a description of the need.

Estimated Time: **10 minutes**

### Objectives

- Find candidate components by demand intent.
- Narrow engineering signals by priority, channel, and requesting team.
- Search signal text by meaning and use a bulletin to decide what to check next.

### Prerequisites

Open the Asterion Racing application from your [LiveLabs reservation](?lab=getstarted).

## Task 1: Open Component Demand Sensing

1. In the Asterion Racing sidebar, expand **Serve Data**.
2. Select **Component Demand Sensing** and confirm the page heading. Locate **Find Demand Patterns** above **Engineering Demand Signals**.

   ![Serve Data menu with Component Demand Sensing selected](images/placeholder-asterion-task-1-demand-sensing.png)

## Task 2: Search by demand intent

1. In **Find Demand Patterns**, expand **Suggested searches** and select **fuel-pump mounting bracket**. To enter it manually, paste the following and click **Search**.

   ```text
   <copy>
   fuel-pump mounting bracket
   </copy>
   ```

2. Review the ranked candidates. Look for **Velocityworks BRACKET-B** among the results and compare its category and mention count with another candidate. Use [Engineering Component Catalog](?lab=cooling-design-catalog) to confirm exact component identity.

   ![Ranked component results and cosine similarity for the mounting bracket search](images/placeholder-asterion-task-2-ranked-demand-patterns.png)

Oracle Database uses `VECTOR_EMBEDDING` with `ALL_MINILM_L12_V2` to generate a 384-dimensional query vector. It compares that vector with stored vectors in `PRODUCT_EMBEDDINGS` using cosine distance and requests approximate nearest matches. The displayed similarity score measures how closely a candidate matches the query.

## Task 3: Review and filter engineering demand signals

1. In **Engineering Demand Signals**, set **Communication channel** to **Threads**. If **Powertrain Team** is listed under **Requesting team**, select it and look for its Design B bulletin. Try **Demand priority** to see how another filter affects the visible signals. The filters apply together.
2. Open **Signal details** on a returned card. Read the request and compare it with **Recommended Action**. The application derives the recommendation from the signal’s priority or wording. Decide what you would verify before acting.

   ![Engineering demand signal with channel, team, and priority filters](images/placeholder-asterion-task-3-filtered-engineering-signals.png)

3. Select **Clear filters**.

## Task 4: Search engineering signals by intent

1. In **Search demand signals**, enter the following and click **Search signals**.

   ```text
   <copy>
   Design B mounting bracket sourcing and kit inspection requirements
   </copy>
   ```

2. Look for the Design B bulletin linking `BRACKET-B`, sourcing approval, and the test plan. Check the bulletin text and note a follow-up supported by that text. Results depend on the indexed signals and the records visible to your demo user.

   ![Semantic signal results for Design B bracket sourcing and inspections](images/placeholder-asterion-task-4-semantic-design-b-signals.png)

3. Apply a feed filter again. In search mode the browser filters the top 20 semantic matches returned by Oracle. If the filter leaves no matches, select **Clear filters**, then enter the prompt and run the search again.

The signal search uses the same in-database `ALL_MINILM_L12_V2` model and requests approximate cosine matches against `SIGNAL_EMBEDDINGS`. If the search reports an error, clear the search and use the feed to inspect available signals. The feed is a separate browsing path. Use [Engineering Evidence Search](?lab=thermal-event-monitoring) to verify information in the original engineering PDFs.

## Conclusion: Business Outcome

Asterion Racing can use demand signals to identify which components and teams need follow-up. Use the signals to prioritize checks, then verify stock and sourcing evidence before making procurement or engineering release decisions.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
