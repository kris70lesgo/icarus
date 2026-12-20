const test = require("node:test");
const assert = require("node:assert/strict");
const { Nexus } = require("../app/nexus");
const {
  availableKey,
  defaults,
  readKey,
  saveConfig,
} = require("../app/providers");

const storage = {
  isEncryptionAvailable: () => true,
  encryptString: (key) => Buffer.from(key),
  decryptString: (secret) => secret.toString(),
};

test("Nexus saves only its own key and accepts only Nexus Auto", () => {
  const prefs = {
    provider: "nexus",
    key: "fw_synthetic-key",
    model: "auto",
    preferences: "",
  };
  const saved = saveConfig({}, prefs, storage, {});
  assert.equal(defaults.nexus, "auto");
  assert.equal(readKey("nexus", saved, storage, {}), prefs.key);
  assert.equal(
    readKey("nexus", saved, storage, { FIREWORKS_NEXUS_API_KEY: "fw_env" }),
    "fw_env",
  );
  assert.equal(
    availableKey({}, { FIREWORKS_NEXUS_API_KEY: "fw_env" }),
    "nexus",
  );
  assert.throws(
    () => saveConfig({}, { ...prefs, key: "sk-not-nexus" }, storage, {}),
    /Nexus API key beginning with fw_/,
  );
  assert.throws(
    () => saveConfig({}, { ...prefs, model: "other-model" }, storage, {}),
    /Nexus uses Nexus Auto/,
  );
});

test("Nexus sends streaming requests to Fireworks with the Nexus key", async () => {
  const answers = [];
  const bot = new Nexus(
    "fw_synthetic-key",
    {
      model: "auto",
      preferences: "",
      arm() {},
      cancel() {},
      status() {},
      frame: async () => "data:image/jpeg;base64,AA==",
      act: assert.fail,
      error: assert.fail,
      done: (answer) => answers.push(answer),
    },
    async (url, options) => {
      assert.equal(
        url,
        "https://api.fireworks.ai/inference/v1/chat/completions",
      );
      assert.equal(options.headers.Authorization, "Bearer fw_synthetic-key");
      assert.equal(options.redirect, "error");
      const body = JSON.parse(options.body);
      assert.equal(body.model, "auto");
      assert.equal(body.stream, true);
      assert.equal(body.tools[0].function.name, "desktop");
      return Response.json({
        choices: [{ message: { role: "assistant", content: "Nexus works." } }],
      });
    },
  );
  await bot.ask("Check this screen");
  assert.deepEqual(answers, ["Nexus works."]);
});
