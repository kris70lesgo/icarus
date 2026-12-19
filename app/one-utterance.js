// Stop capture after the next locally detected utterance, while allowing its
// transcription and command to finish normally.
function onceSpoken(speech, stopped) {
  const submit = speech.submit;
  const next = (...args) => {
    speech.submit = submit;
    stopped();
    return submit(...args);
  };
  speech.submit = next;
}

module.exports = { onceSpoken };
