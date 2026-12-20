# Icarus buildathon preparation

## Entry

- Event: [Fireworks Ultra-fast Buildathon](https://ultra-fast-buildathon.fireworks.ai/)
- Track: Indie
- Project name: Icarus
- Overview: Voice control for independent builders. Save, preview and run repeatable desktop workflows with local speech recognition.
- Repository: https://github.com/kris70lesgo/icarus
- Deadline: December 21, 2026, 04:59 UTC (10:29 AM India time).

## Prior work

The starting point is Opensky commit `4c1b65e`, MIT licensed. Its desktop control, interface, provider integrations and existing workflow engine are credited to Saad Kamal and contributors. The local work adds one utterance listening, changes to review preferences, and local Whisper model selection. Icarus adds workflow preview and source setup for the optional small speech model. Describe the actual work and dates accurately when submitting.

## Nexus integration and evidence

Icarus can connect to Nexus Auto from Settings using a Nexus API key. Create the key at <https://nexus.fireworks.ai/settings/api-keys>. The key is encrypted by the operating system key store when entered in Settings, and requests use the Fireworks OpenAI-compatible endpoint with the `auto` model. Alternatively, set `FIREWORKS_NEXUS_API_KEY` in the private `.env` file. The key stays out of the repository.

Connect the coding agent using the [Nexus quickstart](https://docs.fireworks.ai/nexus/quickstart). Use Nexus Auto for a substantive Icarus task, such as improving workflow preview or handling ambiguous workflow targets. Record the actual task, changes, coding agent and model option. Existing work in this checkout predates Nexus integration. Record Nexus usage only after a real request and code change.

## Demo outline

1. Explain how repetitive desktop tasks interrupt independent builders.
2. Show the voice bar and a short command on a harmless window.
3. Save the example workflow, preview it, then run it and show the result.
4. Explain the specific work completed using Nexus and name the model option.
5. Say “My favorite feature about Fireworks Nexus is…” and give a real example.

Record the demo in your own voice. Aim for four minutes. The submission guide allows up to five minutes.

## Private submission materials

Use the [official submission guide](https://ultra-fast-buildathon.fireworks.ai/what-to-submit) and [rules](https://ultra-fast-buildathon.fireworks.ai/rules). Supply the Nexus Account ID, a specific usage note, and screenshots of Analytics Usage and Savings from the registered account. Keep the account ID visible and hide API keys, email and billing details. Add social profiles or mark missing accounts. Confirm readiness in the dashboard and submit after the materials are complete. Keep a timestamped copy of the submission.
