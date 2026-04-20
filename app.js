(function () {
  "use strict";

  const form = document.getElementById("searchForm");
  const input = document.getElementById("searchInput");
  const results = document.getElementById("results");
  const hero = document.getElementById("hero");
  const resultsMeta = document.getElementById("resultsMeta");
  const resultPill = document.getElementById("resultPill");
  const cardTitle = document.getElementById("cardTitle");
  const cardSub = document.getElementById("cardSub");
  const cardLead = document.getElementById("cardLead");
  const talkingPoints = document.getElementById("talkingPoints");
  const checklist = document.getElementById("checklist");
  const relatedLinks = document.getElementById("relatedLinks");
  const btnLucky = document.getElementById("btnLucky");
  const searchShell = document.getElementById("searchShell");

  const cancelAuthContent = {
    pill: "Authorization",
    title: "How to cancel authorization",
    subtitle:
      "Member-appropriate language for stopping or withdrawing a prior authorization request on UnitedHealthcare-related plans. Use your internal tools and current plan documents as the source of truth.",
    lead:
      "Canceling an authorization usually means the request is withdrawn before a decision, or the approved services are no longer needed. Confirm whether the member wants to cancel the entire request or only certain dates or providers, then follow your workflow to update or void the case in your auth system.",
    talkingPoints: [
      "I can help you with your authorization. To make sure we update the right request, can you confirm the member ID, the provider or facility, and the service or medication on the authorization?",
      "If you are no longer planning to use the approved service, we can look at withdrawing or canceling the authorization on file so it does not conflict with future care. Do you want to cancel the full authorization or only part of it?",
      "Cancellations are processed according to plan rules and timing. I will document your request and the reason you are canceling so the care team has a clear record.",
      "If you still need care but the details changed, we may need a new or amended authorization instead of a simple cancel. I can explain the next step once I see what is on the current authorization.",
      "For privacy and accuracy, I will read back what I am canceling before I submit it, including provider name, procedure or drug, and effective dates.",
    ],
    checklist: [
      "Verify member identity and eligibility on the active plan.",
      "Locate the open authorization: reference number, dates, rendering provider, and service or NDC as applicable.",
      "Confirm cancel reason: member request, duplicate auth, change in treatment plan, or error.",
      "Apply your team's policy for void versus withdraw and note the outcome in the CRM or auth platform.",
    ],
    related: [
      {
        title: "Authorization policy",
        desc: "Criteria, timelines, and when cancel or amend is allowed versus a new submission.",
        href: "#authorization-policy",
      },
      {
        title: "Authorization spiel",
        desc: "Short opener, empathy line, and closing script patterns for consistent member experience.",
        href: "#authorization-spiel",
      },
      {
        title: "Authorization call handling",
        desc: "Hold, warm transfer, escalation, and documentation standards for auth-related calls.",
        href: "#authorization-call-handling",
      },
    ],
  };

  const claimsContent = {
    pill: "Claims",
    title: "How to process claims",
    subtitle:
      "Operational flow for working a claim on UnitedHealthcare-related business: intake, research, disposition, and member communication. Align every action with your claims platform and current procedural guides.",
    lead:
      "Processing a claim starts with a clean intake: confirm member, provider, date of service, and billed amount, then pull the claim image or 835/837 trail. Decide whether the next step is additional information, a correction, an appeal path, or a payment explanation, and document the outcome with claim number and line references.",
    talkingPoints: [
      "I will research this claim using the information you provided. To pull the right claim, can you confirm the member ID, date of service, provider or facility name, and the billed amount if you have it?",
      "While claims are reviewed in the order received, I can explain what I see on file today and what the next step is based on the status shown in our system.",
      "If we need more information from your provider’s office, I can outline what is missing and how they can submit it so processing is not delayed.",
      "If the claim was denied, I can summarize the denial reason in plain language and tell you whether there is an appeal or reconsideration path and the general timeframe.",
      "I will read back the claim number and the disposition I am documenting so you have it for your records.",
    ],
    checklist: [
      "Validate eligibility for the date of service and correct member segment (commercial, Medicare, Medicaid).",
      "Identify claim type: professional, institutional, dental, pharmacy, or out-of-network surprise billing scenarios.",
      "Check for duplicates, COB, or third-party liability flags before promising payment timing.",
      "Note call disposition: paid, pending, denied, redirected, or escalated, with reference numbers in your CRM.",
    ],
    related: [
      {
        title: "Claims processing policy",
        desc: "Filing limits, timely filing, edits, COB, and when to pend versus deny.",
        href: "#claims-processing-policy",
      },
      {
        title: "Claims intake & spiel",
        desc: "Consistent openers, ID verification, and expectation-setting for claim status calls.",
        href: "#claims-spiel",
      },
      {
        title: "Claims call handling",
        desc: "Escalations, payment integrity handoffs, and documentation for complex claim issues.",
        href: "#claims-call-handling",
      },
    ],
  };

  const benefitsContent = {
    pill: "Benefits",
    title: "How to quote benefits",
    subtitle:
      "How to read back deductible, out-of-pocket, copay, coinsurance, and visit limits from eligibility and benefits tools for UnitedHealthcare-related plans, without guaranteeing claim payment.",
    lead:
      "Quoting benefits means translating the eligibility response into clear dollar amounts and visit rules, then stating limits: benefits are based on what is active today and what the plan covers for that provider tier. Claims still determine final member responsibility after network discounts and accumulator updates.",
    talkingPoints: [
      "I can review your benefits with you. To make sure I quote the right plan, can you confirm the member ID and whether you are asking about medical or pharmacy coverage?",
      "Based on what I see for your plan today, your deductible is [amount], your out-of-pocket maximum is [amount], and for this type of visit you have [copay or coinsurance]. I will read those numbers back slowly so you can write them down.",
      "This quote reflects what your plan covers before claims process. Your final cost can change if the claim applies to a different benefit tier or if you have met part of your deductible since the last claim.",
      "If you are scheduling a specific procedure, I can also tell you whether prior authorization may be required, but that is separate from today’s dollar quote.",
      "If anything on your ID card does not match what I see in the system, we should use the system of record and I can explain how to get an updated card or summary document.",
    ],
    checklist: [
      "Pull eligibility and benefits for the correct product, plan year, and coverage level.",
      "Confirm provider or facility network status for the quote you are giving.",
      "Separate medical versus pharmacy accumulators and note any rider or exclusion flags.",
      "Document the quote timestamp and channel in case the member compares notes with a future call.",
    ],
    related: [
      {
        title: "Benefits & coverage policy",
        desc: "Accumulator logic, tiered networks, exclusions, and quoting guardrails.",
        href: "#benefits-quoting-policy",
      },
      {
        title: "Benefits quoting spiel",
        desc: "Plain-language framing, read-back discipline, and SBC referral language.",
        href: "#benefits-spiel",
      },
      {
        title: "Benefits call handling",
        desc: "Product-specific routing, licensed-benefit escalations, and pharmacy carve-outs.",
        href: "#benefits-call-handling",
      },
    ],
  };

  const genericContent = {
    pill: "Search",
    title: "Search results",
    subtitle:
      "No dedicated snippet for that phrase yet. Try one of the sample topics: cancel authorization, process claims, or quote benefits.",
    lead: "Use clear phrases tied to the workflow you need. This demo includes guided answers for authorization cancellation, claims processing, and benefits quoting.",
    talkingPoints: [
      "I can help once you share a bit more detail, like whether this is about a claim, a benefit quote, or an authorization.",
    ],
    checklist: [
      "Confirm product line (commercial, Medicare, Medicaid) before quoting policy language.",
    ],
    related: [
      {
        title: "Authorization policy",
        desc: "Prior authorization resources and cancellation context.",
        href: "#authorization-policy",
      },
      {
        title: "Claims processing policy",
        desc: "Member-facing claims overview and filing context.",
        href: "#claims-processing-policy",
      },
      {
        title: "Benefits & coverage policy",
        desc: "How to think about coverage summaries versus final claim costs.",
        href: "#benefits-quoting-policy",
      },
    ],
  };

  function normalizeQuery(q) {
    return q.trim().toLowerCase().replace(/\s+/g, " ");
  }

  function matchesKeys(q, keys) {
    const n = normalizeQuery(q);
    if (!n) return false;
    return keys.some((k) => n.includes(k));
  }

  function matchesCancelAuth(q) {
    return matchesKeys(q, [
      "cancel authorization",
      "how to cancel authorization",
      "withdraw authorization",
      "void authorization",
      "cancel prior authorization",
      "cancel auth",
    ]);
  }

  function matchesClaims(q) {
    return matchesKeys(q, [
      "how to process claims",
      "process claims",
      "process a claim",
      "claims processing",
      "submit a claim",
      "claim status",
      "work a claim",
    ]);
  }

  function matchesBenefits(q) {
    return matchesKeys(q, [
      "how to quote benefits",
      "quote benefits",
      "benefits quote",
      "quote coverage",
      "coverage quote",
      "explain benefits",
      "benefit quote",
    ]);
  }

  function resolveContent(q) {
    if (matchesClaims(q)) return { data: claimsContent, approx: 3120000 };
    if (matchesBenefits(q)) return { data: benefitsContent, approx: 2650000 };
    if (matchesCancelAuth(q)) return { data: cancelAuthContent, approx: 1840000 };
    return { data: genericContent, approx: 42000000 };
  }

  function clearList(el) {
    while (el.firstChild) el.removeChild(el.firstChild);
  }

  function fillList(el, items) {
    clearList(el);
    items.forEach((text) => {
      const li = document.createElement("li");
      li.textContent = text;
      el.appendChild(li);
    });
  }

  function fillRelated(links) {
    clearList(relatedLinks);
    links.forEach(({ title, desc, href }) => {
      const a = document.createElement("a");
      a.className = "topic-link";
      a.href = href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      const t = document.createElement("span");
      t.className = "topic-link-title";
      t.textContent = title;
      const d = document.createElement("span");
      d.className = "topic-link-desc";
      d.textContent = desc;
      a.appendChild(t);
      a.appendChild(d);
      if (href.startsWith("#")) {
        a.removeAttribute("target");
        a.removeAttribute("rel");
      }
      relatedLinks.appendChild(a);
    });
  }

  function renderContent(data, query, approxResults) {
    resultPill.textContent = data.pill;
    cardTitle.textContent = data.title;
    cardSub.textContent = data.subtitle;
    cardLead.textContent = data.lead;
    fillList(talkingPoints, data.talkingPoints);
    fillList(checklist, data.checklist);
    fillRelated(data.related);
    resultsMeta.textContent = `About ${approxResults.toLocaleString()} results (${(query.length / 40 + 0.15).toFixed(2)} seconds)`;
  }

  function showResults(query) {
    const { data, approx } = resolveContent(query);

    results.hidden = false;
    results.classList.remove("visible");
    void results.offsetWidth;
    hero.classList.add("compact");
    renderContent(data, query || input.value, approx);

    requestAnimationFrame(() => {
      results.classList.add("visible");
    });

    results.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  function onSubmit(e) {
    e.preventDefault();
    const q = input.value;
    searchShell.animate(
      [{ transform: "scale(1)" }, { transform: "scale(0.985)" }, { transform: "scale(1)" }],
      { duration: 320, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" }
    );
    showResults(q);
  }

  const luckySamples = [
    "how to cancel authorization",
    "how to process claims",
    "how to quote benefits",
  ];
  let luckyIndex = 0;

  form.addEventListener("submit", onSubmit);

  btnLucky.addEventListener("click", () => {
    input.value = luckySamples[luckyIndex % luckySamples.length];
    luckyIndex += 1;
    showResults(input.value);
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      form.requestSubmit();
    }
  });
})();
