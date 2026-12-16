/* ==== EDIT YOUR PROJECTS HERE ====
   Replace any "[TODO ...]" text with your real details. Anything left in
   [TODO] form shows as a highlighted placeholder on the page.
   Add screenshots to /images and list the file names in `shots`. */
const PH = (t) => `[TODO: ${t}]`;

const projects = [
  {
    id: "lead-routing",
    name: "AI-Powered Lead Qualification & Routing (SaaS)",
    badge: "Project",
    desc: "An n8n workflow that captures SaaS demo requests, enriches company data, scores leads with AI, and routes them into different sales paths.",
    tags: ["n8n", "OpenAI GPT-4o-mini", "Apollo API", "HubSpot", "Slack", "Brevo", "Google Sheets", "JavaScript"],
    cover: "images/lead-routing-cover.png",
    // Workflow screenshots: save images in `dir`, then add one line per image, in story order.
    // Example: { file: "01-workflow-overview.png", title: "Complete workflow canvas", caption: "One or two sentences." }
    // While `items` is empty, the gallery section is not shown.
    gallery: { dir: "images/lead-routing/", items: [
      { file: "01-workflow-architecture.png", title: "Complete Workflow Architecture", caption: "The full n8n workflow in eight sections: lead intake, data validation, Apollo enrichment, AI scoring, score validation and routing, and separate hot, warm, and cold lead paths." },
      { file: "02-ai-agent-output-scoring.png", title: "AI Agent Output Scoring", caption: "Structured JSON from the GPT-4o-mini scoring step: overall and five category scores, fit level, confidence, borderline flag, reasoning, and recommended action. The input shows the no-enrichment path. Personal details in the prompt preview are redacted." },
      { file: "03-hot-leads-processing.png", title: "Hot Leads Processing", caption: "The hot-lead path: HubSpot contact upsert, opportunity registry check, deal lookup or creation, registry update, Slack notification, and Google Sheets logging. Green ticks mark the nodes that ran in this execution." },
    ] },
    sections: {
      "Project overview": "An AI-powered lead qualification and routing workflow for a SaaS business, built with n8n. It captures demo requests, enriches company data through Apollo, and scores each lead with a weighted AI evaluation. Leads are then routed automatically into Hot, Warm, Cold, and Borderline categories. Hot leads go to HubSpot for contact and deal management, and warm leads are managed in Brevo. Borderline leads are sent to Slack for human approval. An n8n Data Table registry prevents duplicate opportunities, Google Sheets tracks leads, and a separate reusable error-handling workflow sends failure alerts to Slack. This is an independently built and tested portfolio project, not a live client deployment.",
"Business problem": "Sales teams spend time manually reviewing incoming leads, researching the companies behind them, judging buying intent, and deciding which prospects deserve immediate attention.",
      "Project objective": "Automate the first-pass review of demo requests so that leads are enriched, scored against a consistent rubric, and sent to the right next step, while keeping a person in the loop for borderline cases.",
      "Proposed solution": {
        text: "A single n8n workflow takes each demo request through validation, enrichment, AI scoring, and routing. GPT-4o-mini scores every lead out of 100 using this weighted rubric:",
        list: [
          "Role and buying authority: 30 points",
          "Budget: 25 points",
          "Purchase timeline: 20 points",
          "Use-case specificity and relevance: 20 points",
          "Company fit: 5 points",
        ],
        after: "The AI returns an overall score, individual category scores, a confidence value, a qualification reason, a borderline status, and a recommended action. A JavaScript step then recalculates the overall score from the individual category scores, and the lead is routed into one of four categories: hot, warm, borderline, or cold.",
      },
            "Workflow architecture": {
        ordered: true,
        list: [
          "Lead capture and validation: an n8n demo-request form collects the lead, the data is prepared and stored in Google Sheets, and required fields are validated.",
          "Apollo company enrichment: company data is retrieved through the Apollo API before scoring.",
          "AI scoring: OpenAI GPT-4o-mini scores the lead against the weighted rubric and returns category scores, an overall score, confidence, a qualification reason, borderline status, and a recommended action.",
          "JavaScript score recalculation: the total is recalculated from the category scores to validate the AI's arithmetic.",
          "Four-category lead routing: conditional logic routes each lead into Hot, Warm, Borderline, or Cold.",
          "Borderline approval through Slack: borderline leads are sent for human review. Approved leads continue through the HubSpot path, and rejected leads continue through the Brevo warm-lead path.",
          "HubSpot contact and deal management: contacts and deals are created or updated for the hot-lead path.",
          "Duplicate opportunity checks: before a deal is created, the workflow checks an n8n Data Table registry and looks up the related deal in HubSpot (see Duplicate Opportunity Prevention).",
          "HubSpot deal lookup recovery: if the lookup returns a 404/not-found response, the workflow routes to create a new deal. Other lookup errors are passed to the shared error-handling workflow.",
          "Brevo warm lead management: warm leads are added to Brevo and routed into the warm-lead list.",
          "Google Sheets logging: leads are logged by category, with Slack notifications for relevant sales actions and borderline-lead reviews.",
          "Separate error-handling workflow: a reusable n8n workflow sends failure alerts to Slack.",
        ],
      },
      "Duplicate Opportunity Prevention": {
        text: "To avoid creating repeated deals for the same prospect, the workflow tracks opportunities in an n8n Data Table registry and checks HubSpot for the related deal. I implemented and tested four scenarios:",
        list: [
          "New email and new use case: create a contact and a new deal.",
          "Existing email, same use case, and an open deal: update the contact and reuse the existing deal.",
          "Existing email and a different use case: update the contact and create a separate deal.",
          "Existing email, same use case, and a closed deal: update the contact and create a new deal.",
        ],
      },
"Tools and technologies": "n8n, OpenAI GPT-4o-mini, Apollo API, HubSpot, Slack, Brevo, Google Sheets, JavaScript.",
            "Key features": {
        list: [
          "Weighted 100-point AI scoring with per-category scores, confidence, reason, and recommended action.",
          "Company enrichment from the Apollo API before scoring.",
          "Required-field validation on incoming demo requests.",
          "JavaScript recalculation of the overall score from the individual category scores.",
          "Four-way routing: hot, warm, borderline, and cold.",
          "Human-in-the-loop approval and rejection in Slack for borderline leads.",
          "Automatic HubSpot contact and deal creation for hot leads.",
          "Duplicate opportunity prevention using an n8n Data Table registry and HubSpot deal lookup.",
          "Persistent opportunity tracking across repeat submissions.",
          "Brevo contact management and warm-lead list routing.",
          "Google Sheets logging for lead categories, with Slack notifications for relevant sales actions and borderline-lead reviews.",
          "Reusable error-handling workflow that sends failure alerts to Slack.",
        ],
      },
      "Testing and validation": {
        text: "I tested this workflow myself as a portfolio prototype. I confirmed that:",
        list: [
          "Apollo enrichment returned company data.",
          "AI scoring and all four routing categories worked.",
          "The HubSpot, Slack, Brevo, and Google Sheets integrations worked.",
          "Both the approval and rejection paths in Slack worked.",
          "All four duplicate-prevention scenarios worked as intended.",
        ],
        after: "This was prototype testing, not production use. The separate error-handling workflow and the missing-deal recovery branch are not covered by this testing, and I have not measured performance or scoring accuracy against real sales outcomes.",
      },
      "Challenges and limitations": {
        list: [
          "This is an independently developed portfolio prototype, not a live client deployment.",
          "Production use would require further testing, real business data, and monitoring.",
          "It has not been run on real sales traffic, and the AI scoring has not been compared with actual conversion results.",
          "The scoring weights and category thresholds are my own design and would need to be adjusted with a real sales team.",
          "Not every error-handling scenario has been tested, and the missing-deal recovery branch has not yet been tested.",
        ],
      },
    },
  },
  {
    id: "invoice-approval",
    name: "AI-Powered Invoice Processing and Finance Approval",
    badge: "Project",
    desc: "An n8n workflow that extracts structured data from invoice PDFs received in Gmail, validates it, checks for duplicates, and routes valid invoices to Slack approval, with an invoice register, audit trail, and error alerts.",
    tags: ["n8n", "OpenAI GPT-4o-mini", "Gmail", "Google Sheets", "Slack", "JavaScript", "Structured Output Parser"],
    cover: "images/invoice-v2-cover.png",
    gallery: { dir: "images/invoice-approval/", items: [
      { file: "01-workflow-architecture.png", title: "Complete Workflow Architecture", caption: "The full n8n workflow in ten sections: email intake, attachment validation, AI-powered extraction, data validation, duplicate detection, approval routing and register, manual review, approval response and audit, approval outcomes, and attachment exception handling." },
      { file: "02-ai-invoice-extraction.png", title: "AI Invoice Extraction", caption: "The AI Agent node turning extracted PDF text into structured invoice fields: vendor and invoice details, dates, currency, subtotal, GST components, total, and line items. The input is a fictional test document, and identifying details are redacted." },
      { file: "03-duplicate-invoice-check.png", title: "Duplicate Invoice Check", caption: "A Google Sheets Get Row(s) lookup against the invoice register, with the vendor GSTIN as the visible filter. The invoice arrives on the true branch of the required-fields check, and this run returned no matching row. Identifying details are redacted." },
      { file: "04-slack-approval-request.png", title: "Slack Approval Request", caption: "The Slack node sends the approval request with Send and Wait for Response, including the approval level and assigned approver role. The input is the valid invoice logged as pending approval, and the response returns an approved decision." },
      { file: "05-invoice-approved-register-update.png", title: "Approval Outcome and Register Update", caption: "The approved branch updates the invoice row in the Google Sheets register: approval status, reviewer, timestamps, and an audit event recording level 3 routing to the Senior Finance Approver. Identifying details are redacted." },
    ] },
    sections: {
      "Project overview": "An AI-powered invoice processing and finance approval automation built with n8n. The workflow receives invoice PDFs through Gmail, extracts structured invoice information with AI, validates financial and tax information, identifies duplicate invoices, routes valid invoices according to configurable approval thresholds, and maintains a central invoice register with approval and audit records. A separate error-handling workflow captures execution failures and sends structured alerts to Slack. This is an independently developed and tested portfolio project, not a live client deployment.",
      "Business problem": {
        text: "Manual invoice processing can create several operational challenges:",
        list: [
          "Employees manually extract information from invoice PDFs.",
          "Incorrect or incomplete invoice information can enter financial records.",
          "Duplicate invoices may be processed more than once.",
          "Approval routing can become inconsistent when invoice amounts vary.",
          "Finance teams need visibility into approval decisions and processing history.",
          "Workflow failures may go unnoticed without proper error notifications.",
        ],
      },
      "Project objective": "Build an automated invoice-processing workflow that improves data extraction, validation, duplicate identification, approval routing, financial record keeping, and operational error visibility, while retaining human approval before an invoice is accepted.",
      "Proposed solution": {
        text: "The workflow reads invoice PDFs from Gmail and uses OpenAI GPT-4o-mini with a Structured Output Parser to extract invoice data. The AI is instructed not to guess missing values. JavaScript checks then validate the data, and invoices that fail validation or match an existing record are kept out of the approval path.",
        after: "Valid invoices are routed to an approver based on configurable amount thresholds. The approver approves or rejects the invoice in Slack, and the outcome is written to a Google Sheets invoice register along with audit events. Human approval is retained for every invoice that reaches this stage. A separate error-handling workflow reports execution failures to Slack.",
      },
      "Workflow architecture": {
        ordered: true,
        list: [
          "Gmail Invoice Detection: monitors incoming emails matching the invoice filter and retrieves attachments.",
          "PDF Attachment Validation: identifies PDF attachments, processes multiple PDFs independently, checks file size (configured maximum 10 MB), and handles missing or invalid attachments.",
          "PDF Text Extraction: extracts text from valid PDF attachments.",
          "AI-Powered Invoice Extraction: OpenAI GPT-4o-mini with a Structured Output Parser extracts vendor details, GSTIN, invoice number, invoice dates, currency, subtotal, GST components, tax amount, total amount, and individual line items. The AI instructions prohibit guessing missing values.",
          "Invoice Data Validation: JavaScript checks required fields, GSTIN format, invoice dates, supported currency, positive monetary values, GST components, tax reconciliation, invoice total calculations, and line-item subtotal consistency.",
          "Invalid Invoice Handling: invalid or suspicious invoice data is prevented from progressing to approval routing and is recorded through the appropriate exception path.",
          "Duplicate Invoice Detection: checks the master invoice register using vendor GSTIN, invoice number, invoice date, and total amount to identify matching invoices.",
          "Approval Routing: assigns an approval level from configurable amount thresholds. Up to ₹10,000 goes to the Department Manager, ₹10,001 to ₹50,000 to the Finance Manager, and above ₹50,000 to the Senior Finance Approver.",
          "Human-in-the-Loop Approval: sends an approval request through Slack. The approver can approve or reject the invoice and provide a rejection reason.",
          "Approval Outcome Management: processes approved, rejected, and timed-out responses and updates the invoice's processing status.",
          "Central Invoice Register and Audit Trail: Google Sheets stores invoice details, validation results, duplicate status, approval information, processing status, timestamps, and audit events.",
          "Approval Timeout Handling: records invoices that do not receive an approval decision within the configured timeout and marks them for escalation.",
          "Separate Error-Handling Workflow: a dedicated n8n Error Trigger workflow captures execution details, identifies the failed node and error message, prepares structured error information, and sends an alert to Slack.",
        ],
      },
      "Tools and technologies": {
        list: [
          "n8n",
          "OpenAI GPT-4o-mini",
          "Gmail",
          "PDF text extraction",
          "JavaScript",
          "Structured Output Parser",
          "Google Sheets",
          "Slack",
          "APIs and workflow integrations",
        ],
      },
      "Key features": {
        list: [
          "Multiple PDF attachment handling.",
          "Attachment size and validity checks.",
          "AI-based structured invoice extraction.",
          "GSTIN and financial validation.",
          "GST component and invoice total reconciliation.",
          "Line-item validation.",
          "Duplicate invoice detection.",
          "Configurable amount-based approval routing.",
          "Human-in-the-loop approval and rejection.",
          "Approval timeout tracking.",
          "Centralized invoice register.",
          "Audit event recording.",
          "Separate workflow error monitoring and Slack notifications.",
        ],
      },
      "Testing and validation": {
        text: "I tested this workflow myself as a portfolio prototype and confirmed that all workflow paths and nodes worked correctly. Successful testing covered:",
        list: [
          "PDF attachment validation and extraction.",
          "AI invoice data extraction.",
          "Invoice field and financial validation.",
          "Invalid invoice handling.",
          "Duplicate invoice detection.",
          "All three approval levels.",
          "Slack approval and rejection paths.",
          "Approval outcome updates in Google Sheets.",
          "Approval timeout handling.",
          "Audit record updates.",
          "The error-handling workflow and Slack error alerts.",
        ],
        after: "This was prototype testing, not production use. I have not measured extraction accuracy, processing time, or business impact.",
      },
      "Challenges and limitations": {
        list: [
          "This is an independently built and tested portfolio prototype, not a production deployment for a real company.",
          "The current validation configuration supports INR invoices.",
          "Approval thresholds and approver roles are configurable examples and would need adjustment for a real organization's finance policy.",
          "Production deployment would require organization-specific finance policies, access controls, credentials, and operational monitoring.",
        ],
      },
    },
  },
  {
    id: "onboarding",
    name: "Automated Customer Onboarding for SaaS (AI-Generated Checklists)",
    badge: "Project",
    desc: "An n8n workflow that detects new HubSpot customers, generates a personalized onboarding checklist with AI, sends the welcome email, creates a customer-success task, and follows up at Day 3, 7, and 14.",
    tags: ["n8n", "HubSpot", "OpenAI GPT-4.1-mini", "Gmail", "ClickUp", "Slack", "Calendly", "n8n Data Tables"],
    cover: "images/onboarding-cover.png",
    gallery: { dir: "images/onboarding/", items: [
      { file: "01-workflow-architecture.png", title: "Complete Workflow Architecture", caption: "The full n8n workflow in eight sections: customer discovery and intake, customer and company enrichment, onboarding state management, AI-personalized onboarding, welcome email and CSM task, Day 3 and Day 7 follow-ups, product activity monitoring and escalation, and the Day 14 activation check." },
      { file: "02-ai-personalized-checklist.png", title: "AI-Personalized Onboarding Checklist", caption: "The AI Agent node generating a checklist from the HubSpot contact record. The system message limits it to provided facts and tells it not to fabricate product capabilities or links. The output has onboarding steps, a suggested first-week plan, and recommended tutorial topics. Customer details are redacted." },
      { file: "03-welcome-email-checklist.png", title: "Welcome Email and Checklist", caption: "The Gmail Send Message node sending the welcome email as HTML, with the recipient and subject built from the HubSpot contact by expressions and a 'there' fallback when no first name exists. The input carries the generated checklist, and the output shows the message with the SENT label. Customer details are redacted." },
      { file: "04-clickup-csm-task.png", title: "ClickUp CSM Task", caption: "The ClickUp Create Task node following the welcome email, with the task name built from the HubSpot company, falling back to the email address. The output returns the created task with its list, project, folder, and space details. Identifiers are redacted." },
      { file: "05-slack-inactivity-alert.png", title: "Slack Inactivity Alert", caption: "The Slack Send Message node posting an inactivity alert to a customer-success channel. The input is an inactive record whose activity source is labeled as a mock table, with status calculated from lastActivityAt. The output returns ok: true. Company, contact, and Slack identifiers are redacted." },
    ] },
    sections: {
      "Project overview": "An AI-powered SaaS customer onboarding workflow built with n8n. It detects new customers in HubSpot, generates personalized onboarding checklists, sends welcome emails, creates customer-success tasks, and follows up at key stages of the onboarding journey. This is an independently built and tested portfolio project, not a live client deployment.",
      "Business problem": "SaaS onboarding can involve repetitive manual work, inconsistent instructions, delayed follow-ups, and limited visibility into customers who are struggling to get started.",
      "Project objective": "Automate the initial onboarding process, give customers relevant next steps, coordinate customer-success activities, and identify customers who may need additional assistance.",
      "Proposed solution": {
        text: "The workflow polls HubSpot for new customers, prevents duplicate onboarding records, retrieves customer information, and uses OpenAI GPT-4.1-mini to generate a personalized onboarding checklist containing:",
        list: [
          "5-8 actionable onboarding steps.",
          "A suggested first-week plan.",
          "2-3 relevant tutorial topics.",
        ],
        after: "The AI is instructed not to invent missing customer information, product capabilities, or tutorial URLs; unknown details are marked for confirmation with the customer. The checklist is saved in an n8n Data Table and sent through Gmail in a welcome email that also includes a Calendly kickoff booking link and tutorial links, and a matching customer-success task is created in ClickUp. The workflow then sends scheduled Day 3, Day 7, and Day 14 follow-ups, checks customer activity against a mock product-activity Data Table, and sends a Slack alert when inactivity is detected. The Day 14 activation email is sent only if the customer is still inactive.",
      },
      "Workflow architecture": {
        ordered: true,
        list: [
          "Schedule Trigger polls HubSpot every 15 minutes.",
          "Identify customers whose HubSpot lifecycle stage is set to customer.",
          "Check the onboarding state table and skip customers who already have an onboarding record.",
          "Retrieve customer details and initialize onboarding state.",
          "Generate a personalized checklist using OpenAI GPT-4.1-mini.",
          "Save the generated checklist and onboarding information in an n8n Data Table.",
          "Send the welcome email through Gmail, including the checklist, Calendly kickoff booking link, and tutorial links.",
          "Create a customer-success task in ClickUp.",
          "Send Day 3 and Day 7 progress check-in emails.",
          "Look up customer activity in a mock product-activity Data Table and calculate inactivity.",
          "Send a Slack alert to the customer-success team when inactivity is detected.",
          "Recheck customer activity before the Day 14 activation check-in, and send the Day 14 email if the customer remains inactive.",
        ],
        after: "The intended follow-up timings are Day 3, Day 7, and Day 14. During prototype testing, the wait durations were temporarily shortened to 10 seconds.",
      },
      "Tools and technologies": {
        list: [
          "n8n",
          "HubSpot",
          "OpenAI GPT-4.1-mini",
          "Gmail",
          "ClickUp",
          "Slack",
          "Calendly",
          "n8n Data Tables",
          "JavaScript",
        ],
      },
      "Key features": {
        list: [
          "Scheduled HubSpot customer detection.",
          "Duplicate onboarding prevention using persistent customer state.",
          "AI-generated personalized onboarding checklists.",
          "AI instructions to avoid inventing missing customer information or tutorial URLs.",
          "Automated welcome emails containing onboarding materials and booking links.",
          "Automatic customer-success task creation in ClickUp.",
          "Scheduled Day 3, Day 7, and Day 14 follow-ups.",
          "Customer inactivity checks using mock product-activity data.",
          "Slack alerts for inactive customers.",
          "Persistent onboarding records and checklist storage.",
        ],
      },
      "Testing and validation": {
        text: "I tested this workflow myself as a portfolio prototype, using mock customer and product-activity data. The wait durations were temporarily reduced to 10 seconds for testing. I confirmed that the following worked:",
        list: [
          "HubSpot customer detection and duplicate prevention.",
          "AI checklist generation and Gmail delivery.",
          "ClickUp task creation.",
          "Day 3, Day 7, and Day 14 follow-up paths.",
          "Mock product-activity checks.",
          "Slack inactivity alerts.",
        ],
        after: "This was prototype testing, not live production use.",
      },
      "Challenges and limitations": {
        list: [
          "This is an independently built and tested portfolio prototype, not a live client deployment.",
          "No live SaaS product-usage data source was available, so customer activity was simulated using an n8n Data Table. It is not a real product-usage integration.",
          "A real deployment would require connecting the workflow to the SaaS application's actual product-usage or event-tracking system and validating inactivity detection against real customer activity.",
        ],
      },
    },
  },
];

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const mark = (s) => (s.startsWith("[TODO") ? `<span class="ph">${esc(s)}</span>` : esc(s));
// A section value is either a string, or { text, list, ordered, after } for richer content.
const block = (v) => {
  if (typeof v === "string") return `<p>${mark(v)}</p>`;
  const tag = v.ordered ? "ol" : "ul";
  return (v.text ? `<p>${mark(v.text)}</p>` : "") +
    (v.list ? `<${tag}>${v.list.map((i) => `<li>${mark(i)}</li>`).join("")}</${tag}>` : "") +
    (v.after ? `<p>${mark(v.after)}</p>` : "");
};

