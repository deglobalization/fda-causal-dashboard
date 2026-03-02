// ── Seed-based pseudo-random for reproducibility ──
export const seededRandom = (seed) => {
  let s = seed;
  return () => { s = (s * 16807 + 0) % 2147483647; return (s - 1) / 2147483646; };
};

// ── Generate synthetic stock price data around an FDA event ──
export function generateEventData(basePrice, approvalProb, seed = 42) {
  const rng = seededRandom(seed);
  const days = [];
  let price = basePrice;
  const eventDay = 60;
  const totalDays = 120;
  const approved = rng() < approvalProb;
  const drift = approved ? 0.002 : -0.001;

  for (let i = 0; i < totalDays; i++) {
    const dayLabel = i - eventDay;
    const vol = i >= eventDay - 5 && i <= eventDay + 5 ? 0.04 : 0.015;
    let shock = 0;
    if (i === eventDay) shock = approved ? basePrice * (0.08 + rng() * 0.12) : -basePrice * (0.1 + rng() * 0.15);
    const noise = (rng() - 0.5) * 2 * vol * basePrice;
    const trendDrift = i > eventDay ? drift * basePrice : 0;
    price = Math.max(price + noise + shock + trendDrift, basePrice * 0.5);

    days.push({
      day: dayLabel,
      price: +price.toFixed(2),
      volume: Math.round((800000 + rng() * 400000) * (i >= eventDay - 2 && i <= eventDay + 2 ? 3.5 : 1)),
      event: i === eventDay,
      approved,
    });
  }
  return { days, approved };
}

// ── Causal Inference: Event Study (CAR) ──
export function computeEventStudy(data) {
  const eventIdx = data.findIndex(d => d.event);
  const pre = data.slice(Math.max(0, eventIdx - 30), eventIdx);
  const avgReturn = pre.reduce((s, d, i) => i > 0 ? s + (d.price - pre[i - 1].price) / pre[i - 1].price : s, 0) / (pre.length - 1);

  let car = 0;
  return data.map((d, i) => {
    const actualReturn = i > 0 ? (d.price - data[i - 1].price) / data[i - 1].price : 0;
    const ar = actualReturn - avgReturn;
    if (d.day >= -10) car += ar;
    return { ...d, abnormalReturn: +(ar * 100).toFixed(3), car: +(car * 100).toFixed(3), expectedPrice: i > 0 ? +(data[i - 1].price * (1 + avgReturn)).toFixed(2) : d.price };
  });
}

// ── Causal Inference: Difference-in-Differences ──
export function computeDID(treatmentData, basePrice, seed = 99) {
  const rng = seededRandom(seed);
  let controlPrice = basePrice * (0.95 + rng() * 0.1);
  return treatmentData.map((d, i) => {
    const noise = (rng() - 0.5) * 0.012 * controlPrice;
    controlPrice = Math.max(controlPrice + noise + 0.0005 * controlPrice, basePrice * 0.4);
    const treatmentEffect = d.day >= 0 ? d.price - controlPrice - (treatmentData.find(x => x.day === -1)?.price - controlPrice) : 0;
    return { ...d, controlPrice: +controlPrice.toFixed(2), didEffect: +treatmentEffect.toFixed(2) };
  });
}

// ── Causal Inference: Synthetic Control Method ──
export function computeSCM(treatmentData, basePrice, seed = 77) {
  const rng = seededRandom(seed);
  const donors = Array.from({ length: 5 }, (_, k) => {
    let p = basePrice * (0.85 + rng() * 0.3);
    return treatmentData.map((d, i) => {
      const noise = (rng() - 0.5) * 0.018 * p;
      p = Math.max(p + noise + 0.0003 * p, basePrice * 0.3);
      return +p.toFixed(2);
    });
  });

  const eventIdx = treatmentData.findIndex(d => d.event);
  const weights = donors.map((don) => {
    const preDiff = don.slice(0, eventIdx).reduce((s, p, i) => s + Math.abs(p - treatmentData[i].price), 0);
    return 1 / (preDiff + 1);
  });
  const wSum = weights.reduce((s, w) => s + w, 0);
  const normW = weights.map(w => w / wSum);

  return treatmentData.map((d, i) => {
    const synthetic = donors.reduce((s, don, k) => s + don[i] * normW[k], 0);
    const gap = d.price - synthetic;
    return { ...d, syntheticPrice: +synthetic.toFixed(2), scmGap: +gap.toFixed(2) };
  });
}

// ── Approval Probability Model (Logistic-style scoring) ──
export function computeApprovalScore(drug) {
  const phaseScore = { "Phase 1": 0.15, "Phase 2": 0.35, "Phase 3": 0.65, "Filed": 0.82, "Approved": 0.95 };
  const base = phaseScore[drug.phase] || 0.5;
  const indicationBonus = ["Oncology", "Rare Disease"].some(t => drug.indication.includes(t)) ? 0.05 : 0;
  return Math.min(0.99, base + indicationBonus);
}
