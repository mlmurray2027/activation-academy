/**
 * Verified start and stop seconds for the voice lessons (51 to 100), keyed by lesson slug.
 * A lesson with an entry here plays that excerpt on both screens and goes black at the stop time.
 * A lesson without one opens the featured talk and keeps its takeaway and action.
 * Only add a time after playing the talk and confirming the first and last sentences.
 */
export const verifiedCuts: Record<string, { start: number; end: number }> = {};
