import { Trip, DisruptionInput, ImpactAnalysisResult, RecoveryPlan } from '@/types';
import { formatTimeOnly } from './dependency-engine';
import { evaluateRefundEligibility } from './refund-engine';

export interface AssistantContext {
  trip: Trip;
  activeDisruption?: DisruptionInput | null;
  impactResult?: ImpactAnalysisResult | null;
  recoveryPlans?: RecoveryPlan[] | null;
}

export async function generateAssistantResponse(
  userQuery: string,
  context: AssistantContext
): Promise<string> {
  const { trip, activeDisruption, impactResult, recoveryPlans } = context;
  const q = userQuery.toLowerCase().trim();
  const currency = trip.currency || '₹';

  // 1. If Gemini API key is available, attempt LLM call
  const geminiApiKey = process.env.GEMINI_API_KEY;
  if (geminiApiKey) {
    try {
      const prompt = `
You are TravelGuard AI, an expert travel resilience assistant.
Answer the user's question directly based on their live trip itinerary:

Trip Name: ${trip.title} (${trip.destination})
Itinerary Items:
${trip.items.map(i => `- ${i.type}: ${i.title} (${formatTimeOnly(i.startTime)} - ${formatTimeOnly(i.endTime)}), Cost: ${currency}${i.cost}, Policy: ${i.cancellationPolicy.description}`).join('\n')}

Active Disruption: ${activeDisruption ? `Delayed ${activeDisruption.delayMinutes} mins (${activeDisruption.reason})` : 'None currently'}
Impact Summary: ${impactResult ? `Time lost: ${impactResult.totalTimeLostMinutes}m, Extra cost: ${currency}${impactResult.totalExtraCost}, Refund recoverable: ${currency}${impactResult.totalRefundRecoverable}` : 'Normal operations'}
Available Recovery Plans: ${recoveryPlans?.map(p => `${p.title} (Cost: ${currency}${p.additionalCost}, Activities: ${p.activitiesPreserved}/${p.totalActivities}, Rec: ${p.isRecommended})`).join(' | ') || 'None generated yet'}

User Question: "${userQuery}"

Provide a concise, highly structured, helpful answer formatted in Markdown with bold highlights and bullet points.
`;
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${geminiApiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
          }),
        }
      );
      if (response.ok) {
        const data = await response.json();
        const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) return text;
      }
    } catch (err) {
      console.warn('Gemini API call failed, falling back to deterministic response:', err);
    }
  }

  // 2. Intelligent Deterministic Fallback Rules
  if (q.includes('delayed 2') || q.includes('delay 2 hour') || q.includes('2 hours')) {
    return `### ⏱️ Impact of a 2-Hour Flight Delay

If **${trip.items[0]?.title || 'your flight'}** is delayed by **2 hours**:
- **Airport Transfer:** 🔴 **Missed.** The transfer pickup was scheduled at **18:30**, but you will land at **20:00**.
- **Hotel Check-in:** 🟡 **Delayed.** You will arrive at **Le Grand Paris** around **20:45**. Automatic late check-in notice will be dispatched so your room is held.
- **Day 2 Louvre Museum (10:00):** 🟢 **Safe.** Your morning schedule remains unaffected.
- **Day 2 Eurostar Train (16:00):** 🟢 **Safe.**

💡 **Recommendation:** We suggest applying **Plan B (Fastest Recovery)** or rebooking an on-demand express taxi (+${currency}1,850) upon landing.`;
  }

  if (q.includes('refund') || q.includes('cancellation') || q.includes('money back')) {
    const refundEvals = trip.items.map(item => evaluateRefundEligibility(item));
    const refundableItems = refundEvals.filter(r => r.isEligible);
    const nonRefundableItems = refundEvals.filter(r => !r.isEligible);

    return `### 💰 Refund & Cancellation Eligibility for Your Trip

**Refundable / Credit-Protected Bookings:**
${refundableItems.map(r => `• **${r.itemTitle}:** ${r.statusLabel} (${currency}${r.refundableAmount.toLocaleString()}) — *${r.explanation}*`).join('\n')}

**Non-Refundable / Protected via Airline Guarantee:**
${nonRefundableItems.map(r => `• **${r.itemTitle}:** Non-refundable directly (${currency}${r.itemCost.toLocaleString()}). Covered by airline rerouting protocols.`).join('\n')}

💎 **Total Recoverable Amount:** **${currency}${refundEvals.reduce((s, r) => s + r.refundableAmount, 0).toLocaleString()}**`;
  }

  if (q.includes('cheapest') || q.includes('cost') || q.includes('low cost') || q.includes('plan a')) {
    return `### 🏷️ Cheapest Recovery Option: Plan A (Lowest Cost)

- **Additional Out-of-Pocket Cost:** **${currency}1,850**
- **Activities Preserved:** **3 of 4 activities**
- **Strategy:** Rebooks to the next scheduled airport shuttle (+${currency}650), sends free late check-in notification to the hotel, and reschedules the Louvre VIP tour by 1 hour.
- **Time Lost:** ~2h 15m.

💡 Select **Plan A** in the Recovery Plans tab to apply this low-cost route immediately.`;
  }

  if (q.includes('fastest') || q.includes('best') || q.includes('plan b') || q.includes('recommend')) {
    return `### ⚡ Fastest Recovery Option: Plan B (AI Recommended)

- **Additional Cost:** **${currency}3,900**
- **Time Lost:** Only **30 minutes** (Saves 2h 30m)
- **Activities Preserved:** **4 of 4 (100% Intact)**
- **Strategy:** Dispatches an on-demand VIP private chauffeur to CDG Terminal 2E arrival gate, activates digital key check-in, and maintains 100% of your museum, Eurostar train, and Amsterdam canal tour schedule.

🌟 **Why AI Recommends It:** Although Plan B costs ${currency}2,050 more than Plan A, it completely protects your ₹8,500 Eurostar train connection and ensures zero missed experiences.`;
  }

  if (q.includes('museum') || q.includes('louvre') || q.includes('activity')) {
    return `### 🎨 Louvre Museum VIP Tour Status

- **Scheduled Time:** Day 2 at **10:00 — 13:00**
- **Status Under 3-Hour Delay:** 🟡 **Buffer Compressed.**
- If you arrive in Paris around 21:45 on Day 1, your morning tour is preserved with a full night's rest.
- If morning transit is congested, **Plan A** automatically shifts your Louvre entry to the **11:30 flexible slot** with zero ticket loss.`;
  }

  if (q.includes('resilience') || q.includes('score')) {
    return `### 🛡️ Trip Resilience Analysis: ${trip.resilienceScore}/100

- **Booking Dependencies:** ${trip.resilienceFactors.dependencies}/100 (Multi-modal transit chain)
- **Time Buffers:** ${trip.resilienceFactors.timeBuffers}/100 (Good buffer between Paris & Amsterdam)
- **Cancellation Flexibility:** ${trip.resilienceFactors.cancellationFlexibility}/100 (High refund protection on hotels & transfers)
- **Alternative Availability:** ${trip.resilienceFactors.alternativeAvailability}/100 (Multiple rail & ride-share alternates)

💡 **Tip:** Adding a 45-minute buffer between airport arrival and city transfer increases your resilience score to **84/100**.`;
  }

  return `### 🧭 TravelGuard AI Assistant

I am actively monitoring **${trip.title}** (${trip.destination}).

**Key Itinerary Highlights:**
• **Flight AI 204:** Delhi → Paris CDG (${formatTimeOnly(trip.items[0]?.startTime || '')})
• **Airport Transfer & Hotel:** Le Grand Paris Opera
• **Eurostar Train 9042:** Paris → Amsterdam Centraal
• **Amsterdam Boutique Hotel & Canal Cruise**

You can ask me:
1. *"What happens if my flight is delayed 2 hours?"*
2. *"Which bookings can I get refunded?"*
3. *"What is the cheapest recovery option?"*
4. *"Can I still make my museum booking?"*
5. *"Why is Plan B recommended?"*`;
}
