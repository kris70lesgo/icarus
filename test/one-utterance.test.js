const test = require("node:test");
const assert = require("node:assert/strict");
const { onceSpoken } = require("../app/one-utterance");

test("automatic listening ends capture once before submitting the command", () => {
  const events = [];
  const speech = {
    submit: (...args) => {
      events.push(["submit", ...args]);
      return "submitted";
    },
  };
  onceSpoken(speech, () => events.push(["stop"]));
  assert.equal(speech.submit("audio", "pending"), "submitted");
  speech.submit("next");
  assert.deepEqual(events, [
    ["stop"],
    ["submit", "audio", "pending"],
    ["submit", "next"],
  ]);
});
