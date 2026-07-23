# Brief — Inventory / Warehouse Admin

## Product purpose

A web administration surface for a multi-location pharmacy retailer to understand what is in stock, where it is stored, what needs replenishment, and which batches require attention before expiry. It replaces the referenced bank asset-management use case with day-to-day inventory operations.

The primary screen is a stock list, not an executive analytics dashboard. It should help staff answer four questions quickly:

1. What stock do we have right now?
2. Which warehouse and bin holds it?
3. Which items are low, expiring, quarantined, or out of stock?
4. What should I receive, transfer, count, or reorder next?

## Boss inputs preserved

- Theme name: **“Inventory / warehouse admin with tables.”**
- Reference: the Bank Demo asset-list interface in the supplied screenshot and client frontend repository.
- Language: **“use english.”**
- Domain change: **“change use case to be inventory instead of assets management.”**
- Possible context: **“perhaps retailer or pharmacy warehouse.”**
- Required improvements: **“make better paginations table, make the dropdown to be better as well”** and **“make the sidebar collapsible.”**
- Delivery constraint: **“use html for the themes content … put it in a folder”** and include the Markdown design specification.
- Documentation expansion: include what the product is, who uses it, a UX persona, and a selective UI-component page outside the main demo.

## Product decision

Use a **multi-location pharmacy retailer** as the concrete scenario. Pharmacy inventory creates meaningful operational signals—batch number, expiry, controlled storage, reorder point, and quarantine—without preventing the theme from being adapted to ordinary retail or distribution warehouses.

## Users and context

### Primary persona — Maya Chen, inventory coordinator

- **Role:** Inventory coordinator for a regional pharmacy chain; internal, non-technical operations staff.
- **Age/device:** Typically 28–50; works mainly on a 13–24 inch desktop or warehouse tablet.
- **Environment:** Shared office near the receiving area, interrupted frequently, sometimes wearing gloves, often comparing a physical label with an on-screen row.
- **Goals:** Find an SKU in seconds, confirm the right batch and bin, spot exceptions, and initiate a reorder or transfer without opening multiple pages.
- **Knowledge:** Understands stock, suppliers, batches, and locations; does not think in database or software terminology.
- **Risks:** Selecting the wrong batch, overlooking expiry, confusing available with quarantined stock, or changing filters without realizing the result set changed.

### Secondary persona — Daniel Ortiz, warehouse supervisor

- Reviews exception queues, cycle-count accuracy, inbound receipts, and transfer workload.
- Needs denser summary information and reliable audit cues, but should not dominate the everyday list screen.

### Tertiary persona — Priya Shah, pharmacy operations manager

- Uses the same interface occasionally to review stock health across locations and export a filtered list.
- Needs clear language and confidence without training on the system.

## Experience intent

**Should feel:** precise, calm, dependable, operational, quietly distinctive.

**Must not feel:** like a bank portal, playful, futuristic, marketing-heavy, or like a generic blue Bootstrap admin.

**Density:** balanced-to-dense. Show enough rows to support scanning, but preserve strong row rhythm, whitespace around controls, and clear exception states.

**Platform:** responsive web; desktop first, tablet important, mobile supported for lookup and light actions.

**Theme:** light by default. Dark mode is out of scope for this bundle.

## Information architecture

- Overview
- Inventory (active)
- Purchase orders
- Receiving
- Transfers
- Cycle counts
- Suppliers
- Reports
- Settings

The main inventory page contains:

- Page title, warehouse context, and primary “Add item” action.
- Four compact stock-health summaries.
- Search and filters for category, stock state, and warehouse.
- Inventory table with item/SKU, category, warehouse/bin, available stock, batch/expiry, state, and row actions.
- Clear result count, rows-per-page control, and bounded pagination.

## Functional states

- Default populated table.
- Filtered result state and removable filter chips.
- Empty filtered state.
- Open custom dropdown state.
- Sidebar expanded, collapsed, and mobile drawer states.
- Pagination at first, middle, and last pages.
- Status badges that never rely on color alone.

## Technical constraints

- Final artifacts are self-contained HTML/CSS/JS with no build step.
- Inline SVG icons; no icon-font dependency.
- Google Fonts may enhance the preview, but resilient fallback stacks are required.
- Keyboard navigation, visible focus, Escape-to-close overlays, and reduced-motion handling.
- The final `design.md` uses Stitch-style YAML tokens plus human-readable rationale.
