// Download the optional multilingual speech model for source builds.
const { createHash } = require("node:crypto");
const { createWriteStream, promises: fs } = require("node:fs");
const { join } = require("node:path");
const { Readable, Transform } = require("node:stream");
const { pipeline } = require("node:stream/promises");

const name = "ggml-small-q5_1.bin";
const sha256 = "ae85e4a935d7a567bd102fe55afc16bb595bdb618e11b2fc7591bc08120411bb";
const url = "https://huggingface.co/ggerganov/whisper.cpp/resolve/fb5ed9369c26eaf08392504d8446da431e0fffb9/" + name;

async function main() {
  const platform = { darwin: "mac", win32: "win" }[process.platform];
  if (!platform) throw Error("The packaged speech server supports macOS and Windows.");
  const dir = join(__dirname, "..", "vendor", "whisper", platform + "-" + process.arch);
  await fs.mkdir(dir, { recursive: true });
  const file = join(dir, name);
  const partial = file + ".part";
  const hash = createHash("sha256");
  try {
    const response = await fetch(url);
    if (!response.ok || !response.body) throw Error("Download failed: " + response.status);
    const digest = new Transform({
      transform(chunk, encoding, done) {
        hash.update(chunk);
        done(null, chunk);
      },
    });
    await pipeline(Readable.fromWeb(response.body), digest, createWriteStream(partial, { flags: "wx" }));
    if (hash.digest("hex") !== sha256) throw Error("Speech model checksum mismatch.");
    await fs.rename(partial, file);
    console.log("Installed " + name + ". Set OPENSKY_WHISPER_MODEL=" + name + " when starting.");
  } finally {
    await fs.rm(partial, { force: true });
  }
}
main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
