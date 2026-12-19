import { dockerSandbox } from "niceeval/sandbox";

/**
 * Official, immutable Node 26.15.1 runtime used only while regenerating the Record.
 * NiceEval pulls it on a cold Docker host and reuses Docker's local cache.
 * Static report rendering reads the committed Record and never starts Docker.
 */
export const PREVIEW_NODE_IMAGE =
  "node:26.15.1-slim@sha256:93330489917cc57bb5e8a42bed374e39b892d93bb7b8389b61e2a139f434016c";

export function previewNodeSandbox() {
  return dockerSandbox({
    source: { type: "image", image: PREVIEW_NODE_IMAGE },
    user: "node",
    lifetimeMs: 10 * 60_000,
  });
}
