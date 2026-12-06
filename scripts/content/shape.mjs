export function pack({ needs, empathize, locate, illuminate, move, tip, avoid, cards }) {
  return {
    family: {
      what_the_buyer_needs: needs,
      elim_playbook: {
        empathize,
        locate,
        illuminate,
        move_forward: move,
      },
      coach_tip: tip,
      avoid,
    },
    objections: cards,
  };
}

export function card({ industry, difficulty, seed = false, objection, concern, beats, follow, tip, why, wrongs }) {
  if (beats.length !== 4) throw new Error(`Need 4 beats for: ${objection}`);
  if (wrongs.length !== 3) throw new Error(`Need 3 wrongs for: ${objection}`);
  return {
    ...(seed ? { seed: true } : {}),
    industries: Array.isArray(industry) ? industry : [industry],
    difficulty,
    objection,
    hidden_concern: concern,
    best_response: beats.join(" "),
    elim_beats: beats,
    follow_up_question: follow,
    coach_tip: tip,
    best_rationale: why,
    wrong: wrongs.map(([trap, text, rationale]) => ({ trap, text, rationale })),
  };
}
