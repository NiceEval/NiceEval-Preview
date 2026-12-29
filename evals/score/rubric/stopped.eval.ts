import { defineScoreEval } from "niceeval";
import { equals } from "niceeval/expect";

export default defineScoreEval({
  description: "require stops on mismatch, zeroes gated score, and omits unreachable contributions",
  tags: ["gallery", "score", "require"],
  async test(t) {
    t.score(2).label("Earned before require");
    await t.check("actual", equals("expected"))
      .score(3)
      .label("Stopping mismatch")
      .require();
    t.score(100).label("Unreachable direct score");
  },
});
