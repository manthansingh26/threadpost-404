# Graph Report - hack404  (2026-11-29)

## Corpus Check
- 27 files · ~58,858 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 3 file(s) not represented in the graph (top: (none) 2, .css 1)

## Summary
- 206 nodes · 212 edges · 36 communities (17 shown, 19 thin omitted)
- Extraction: 99% EXTRACTED · 1% INFERRED · 0% AMBIGUOUS · INFERRED: 2 edges (avg confidence: 0.85)
- Token cost: 0 input · 0 output

## Community Hubs (Navigation)
- 404 Interaction Logic
- Build And Audit Tooling
- Route Recovery Resolver
- Strict TypeScript Settings
- 404 Visual Design
- Route And HTTP Contract
- Production Preview Server
- Public Destination Links
- First Delivery Story
- Test And Preview Commands
- Build Dependencies
- Stamp Gallery Content
- Mobile Recovery Experience
- Destination Navigation
- Safe Recovery Principles
- Route Choice Rationale
- Conservative Route Matching
- Courier Delivery Illustration
- Pip Reading Artwork
- Route Desk Map
- Missing Address Content
- Theme Attribution
- Pocket Post Office Brand
- Return Navigation
- AI Assisted Authorship
- Courier Mascot
- Waving Pip Artwork
- Compass Postmark Artwork
- Cloudflare Deployment Guide
- Postal Spider Mascot
- THREADPOST Brand

## God Nodes (most connected - your core abstractions)
1. `compilerOptions` - 10 edges
2. `scripts` - 8 edges
3. `resolveRecovery()` - 7 edges
4. `Real route manifest` - 7 edges
5. `Destination route book` - 7 edges
6. `Pip’s Route Desk Map` - 7 edges
7. `@playwright/test` - 4 edges
8. `createPreviewServer()` - 4 edges
9. `selectDestination()` - 4 edges
10. `deliver()` - 4 edges

## Surprising Connections (you probably didn't know these)
- `The first delivery letter` --references--> `The first delivery`  [EXTRACTED]
  archive/index.html → archive/first-delivery/index.html

## Import Cycles
- None detected.

## Hyperedges (group relationships)
- **Six real THREADPOST destination routes** — readme_home_route, readme_gallery_route, readme_archive_route, readme_first_delivery_route, readme_about_route, readme_contact_route [EXTRACTED 1.00]
- **Six real destinations on Pip’s route map** — 404_home_destination, 404_gallery_destination, 404_archive_destination, 404_first_delivery_destination, 404_about_destination, 404_project_notes_destination [EXTRACTED 1.00]
- **Three principles for Pip’s route desk** — about_index_real_route_book, about_index_human_sized_guess, about_index_private_address [EXTRACTED 1.00]
- **Three original THREADPOST stamps** — gallery_index_lost_thread_stamp, gallery_index_pocket_post_office_stamp, gallery_index_pip_on_the_move_stamp [EXTRACTED 1.00]
- **Six Real Destinations on Pip’s Map** — artifacts_screenshots_threadpost_404_desktop_post_office, artifacts_screenshots_threadpost_404_desktop_stamp_gallery, artifacts_screenshots_threadpost_404_desktop_letter_archive, artifacts_screenshots_threadpost_404_desktop_first_delivery, artifacts_screenshots_threadpost_404_desktop_about_pip, artifacts_screenshots_threadpost_404_desktop_project_notes [EXTRACTED 1.00]
- **Mobile 404 Recovery Choices** — artifacts_screenshots_threadpost_404_mobile_address_suggestion, artifacts_screenshots_threadpost_404_mobile_six_route_map, artifacts_screenshots_threadpost_404_mobile_destination_search [EXTRACTED 1.00]
- **Courier Delivery Scene** — public_images_pip_delivering_4f8c310f_pip_courier, public_images_pip_delivering_4f8c310f_letter, public_images_pip_delivering_4f8c310f_dotted_delivery_trail [EXTRACTED 1.00]
- **Pip Reading a Letter** — public_images_pip_reading_5fe406c3_illustration, public_images_pip_reading_5fe406c3_pip, public_images_pip_reading_5fe406c3_letter [EXTRACTED 1.00]

## Communities (36 total, 19 thin omitted)

### Community 0 - "404 Interaction Logic"
Cohesion: 0.07
Nodes (33): addressLine, chosenRoute(), clearDeliveryAnimation(), clue, completionStamp, deliver(), deliverButton, deliveryExplanation (+25 more)

### Community 1 - "Build And Audit Tooling"
Cohesion: 0.10
Nodes (16): description, name, private, type, version, @axe-core/playwright, chrome-launcher, lighthouse (+8 more)

