const test = require("node:test");
const assert = require("node:assert/strict");
const { Guard } = require("../app/controls/guard");
const { reviewLevel } = require("../app/providers");

test("sensitive review allows routine actions and sending", () => {
  const guard = new Guard({
    access: { close() {} },
    reviewMode: () => "sensitive",
  });
  assert.equal(reviewLevel({ reviewMode: "sensitive" }), "sensitive");
  for (const kind of [null, "send", "move", "unknown"])
    assert.equal(guard.asks({ action: "click" }, null, kind), false);
  for (const kind of ["credentials", "pay", "delete", "run", "agree", "record"])
    assert.equal(guard.asks({ action: "click" }, null, kind), true);
});

test("typing in a recognized protected field requires approval", async () => {
  let proposal;
  const guard = new Guard({
    access: { close() {} },
    bounds: () => ({ x: 0, y: 0, width: 100, height: 100 }),
    reviewMode: () => "sensitive",
    read: async () => "frame",
    patchMatches: () => true,
    approve: async (p) => {
      proposal = p;
      return false;
    },
  });
  guard.focused = async () => ({ window: "window", secure: true });
  await assert.rejects(
    guard.before({ action: "type", text: "example" }, async () => {}),
    /cancelled/,
  );
  assert.equal(proposal.kind, "credentials");
  assert.equal(proposal.hand, true);
});
