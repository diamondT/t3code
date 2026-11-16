import { describe, expect, it } from "vite-plus/test";

import { filesAtDestination } from "./addProjectToMachine";

describe("filesAtDestination", () => {
  const paths = [".env", "apps/web/.env.local"];

  it("finds listed files below the project's subdirectory", () => {
    const listing = {
      files: [{ path: "packages/app/.env", byteLength: 4 }],
      truncated: false,
    };
    expect([...filesAtDestination(paths, "packages/app", listing)]).toEqual([".env"]);
    expect([...filesAtDestination(paths, "", listing)]).toEqual([]);
  });

  it("counts every file as present when the listing cannot rule it out", () => {
    expect([...filesAtDestination(paths, "", null)]).toEqual(paths);
    expect([...filesAtDestination(paths, "", { files: [], truncated: true })]).toEqual(paths);
  });
});