### Community 2 - "Route Recovery Resolver"
Cohesion: 0.16
Nodes (15): addressCopy(), DIALOGUES, editDistance(), EXPLICIT_ALIASES, hashAddress(), normalizePathname(), RecoveryKind, RecoveryResult (+7 more)

### Community 3 - "Strict TypeScript Settings"
Cohesion: 0.17
Nodes (11): compilerOptions, forceConsistentCasingInFileNames, lib, module, moduleResolution, noEmit, skipLibCheck, strict (+3 more)

### Community 4 - "404 Visual Design"
Cohesion: 0.22
Nodes (10): About Pip, The First Delivery, Letter Archive, THREADPOST Lost and Found 404 Page, Pip’s Route Desk Map, The Post Office, Project Notes, THREADPOST Desktop 404 Recovery Screenshot (+2 more)

### Community 5 - "Route And HTTP Contract"
Cohesion: 0.20
Nodes (10): THREADPOST missing-page recovery, About route /about/, Letter archive route /archive/, Project notes route /contact/, First delivery route /archive/first-delivery/, Stamp gallery route /gallery/, Home route /, HTTP 404 behavior for unmatched paths (+2 more)

### Community 6 - "Production Preview Server"
Cohesion: 0.29
Nodes (5): applyHeaders(), createPreviewServer(), MIME_TYPES, projectRoot, safeRequestPath()

### Community 7 - "Public Destination Links"
Cohesion: 0.25
Nodes (8): About Pip destination /about/, Letter archive destination /archive/, Destination route book, Envelope clue, First delivery destination /archive/first-delivery/, Stamp gallery destination /gallery/, Home destination /, Project notes destination /contact/

### Community 8 - "First Delivery Story"
Cohesion: 0.25
Nodes (7): The first delivery, Homeward path for a lost address, Loose strawberry thread, Pip’s first route, Quiet room in the archive, The first delivery letter, THREADPOST letter archive

### Community 9 - "Test And Preview Commands"
Cohesion: 0.25
Nodes (8): scripts, build, dev, lighthouse, preview, test, test:all, test:e2e

### Community 10 - "Build Dependencies"
Cohesion: 0.29
Nodes (7): devDependencies, @axe-core/playwright, chrome-launcher, lighthouse, @playwright/test, typescript, vite

### Community 11 - "Stamp Gallery Content"
Cohesion: 0.33
Nodes (5): Issue 01: The Lost Thread stamp, Original postal art, Issue 03: Pip on the Move stamp, Issue 02: The Counter stamp, THREADPOST stamp gallery

### Community 12 - "Mobile Recovery Experience"
Cohesion: 0.40
Nodes (5): Spelling Suggestion for /galery/ to /gallery/, Search Across Six Real Destinations, Envelope Based Page Recovery Prompt, THREADPOST Mobile 404 Recovery Screen, Pip Route Desk Map with Six Real Destinations

### Community 13 - "Destination Navigation"
Cohesion: 0.40
Nodes (5): About Pip link, Letter archive link, Stamp gallery link, Project notes link, Post office route book

### Community 15 - "Route Choice Rationale"
Cohesion: 0.67
Nodes (3): What happens when no address fits?, Route book for careful comparisons, How a web thread finds its way back

### Community 17 - "Courier Delivery Illustration"
Cohesion: 0.67
Nodes (3): Dotted Delivery Trail, Letter for Delivery, Pip the Courier

### Community 18 - "Pip Reading Artwork"
Cohesion: 1.00
Nodes (3): Pip Reading a Letter Illustration, Cream Envelope with Red Address Lines, Pip, Postal Spider Mascot

## Knowledge Gaps
- **56 isolated node(s):** `typescript`, `THREADPOST`, `Pip, the postal spider`, `Moved first-delivery address alias`, `HTTP 404 behavior for unmatched paths` (+51 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 138 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **19 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `resolveRecovery()` connect `Route Recovery Resolver` to `404 Interaction Logic`?**
  _High betweenness centrality (0.038) - this node is a cross-community bridge._
- **What connects `typescript`, `THREADPOST`, `Pip, the postal spider` to the rest of the system?**
  _56 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `404 Interaction Logic` be split into smaller, more focused modules?**
  _Cohesion score 0.06666666666666667 - nodes in this community are weakly interconnected._
- **Why does `scripts` connect `Test And Preview Commands` to `Build And Audit Tooling`?**
  _High betweenness centrality (0.033) - this node is a cross-community bridge._
- **Should `Build And Audit Tooling` be split into smaller, more focused modules?**
  _Cohesion score 0.1 - nodes in this community are weakly interconnected._
- **Why does `ROUTES` connect `Route Recovery Resolver` to `404 Interaction Logic`?**
  _High betweenness centrality (0.030) - this node is a cross-community bridge._