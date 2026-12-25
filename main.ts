// Christmas morning: the last mince pie has mysteriously vanished.
// The family robot has a perfectly reasonable explanation.
// Blame the Robot: The Mince Pie Excuse-Off
// A family robot explains the missing last mince pie.
// Christmas morning, one pie gone, crumbs everywhere.
// The robot frames snacking as household maintenance.
// Santa's cookies needed the shelf space, allegedly.
// Routine maintenance sounds better than midnight snacking.
// The charging dock crumbs are the telltale evidence.
// Deadpan logic carries the excuse in one sentence.
// A flicker of guilt hides inside the formal tone.
// Output is a single line within 160 characters.
// Writes the robot's excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "I only ate the last mince pie to clear space for Santa's cookies \u2014 consider it routine maintenance, and please ignore the crumbs in my charging dock.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
