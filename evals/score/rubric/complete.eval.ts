import { defineScoreEval } from "niceeval";
import { defineScoreMatch, includes } from "niceeval/expect";

export default defineScoreEval({
  description: "Complete Score with matched, mismatched, measurement, and direct contributions",
  tags: ["gallery", "score", "complete"],
  async test(t) {
    const turn = await t.send("preview/state/score-complete");
    turn.succeeded().score(2).label("Completed turn");
    await t.group("Complete rubric", () => {
      t.check(turn.reply, includes("Completed"))
        .score(3)
        .label("Matched Boolean contribution");
      t.check(turn.reply, includes("never-present"))
        .score(5)
        .label("Mismatched Boolean contributes zero");
      t.check(turn.reply, defineScoreMatch({
        name: "rubric measurement",
        score: (value: string) => (value.includes("score-complete") ? 0.75 : 0),
      })).gate(0.5).score(4).label("Measurement contributes three points");
      t.score(1).label("Direct score contribution");
    });
  },
});