const shot = (src, label) =>
  `<div class="shot"><span>Screenshot placeholder: add <code>${esc(src)}</code></span><img src="${esc(src)}" alt="${esc(label)}" loading="lazy" onerror="this.remove()"></div>`;

const grid = document.getElementById("project-grid");
grid.innerHTML = projects.map((p) => `
  <article class="card">
    ${shot(p.cover, p.name + " screenshot")}
    <div class="body">
      <span class="badge">${esc(p.badge)}</span>
      <h3>${esc(p.name)}</h3>
      <p>${esc(p.desc)}</p>
      <ul class="tags">${p.tags.map((t) => `<li>${mark(t)}</li>`).join("")}</ul>
      <button class="btn" data-id="${p.id}">View Project Details</button>
    </div>
  </article>`).join("");

const dlg = document.getElementById("detail");
const body = document.getElementById("d-body");

/* ---- Screenshot gallery (optional per project: gallery: { dir, items: [{ file, title, caption }] }) ---- */
const galleryHTML = (p) => {
  const g = p.gallery;
  if (!g || !g.items || !g.items.length) return "";
  return `<div class="g-section"><h3>Workflow Screenshots &amp; Evidence</h3><div class="gallery">` +
    g.items.map((it) => {
      const src = (g.dir || "") + it.file;
      return `<figure class="g-tile" data-src="${esc(src)}">` +
        `<button type="button" class="g-thumb" aria-label="Expand screenshot: ${esc(it.title)}">` +
        `<img src="${esc(src)}" alt="${esc(it.title)}" loading="lazy" decoding="async"></button>` +
        `<figcaption><span class="g-step"></span><strong class="g-title">${esc(it.title)}</strong>` +
        `<p class="g-cap">${esc(it.caption || "")}</p></figcaption></figure>`;
    }).join("") + `</div></div>`;
};

