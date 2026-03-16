document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("farmerForm");
  const results = document.getElementById("results");

  // Core crop metadata
  const CROPS = [
    {
      name: "Paddy",
      ph: [5.5, 7.5],
      texture: ["clay", "clay_loam", "loam"],
      water: "high",
      season: "kharif",
      price: 1800,
      duration: 120, // days
      kc: [1.05, 1.10, 1.15, 1.20], // 4 stages
      stageDays: [20, 30, 40, 30], // sums to duration (approx)
      fert: { N: 120, P: 60, K: 40, splits: [0.5, 0.3, 0.2], labels: ["Basal", "Tillering", "Panicle"] },
      practices: {
        seedRate: "20–25 kg/ha (transplanted) or 60–70 kg/ha (direct seeded)",
        spacing: "20 × 15 cm (transplanted)",
        weeding: "At 20–25 DAS and 40–45 DAS; use cono weeder in puddled fields",
        notes: "Maintain 2–5 cm water depth after establishment; avoid standing water during fertilizer application"
      }
    },
    {
      name: "Wheat",
      ph: [6.0, 7.8],
      texture: ["loam", "sandy_loam"],
      water: "med",
      season: "rabi",
      price: 2050,
      duration: 110,
      kc: [0.70, 0.95, 1.05, 0.85],
      stageDays: [20, 30, 40, 20],
      fert: { N: 100, P: 50, K: 40, splits: [0.5, 0.5], labels: ["Basal", "Crown root initiation"] },
      practices: {
        seedRate: "100–125 kg/ha",
        spacing: "20–22.5 cm row spacing",
        weeding: "1 weeding at 20–25 DAS; herbicide as per label if needed",
        notes: "Irrigate at CRI, tillering, booting, grain filling; avoid waterlogging"
      }
    },
    {
      name: "Chickpea",
      ph: [6.0, 8.0],
      texture: ["loam", "sandy_loam", "clay_loam"],
      water: "low",
      season: "rabi",
      price: 4600,
      duration: 105,
      kc: [0.45, 0.80, 0.90, 0.70],
      stageDays: [20, 25, 40, 20],
      fert: { N: 20, P: 60, K: 40, splits: [1.0], labels: ["Basal"] },
      practices: {
        seedRate: "60–80 kg/ha (variety dependent)",
        spacing: "30–45 cm × 10–15 cm",
        weeding: "One weeding at 25–30 DAS; keep field weed-free early",
        notes: "Avoid excess irrigation at flowering; ensure good drainage"
      }
    }
  ];

  // Utility
  const $ = id => document.getElementById(id);
  const safeNum = (v, d = 0) => isNaN(v) ? d : v;
  const parseDate = (val) => {
    if (!val) return new Date();
    const d = new Date(val);
    return isNaN(d.getTime()) ? new Date() : d;
  };
  const fmtDate = (d) => new Date(d).toISOString().slice(0, 10);

  // Scoring and filtering
  function recommend(input) {
    const { ph, texture, water, season } = input;

    const candidates = CROPS.filter(c =>
      ph >= c.ph[0] && ph <= c.ph[1] &&
      c.texture.includes(texture) &&
      // allow near-match on water to avoid empty results, but score lower
      (c.season === season)
    ).map(c => {
      const waterScore = ({ low: 0.4, med: 0.7, high: 1.0 }[water] || 0.6);
      const fit = 0.5 + 0.3 * waterScore + 0.2; // simple composite
      const priceSignal = 1.0; // placeholder; can be dynamic
      const score = Math.round(c.price * priceSignal * fit);
      const reason = [
        "Matches soil pH",
        "texture fit",
        water: ${water},
        season: ${season}
      ].join(", ");
      return { crop: c, score, reason };
    });

    // If none matched strictly, relax water constraint
    const strict = candidates;
    if (strict.length) {
      return strict.sort((a, b) => b.score - a.score).slice(0, 3);
    }

    const relaxed = CROPS.filter(c =>
      ph >= c.ph[0] && ph <= c.ph[1] &&
      c.texture.includes(texture) &&
      c.season === season
    ).map(c => {
      const score = Math.round(c.price * 0.9);
      return { crop: c, score, reason: "pH, texture, season match (water relaxed)" };
    placeholder; can be dynamic
      const score = Math.round(c.price * priceSignal * fit);
      const reason = [
        "Matches soil pH",
        "texture fit",
        water: ${water},
        season: ${season}
      ].join(", ");
      return { crop: c, score, reason };
    });

    // If none matched strictly, relax water constraint
    const strict = candidates;
    if (strict.length) {
      return strict.sort((a, b) => b.score - a.score).slice(0, 3);
    }

    const relaxed = CROPS.filter(c =>
      ph >= c.ph[0] && ph <= c.ph[1] &&
      c.texture.includes(texture) &&
      c.season === season
    ).map(c => {
      const score = Math.round(c.price * 0.9);
      return { crop: c, score, reason: "pH, texture, season match (water relaxed)" };
    });

    return relaxed.sort((a, b) => b.score - a.score).slice(0, 3);
  }

  // Irrigation schedule using ET0 proxy and Kc
  function genIrrigationPlan(crop, sowDate, season) {
    const et0 = season === "kharif" ? 5.0 : 3.5; // mm/day approximation
    const events = [];
    const stageOffsets = cumulative(crop.stageDays);
    crop.kc.forEach((kc, i) => {
      const daysInStage = crop.stageDays[i];
      const mmPerDay = et0 * kc;
      const interval = Math.max(4, Math.round(35 / mmPerDay)); // days between irrigations
      const count = Math.max(1, Math.floor(daysInStage / interval));
      for (let j = 0; j < count; j++) {
        const d = new Date(sowDate);
        d.setDate(d.getDate() + (stageOffsets[i] + j * interval));
        const mm = Math.round(mmPerDay * 1.2); // safety factor
        events.push({
          date: fmtDate(d),
          depthMM: mm,
          volumeLPerHa: mm * 10000
        });
      }
    });
    return events.slice(0, 10);
  }

  function cumulative(arr) {
    const out = [0];
    for (let i = 0; i < arr.length - 1; i++) out.push(out[i] + arr[i]);
    return out;
  }

  // Fertilizer plan with simple soil-test correction
  function genFertilizerPlan(crop, soil) {
    const need = crop.fert;
    const corr = (avail, req) => Math.max(0, Math.round(req - (safeNum(avail) * 0.2))); // crude correction
    const total = {
      N: corr(soil.n, need.N),
      P: corr(soil.p, need.P),
      K: corr(soil.k, need.K)
    };
    // Convert N to urea (46% N), P2O5 assumed as SSP? Keep NPK as elemental for clarity
    const urea = Math.round(total.N / 0.46);

    return { total, ureaApproxKgPerHa: urea, splits: need.splits, labels: need.labels };
  }

  function scheduleFertilizerDates(sowDate, plan) {
    // Offsets tuned for common stages (can be crop-specific later)
    const offsets = [0, 25, 55, 75];
    const out = [];
    plan.splits.forEach((frac, idx) => {
      const d = new Date(sowDate);
      d.setDate(d.getDate() + (offsets[idx] || 0));
      out.push({ when: fmtDate(d), label: plan.labels[idx] || Stage ${idx + 1}, frac });
    });
    return out;
  }

  // Render helpers
  function renderPlanCard(rec, sowDate, soil, input) {
    const c = rec.crop;
    const irr = genIrrigationPlan(c, sowDate, input.season);
    const fert = genFertilizerPlan(c, soil);
    const fertDates = scheduleFertilizerDates(sowDate, fert);
    const harvest = new Date(sowDate);
    harvest.setDate(harvest.getDate() + c.duration);

    const fertSplitLines = fertDates.map((s, idx) => {
      const N = Math.round(fert.total.N * (fert.splits[idx] || 0));
      // P mostly basal; K split basal:rest
      const P = Math.round(fert.total.P * (idx === 0 ? 1 : 0));
      const K = Math.round(fert.total.K * (idx === 0 ? 0.6 : 0.4 / Math.max(1, fert.splits.length - 1)));
      return <li>${s.when} — ${s.label}: N ${N} kg, P ${P} kg, K ${K} kg</li>;
    }).join("");

    const irrLines = irr.map(e =>
      <li>${e.date}: ${e.depthMM} mm (${e.volumeLPerHa.toLocaleString()} L/ha)</li>
    ).join("");

    return `
      <div class="card">
        <h3>${c.name}</h3>
        <p><strong>Why:</strong> ${rec.reason}</p>
        <p><strong>Score:</strong> ${rec.score}</p>

        <p><strong>Timeline:</strong> Sowing ${fmtDate(sowDate)} → Harvest ${fmtDate(harvest)} (${c.duration} days)</p>

        <h4>Irrigation</h4>
        <ul>${irrLines || "<li>Rainfed or minimal irrigation recommended.</li>"}</ul>

        <h4>Fertilizer</h4>
        <p><strong>Total (kg/ha):</strong> N ${fert.total.N}, P ${fert.total.P}, K ${fert.total.K}</p>
        <p><strong>Urea approx:</strong> ${fert.ureaApproxKgPerHa} kg/ha (46% N)</p>
        <ul>${fertSplitLines}</ul>

        <h4>Practices</h4>
        <ul>
          <li><strong>Seed rate:</strong> ${c.practices.seedRate}</li>
          <li><strong>Spacing:</strong> ${c.practices.spacing}</li>
          <li><strong>Weeding:</strong> ${c.practices.weeding}</li>
          <li><strong>Notes:</strong> ${c.practices.notes}</li>
        </ul>
      </div>
    `;
  }

  // Main submit handler
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    results.innerHTML = "";

    const ph = parseFloat($("#ph")?.value || "0");
    const texture = $("#texture")?.value || "loam";
    const water = $("#water")?.value || "med";
    const season = $("#season")?.value || "kharif";
    const sowingInput = $("#sowing")?.value || ""; // optional
    const sowDate = parseDate(sowingInput);

    // Optional soil-test fields (if present)
    const n = parseFloat($("#n")?.value || "0");
    const p = parseFloat($("#p")?.value || "0");
    const k = parseFloat($("#k")?.value || "0");

    const input = { ph, texture, water, season };
    const soil = { n, p, k };

    // Validate minimal inputs
    if (!ph || isNaN(ph)) {
      results.innerHTML = <div class="card">Please enter valid Soil pH (e.g., 6.8).</div>;
      return;
    }

    const recs = recommend(input);

    if (!recs.length) {
      results.innerHTML = <div class="card">No suitable crops found for these conditions. Try adjusting water availability or texture.</div>;
      return;
    }

    // Render recommendations + detailed plans
    const html = recs.map(r => renderPlanCard(r, sowDate, soil, input)).join("");
    results.innerHTML = html;
    // Scroll to results if long page
    results.scrollIntoView({ behavior: "smooth", block: "start" });
  });
})