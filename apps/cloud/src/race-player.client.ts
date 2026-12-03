/**
 * Browser player for /r/<id>. Built to dist/race-player.js by scripts/bundle.mjs and served at
 * /assets/race-player.js. Reads the options from #race-data and draws the same frame(t) the server drew.
 */
import { createLineRace, mountLineRace } from "../../../packages/core/src/race.ts";
import type { LineRaceOptions } from "../../../packages/core/src/race-data.ts";

const root = document.querySelector<HTMLElement>("[data-race-page]");
const raw = document.getElementById("race-data")?.textContent;
const stage = root?.querySelector<HTMLElement>("[data-race-stage]");
const play = root?.querySelector<HTMLButtonElement>("[data-race-play]");
const replay = root?.querySelector<HTMLButtonElement>("[data-race-replay]");
const scrub = root?.querySelector<HTMLInputElement>("[data-race-scrub]");
const time = root?.querySelector<HTMLElement>("[data-race-time]");

if (root && raw && stage && play && replay && scrub && time) {
  const { options } = JSON.parse(raw) as { options: LineRaceOptions };
  const race = createLineRace(options);
  const reduced = typeof matchMedia === "function" && matchMedia("(prefers-reduced-motion: reduce)").matches;
  let scrubbing = false;
  const clock = (ms: number) => {
    const seconds = Math.max(0, Math.round(ms / 1000));
    return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
  };
  const player = mountLineRace(stage, race, {
    from: reduced ? 1 : 0,
    autoplay: true,
    onFrame(t, playing) {
      if (!scrubbing) scrub.value = String(Math.round(t * 1000));
      play.textContent = playing ? "Pause" : t >= 0.999 ? "Play again" : "Play";
      time.textContent = `${clock(t * race.duration)} / ${clock(race.duration)}`;
    },
  });
  for (const control of [play, replay, scrub]) control.disabled = false;
  play.addEventListener("click", () => (player.playing ? player.pause() : player.play()));
  replay.addEventListener("click", () => {
    player.seek(0);
    player.play();
  });
  scrub.addEventListener("pointerdown", () => {
    scrubbing = true;
    player.pause();
  });
  scrub.addEventListener("input", () => player.seek(Number(scrub.value) / 1000));
  scrub.addEventListener("change", () => {
    scrubbing = false;
  });
}