// Drops tiles whose image is missing (no broken icons), renumbers the rest, and removes an empty section.
const refreshGallery = () => {
  const tiles = body.querySelectorAll(".g-tile");
  tiles.forEach((t, i) => (t.querySelector(".g-step").textContent = `Step ${i + 1}`));
  if (!tiles.length) { const sec = body.querySelector(".g-section"); if (sec) sec.remove(); }
};
const initGallery = () => {
  body.querySelectorAll(".g-tile").forEach((tile) => {
    const img = tile.querySelector("img");
    const drop = () => { console.warn("Gallery image not found:", tile.dataset.src); tile.remove(); refreshGallery(); };
    img.addEventListener("error", drop, { once: true });
    if (img.complete && img.naturalWidth === 0 && img.currentSrc) drop();
  });
  refreshGallery();
};

/* ---- Lightbox: a second <dialog> on <body>, so closing it never touches the project dialog ---- */
const lb = document.createElement("dialog");
lb.className = "lightbox";
lb.setAttribute("aria-label", "Screenshot viewer");
lb.innerHTML =
  `<div class="lb-bar"><span class="lb-count" aria-live="polite"></span><button type="button" class="btn lb-close" autofocus>Close</button></div>` +
  `<div class="lb-stage"><img alt=""></div>` +
  `<div class="lb-cap" aria-live="polite"><strong></strong><p></p></div>` +
  `<div class="lb-nav"><button type="button" class="btn lb-prev">Previous</button>` +
  `<a class="btn ghost lb-full" target="_blank" rel="noopener">Open full size</a>` +
  `<button type="button" class="btn lb-next">Next</button></div>`;
