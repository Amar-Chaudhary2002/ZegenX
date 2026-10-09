import fs from "fs";

const FILE = "src/data/articles.js";
const OUT = "src/data/articleContent.js";

const src = fs.readFileSync(FILE, "utf8");
const start = src.indexOf("// Block types the renderer");
const split = src.indexOf(
  "// ========================= Blogs Articles with Meta",
);
if (start < 0 || split < 0) throw new Error("Marker comment not found");

const header = src.slice(0, start);
const content = src.slice(start, split);
const rest = src.slice(split);

const importLines = header.split("\n").filter((l) => l.startsWith("import"));
const nameOf = (l) => l.match(/import\s+(\w+)/)[1];
const uses = (text, name) => new RegExp(`\\b${name}\\b`).test(text);

const contentImports = importLines.filter((l) => uses(content, nameOf(l)));
const articleImports = importLines.filter((l) => uses(rest, nameOf(l)));

const names = [...content.matchAll(/^const (\w+Content) =/gm)].map((m) => m[1]);
const exported = content.replace(
  /^const (\w+Content) =/gm,
  "export const $1 =",
);

fs.writeFileSync(OUT, contentImports.join("\n") + "\n\n" + exported);
fs.writeFileSync(
  FILE,
  articleImports.join("\n") +
    `\n\nimport {\n  ${names.join(",\n  ")},\n} from "./articleContent";\n\n` +
    rest,
);
console.log("Done:", names.length, "content arrays moved");
