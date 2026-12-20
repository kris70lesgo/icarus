const { WhisperGateway } = require("./vercel");

const base = "https://api.fireworks.ai/inference/v1";

class Nexus extends WhisperGateway {
  static stream = true;
  static label = "Nexus";
  static endpoint = base + "/chat/completions";
}

module.exports = { Nexus };