document.body.appendChild(lb);

const lbImg = lb.querySelector(".lb-stage img");
let lbTiles = [], lbIndex = 0, lbOpener = null;

const lbShow = (i) => {
  lbIndex = (i + lbTiles.length) % lbTiles.length;
  const t = lbTiles[lbIndex];
  lbImg.src = t.dataset.src;
  lbImg.alt = t.querySelector(".g-title").textContent;
  lb.querySelector(".lb-cap strong").textContent = t.querySelector(".g-title").textContent;
  lb.querySelector(".lb-cap p").textContent = t.querySelector(".g-cap").textContent;
  lb.querySelector(".lb-count").textContent = `${lbIndex + 1} of ${lbTiles.length}`;
  lb.querySelector(".lb-full").href = t.dataset.src;
  lb.querySelector(".lb-prev").hidden = lb.querySelector(".lb-next").hidden = lbTiles.length < 2;
};

body.addEventListener("click", (e) => {
  const thumb = e.target.closest(".g-thumb");
  if (!thumb) return;
  lbTiles = [...body.querySelectorAll(".g-tile")];
  lbOpener = thumb;
  lbShow(lbTiles.indexOf(thumb.closest(".g-tile")));
  lb.showModal();
});
lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
lb.querySelector(".lb-prev").addEventListener("click", () => lbShow(lbIndex - 1));
lb.querySelector(".lb-next").addEventListener("click", () => lbShow(lbIndex + 1));
lb.addEventListener("click", (e) => { if (e.target === lb) lb.close(); });
lb.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); lb.close(); }   // closes only the lightbox
  else if (e.key === "ArrowLeft") { e.preventDefault(); lbShow(lbIndex - 1); }
  else if (e.key === "ArrowRight") { e.preventDefault(); lbShow(lbIndex + 1); }
});
lb.addEventListener("close", () => { lbImg.removeAttribute("src"); if (lbOpener && lbOpener.isConnected) lbOpener.focus(); });

