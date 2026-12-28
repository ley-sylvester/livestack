# Engineering Component Discovery

## Introduction

Asterion Racing engineers can describe what a component needs to do before they know its designation or catalog SKU. In this lab, you will use Oracle AI Vector Search to find candidates by function, optionally search with a reference image, and verify the revised mounting bracket for Design B.

Estimated Time: **10 minutes**

### Objectives

- Find engineering components with a plain-language search.
- Optionally find visually similar components using a reference image.
- Verify a component’s engineering designation and catalog SKU.

## Task 1: Open Engineering Component Discovery

1. In the Asterion Racing sidebar, expand **Serve AI**.
2. Select **Engineering Component Discovery**.
3. Confirm that the page heading is **Engineering Component Discovery**.

   ![Engineering Component Discovery under Serve AI](images/placeholder-asterion-task-1-1.png)

## Task 2: Search by engineering intent

1. Under **Find engineering parts by function**, expand **Suggested searches** and select the Design B search. To enter it manually, paste the following into **Search by engineering function** and click **Search**.

   ```text
   <copy>
   Find a component that secures the fuel pump to the Design B mount.
   </copy>
   ```

2. Review the ranked cards and their **Text cosine similarity** scores. Look for **Velocityworks BRACKET-B** and note its SKU and category for Task 4.

   ![Ranked component results for the Design B search](images/placeholder-asterion-task-2-1.png)

Oracle Database uses `VECTOR_EMBEDDING` with `ALL_MINILM_L12_V2` to prepare vectors from component names, categories, and descriptions. Private AI Services embeds your query with `all-minilm-l12-v2`. Oracle gives priority to indexed text that names the requested design and ranks results within each group by cosine distance using `VECTOR_DISTANCE`.

## Task 3: Search with a reference image (Optional)

If the page reports that no component photographs are registered, continue to Task 4.

1. On the **Velocityworks BRACKET-B** card, click **Try a sample image** to search with the supplied illustration. If the card has no sample control, use the sample offered under **Find components by photograph**, if available.

   To use your own reference image instead, click **Upload JPG or PNG**, choose an image you have permission to submit, and click **Find Similar**.

2. Under **Visual matches for uploaded image**, review the component names, SKUs, and **Image cosine similarity** scores.

   ![Reference image and ranked visual component matches](images/placeholder-asterion-task-3-1.png)

Private AI Services uses `clip-vit-base-patch32-img` to embed both the catalog images and the submitted image. Oracle ranks each component by the cosine distance of its closest image. Text and image search use separate embedding spaces. Interpret each score within its own search mode as a measure of similarity. Engineering confidence and compatibility require separate evidence.

## Task 4: Verify the component identity

1. Use the candidate details from Task 2 to confirm **Velocityworks BRACKET-B**, SKU `SKU-100001`, in **Pump Mounting**. Its description identifies it as the revised mounting bracket required by Design B under `SPEC-B`.

   ![BRACKET-B card showing SKU-100001 and Pump Mounting](images/placeholder-asterion-task-4-1.png)

2. If you ran the image search and `BRACKET-B` appears, match it by SKU. To confirm the catalog record or review availability by facility, see [Engineering Component Catalog](?lab=cooling-design-catalog).

Use the supplied illustrations to discover candidates, the catalog SKU to verify the component record, and the controlled specification to verify the design requirement. Compatibility and approval for installation require engineering verification.

## Conclusion: Business Outcome

Asterion Racing can use a description or reference image to find candidate components. The component designation and SKU connect a candidate to its catalog record so engineers can verify which part they found.

## Acknowledgements

- **Author** - Ley Sylvester
- **Contributor** - Kevin Lazarz, Anthony Marino
- **Last Updated By/Date** - Ley Sylvester December 2026
