import { defineScoreEval } from "niceeval";

export default defineScoreEval({
  description: "A skipped Score Attempt retained outside ranking",
  tags: ["state", "score", "skipped"],
  test(t) {
    t.score(9).label("Score retained before skip");
    t.skip("DELIBERATE_EXPECTED_SCORE_SKIP_MARKER");
  },
});
