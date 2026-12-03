/**
 * The browser player for /r/<id>. worker.ts installs dist/race-player.js as text.
 * Node tests install their own string. Without one, /assets/race-player.js answers 404
 * and the page still shows the server-drawn final frame.
 */
let player: string | null = null;

export function installRacePlayer(source: string): void {
  player = source;
}

export function racePlayerSource(): string | null {
  return player;
}
