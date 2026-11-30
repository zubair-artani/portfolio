/* =====================================================================
   PROJECTS DATA
   Edit this array to update the Projects section:
   - category: becomes a filter tab automatically
   - url: leave "" until you have a live link
   - sample: true shows a "Sample" badge; set to false for real work
   ===================================================================== */
const PROJECTS = [
  {
    sample: false,
    title: "Custom Collection Filters & Metafield Checkout Flow",
    file: "product-metafields.liquid",
    category: "Shopify",
    description: "Customized collection filtering and single-product configuration behavior using structured metafield data that carries through into the purchase and checkout flow.",
    tags: ["Shopify", "Liquid", "Metafields", "JavaScript", "Checkout Flow"],
    problem: "Shoppers needed attribute-aware filtering and product configurations that preserved metafield details through checkout without manual follow-up.",
    result: "Shipped custom filtering and single-product logic carrying metafield data into checkout for cleaner order processing.",
    url: ""
  },
  {
    sample: false,
    title: "Custom Practice Management Portal & REST API",
    file: "pms-api.php",
    category: "Laravel apps",
    description: "Built a custom practice management portal and Laravel REST API engineered to power both web and mobile application workflows.",
    tags: ["Laravel", "REST API", "MySQL", "Web & Mobile", "Authentication"],
    problem: "Needed a unified backend API and practice management portal capable of supporting both web and mobile clients consistently.",
    result: "Delivered a centralized Laravel API and portal architecture keeping web and mobile workflows in sync.",
    url: ""
  },
  {
    sample: false,
    title: "Web Delivery & Automated Sales Lead Reporting",
    file: "lead-pipeline.php",
    category: "Automation & Web",
    description: "Built and maintained company web properties while automating lead capture, booking/call events, CRM updates, and internal sales reporting.",
    tags: ["Web Development", "APIs & Webhooks", "CRM Sync", "Automation", "Reporting"],
    problem: "Leads, calls, and scheduled meetings across touchpoints required manual effort to compile into accurate sales and operations reports.",
    result: "Automated lead routing and reporting workflows so the team gets timely visibility with less manual spreadsheet work.",
    url: ""
  },
  {
    sample: false,
    title: "Multi-Brand Web & Storefront Maintenance",
    file: "storefront-ops.php",
    category: "WordPress & Web",
    description: "Ongoing maintenance, feature updates, and reliability improvements across business and e-commerce web properties.",
    tags: ["PHP", "WordPress", "E-Commerce", "Maintenance", "Bug Fixes"],
    problem: "Active websites and online stores needed continuous updates and fixes without disrupting live traffic or conversions.",
    result: "Kept sites updated, stable, and ready for day-to-day business operations across launches and revisions.",
    url: ""
  }
];