const openProject = (p) => {
  const demoSrc = p.cover.replace("-cover", "-demo");
  body.innerHTML =
    `<h2 id="d-title">${esc(p.name)}</h2><p class="badge">${esc(p.badge)} · Prototype, not deployed in a live business</p>` +
    Object.entries(p.sections).map(([h, t]) => `<h3>${esc(h)}</h3>${block(t)}`).join("") +
    galleryHTML(p) +
    `<h3>Screenshots and demonstration</h3>` +
    shot(demoSrc, p.name + " demonstration") +
    `<p><a class="btn ghost demo-full" href="${esc(demoSrc)}" target="_blank" rel="noopener" aria-label="View full-size image: ${esc(p.name)} demonstration (opens in a new tab)">View full-size image</a></p>`;
  initGallery();
  // Once the demo image loads, remove its placeholder text (it stays if the image is missing).
  const demo = body.querySelector(".shot img");
  demo.addEventListener("load", () => demo.parentNode.querySelector("span").remove(), { once: true });
  demo.addEventListener("error", () => body.querySelector(".demo-full").parentNode.remove(), { once: true });
  if (!dlg.open) dlg.showModal();
  dlg.scrollTop = 0;
};

/* ---- Direct project links: #project=<slug> (internal ids are kept; "onboarding" is linked as "customer-onboarding") ---- */
const SLUGS = { "lead-routing": "lead-routing", "invoice-approval": "invoice-approval", "onboarding": "customer-onboarding" };
const hashProject = () => {
  // PDF and Word links can encode "=" as %3D or add trailing punctuation or tracking text, so normalise first.
  let h = location.hash;
  try { h = decodeURIComponent(h); } catch (_) {}
  const m = /^#project=([^&]*)/.exec(h);
  if (!m) return { present: false };
  const s = m[1].replace(/[\s\/.,;:)\]>'"\u200B-\u200D\u2060\uFEFF]+$/, "");
  const id = Object.keys(SLUGS).find((k) => SLUGS[k] === s);
  return { present: true, p: id ? projects.find((x) => x.id === id) : null };
};
const cleanUrl = () => history.replaceState(null, "", location.pathname + location.search);
let syncing = false;   // true while the URL, not the user, is closing the dialog
const syncFromUrl = () => {
  const h = hashProject();
  if (h.p) {
    const canon = `#project=${SLUGS[h.p.id]}`;
    if (location.hash !== canon) history.replaceState(history.state, "", canon);
    if (!dlg.open || dlg.dataset.id !== h.p.id) { dlg.dataset.id = h.p.id; openProject(h.p); }
  }
  else {
    if (h.present) cleanUrl();               // unknown project id: ignore it and tidy the URL
    if (dlg.open) { syncing = true; dlg.close(); }
  }
};

grid.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-id]");
  if (!btn) return;
  const p = projects.find((x) => x.id === btn.dataset.id);
  dlg.dataset.id = p.id;
  history.pushState({ pp: 1 }, "", `#project=${SLUGS[p.id]}`);
  openProject(p);
});

dlg.querySelector(".close").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => {
  delete dlg.dataset.id;
  if (syncing) { syncing = false; return; }
  if (!hashProject().present) return;
  if (history.state && history.state.pp) history.back();   // opened from a card: step back so Back/Forward stay in sync
  else cleanUrl();                                          // opened from a direct link
});
window.addEventListener("popstate", syncFromUrl);
window.addEventListener("hashchange", syncFromUrl);
syncFromUrl();   // direct link / refresh

// Mobile menu
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("menu");
menuBtn.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", (e) => {
  if (e.target.tagName === "A") { menu.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

document.getElementById("yr").textContent = new Date().getFullYear();
