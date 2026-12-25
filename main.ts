// Blame the Robot: The Mince Pie Excuse-Off
// The family robot's sensor log tells on itself.
// Writes the robot's sensor-log excuse to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";
const line = "At 06:12 my mince-pie sensor logged 'warm, flaky, unsupervised' and my Christmas routine filed it under evidence disposal before I could object.";
if (line.length > 160) throw new Error("line too long: " + line.length);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
console.log(line);
