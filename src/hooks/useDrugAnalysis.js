import { useMemo } from "react";
import { generateEventData, computeEventStudy, computeDID, computeSCM } from "../data/causalEngine";

export default function useDrugAnalysis(drug) {
  const { eventData, didData, scmData, approved } = useMemo(() => {
    const raw = generateEventData(drug.basePrice, drug.approvalProb, drug.id * 137);
    const ev = computeEventStudy(raw.days);
    const did = computeDID(raw.days, drug.basePrice, drug.id * 53);
    const scm = computeSCM(raw.days, drug.basePrice, drug.id * 71);
    return { eventData: ev, didData: did, scmData: scm, approved: raw.approved };
  }, [drug.id]);

  const metrics = useMemo(() => {
    const eventIdx = eventData.findIndex(d => d.event);
    const priceAtEvent = eventData[eventIdx]?.price || 0;
    const priceAfter = eventData[Math.min(eventIdx + 20, eventData.length - 1)]?.price || 0;
    const maxCAR = Math.max(...eventData.filter(d => d.day >= 0).map(d => Math.abs(d.car)));
    const scmMaxGap = Math.max(...scmData.filter(d => d.day >= 0).map(d => Math.abs(d.scmGap)));
    const didEffect = didData.filter(d => d.day >= 5 && d.day <= 20).reduce((s, d) => s + d.didEffect, 0) / 15;
    return {
      priceChange: ((priceAfter - priceAtEvent) / priceAtEvent * 100).toFixed(1),
      maxCAR: maxCAR.toFixed(2),
      scmMaxGap: scmMaxGap.toFixed(2),
      avgDID: didEffect.toFixed(2),
      eventPrice: priceAtEvent.toFixed(2),
    };
  }, [eventData, scmData, didData]);

  return { eventData, didData, scmData, approved, metrics };
}
