export type EpisodeFunnelTone = "support" | "readiness" | "direct";

/** Readiness takes precedence when both topic groups appear, following the ordered rules. */
export function episodeFunnelTone(title: string, description: string): EpisodeFunnelTone {
  const text = `${title} ${description}`.toLowerCase().replace(/’/g, "'");
  if (/intervention|interventionist|refuses treatment|won't go to treatment|rehab|treatment/.test(text)) {
    return "readiness";
  }
  if (/crisis|overdose|emergency|arrest|right now/.test(text)) {
    return "direct";
  }
  return "support";
}