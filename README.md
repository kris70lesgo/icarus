# Icarus

Icarus is a voice controlled desktop workspace for independent builders. It turns spoken or typed requests into desktop actions and lets you save and preview repeatable workflows.

## What you can do

- Use Ctrl + Space to open the bar and start a single voice command.
- Transcribe locally with Whisper on macOS and Windows.
- Choose an AI provider in Settings, including DeepSeek.
- Save parameterized workflows and preview their steps before running them.
- Choose the sensitive actions review setting to reduce interruptions. Review detection is best effort. Check the target before granting access.

## Getting started

Requirements include Node.js 22.13 or newer, npm, Git, CMake and a C++ toolchain for building the local speech server. macOS requires Accessibility, Screen Recording and Microphone permissions for desktop and voice features.

```sh
npm ci
npm run whisper
cp .env.example .env
npm run start:local
```

Add your own `DEEPSEEK_API_KEY` to the private `.env` file if you want DeepSeek. To connect Nexus Auto, create a Nexus API key at <https://nexus.fireworks.ai/settings/api-keys>, then choose Nexus in Icarus Settings and enter the key. Icarus sends requests to Nexus Auto at Fireworks and stores a key entered in Settings using the operating system key store. You may also set `FIREWORKS_NEXUS_API_KEY` in the private `.env` file. Nexus currently uses the `auto` model route. Never commit keys. For the optional larger multilingual speech model, run `npm run voice:small` and set `OPENSKY_WHISPER_MODEL=ggml-small-q5_1.bin` in `.env`. The default base model is faster. Linux has a different desktop integration and does not include the packaged speech server.

## Workflow example

Type these commands into the desktop bar:

```text
save workflow find-text ["find on page","type {{query}}"]
preview workflow find-text with ferry tickets
run workflow find-text with ferry tickets
```

Preview displays the ordered actions and hides text entered by a type step. Running a workflow can change the active application. Use a harmless page for the example.

## Buildathon

Target track is Indie. See [submission preparation](docs/icarus-buildathon.md) for the demo outline, provenance and remaining Nexus work. Nexus is a coding agent connection. It is separate from the AI provider used by the desktop app.

## Credits and license

Icarus builds on [Opensky](https://github.com/saadkamal/opensky) at commit `4c1b65e`, by Saad Kamal and Opensky contributors, under the MIT license. The desktop agent, native controls and much of the existing interface originate there. Icarus changes include one utterance listening, the sensitive actions review mode, optional multilingual speech model selection, and workflow preview. See [LICENSE](LICENSE) for the original copyright and license. Third party dependencies and models retain their respective licenses.
