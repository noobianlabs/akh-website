import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const project = (path) => fileURLToPath(new URL(path, import.meta.url));
const roles = [
  ["Akh Launch Art Director", "Art direction", "launch-art-direction"],
  ["Akh Launch Product Editor", "Product story and offer", "launch-product-story"],
  ["Akh Launch Web Producer", "Website design and implementation", "launch-web-production"],
  ["Akh Launch Critic", "Visual and usability review", "launch-critique"],
];

const privateDirection = project("./owner-direction.local.md");
const brief = [readFileSync(project("./launch-brief.md"), "utf8")];
if (existsSync(privateDirection)) brief.push(readFileSync(privateDirection, "utf8"));

const team = {
  version: 1,
  teams: [{name: "Akh Launch Studio", brief: brief.join("\n")}],
  defaults: {
    team: "Akh Launch Studio", model: "codex/gpt-6.2-sol", effort: "high",
    cwd: project("../"), approval: "ask", computer: "off",
  },
  bots: roles.map(([name, title, skill]) => ({
    name, title,
    skills: [{file: project(`../agents/skills/${skill}/SKILL.md`), enabled: true}],
  })),
  rooms: [{
    name: "Akh Website Studio", team: "Akh Launch Studio", responder: "mentions",
    members: roles.map(([name]) => name),
  }],
};
process.stdout.write(JSON.stringify(team, null, 2));
