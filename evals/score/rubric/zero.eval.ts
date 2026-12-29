import { defineScoreEval } from "niceeval";
import { equals } from "niceeval/expect";

export default defineScoreEval({
  description: "A normal complete zero score",
  tags: ["gallery", "score", "zero"],
  test(t) {
    t.check("actual", equals("expected"))
      .score(4)
      .label("Mismatched contribution yields complete zero");
  },
});
