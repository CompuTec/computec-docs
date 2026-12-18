---
sidebar_position: 14
---

# CompuTec Production Process Flow (PPF) Plugin

Below are the release notes for CompuTec Production Process Flow (PPF) Plugin, highlighting new features, improvements, and bug fixes in this release.

## CompuTec PPF 3.2612.1

**Release Date: 18 December 2026**

**Requirements**:

- CompuTec AppEngine 3.2605.1 or later
- CompuTec ProcessForce 3.0.0.351 or later <!-- TODO: verify the ProcessForce version format with developers -->

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | Relationship Map – Search | **You can now find nodes on the Relationship Map by the values shown on them**, not only by document type. When you select a suggestion or press **Enter**, the map selects the node and scrolls to it. [Read more](/docs/processforce/processforce-plugins/mrp/mrp-2-5/relationship-map) |
| Fixed | Relationship Map – Opening from Documents | When you open the Relationship Map for a document line, for example on a Sales Order, the map now finds and scrolls to the current node and finishes loading without errors. |
| Fixed | Relationship Map – Recommendation Nodes | Recommendation nodes are now labeled **Recommendation** in your language instead of showing an internal name, and the node is wide enough for the whole label. |
| Fixed | Process Flow | The **Process Flow** graph displays correctly again, without the `t.split is not a function` error. Progress nodes and the progress chart also display correctly. |
| Fixed | Translations | Duplicate entries were removed from the plugin translations, so each label is always shown with the same text in every language. |

## CompuTec PPF 3.2605.1

**Release Date: 8 May 2026**

| Issue Type | Component | Release Note |
| --- | --- | --- |
| Fixed | PFI | Added missing translation for the **Add Default Lines** label in **CompuTec PFI**. |
| Fixed | PPF | Improved window sizing and layout in **Document Details**, making content fully visible and easier to read. |
| Fixed | MRP, PPF | Fixed intermittent issues where the **Order Recommendation Relationship Map** appeared empty. |
| Fixed | MRP, PPF | Fixed missing **Due Date** values in the **Order Recommendation Relationship Map**. |
