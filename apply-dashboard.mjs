// Home screen tidy-up: action cards first, then "Needs your attention" (top 4), then the three money numbers.
// Targets, numbers, pipeline, news and tips move into one collapsed "More" box. Safe to run twice.
import fs from "node:fs";

function load(file) {
  if (!fs.existsSync(file)) { console.error(`MISSING ${file} - send me ${file}`); process.exit(1); }
  const raw = fs.readFileSync(file, "utf8");
  return { file, crlf: raw.includes("\r\n"), s: raw.replace(/\r\n/g, "\n"), changed: false };
}
function save(f) { if (f.changed) fs.writeFileSync(f.file, f.crlf ? f.s.replace(/\n/g, "\r\n") : f.s); }
function need(f, label, str) { if (!f.s.includes(str)) { console.error(`MISSING anchor "${label}" in ${f.file} - send me ${f.file}`); process.exit(1); } }
function slice(f, label, from, to) {
  const a = f.s.indexOf(from); const b = a < 0 ? -1 : f.s.indexOf(to, a + from.length);
  if (a < 0 || b < 0) { console.error(`MISSING anchor "${label}" in ${f.file} - send me ${f.file}`); process.exit(1); }
  return { a, b, text: f.s.slice(a, b) };
}

// 1. DashboardView
const v = load("src/app/app/DashboardView.tsx");
if (v.s.includes('<details className="group')) {
  // Version a (targets inside "More"): bring the monthly targets back out, under the three money cards.
  const inside = "            <MonthlyTargets stats={monthly} />\n";
  if (v.s.includes(inside)) {
    v.s = v.s.replace(inside, "").replace('        <details className="group', () => "        <MonthlyTargets stats={monthly} />\n\n        <details className=\"group").replace("More: your numbers and tips", "More: your numbers and tips");
    v.changed = true; console.log("  done: monthly targets back on the home screen");
  } else console.log("  already: DashboardView");
}
else {
  need(v, "news line", "        {hasAnyDocs && <WhatsNew items={news} />}\n\n");
  need(v, "nudges prop type", "  nudges?: React.ReactNode;\n};");
  need(v, "nudges destructure", "  news,\n  nudges,\n}: DashboardViewProps) {");
  const metrics = slice(v, "metrics", '        <section aria-label="Business overview"', "        </section>\n");
  const attention = slice(v, "attention", '          <section aria-labelledby="attention-heading"', '          </section>\n\n          <section aria-labelledby="pipeline-heading"');
  const pipeline = slice(v, "pipeline", '          <section aria-labelledby="pipeline-heading"', "          </section>\n        </div>");
  const metricsText = metrics.text + "        </section>\n";
  let attentionText = attention.text + "          </section>\n";
  const mapOld = "{actionItems.map((item, i) => <AttentionRow key={item.id} item={item} index={i} />)}\n              </ul>";
  if (!attentionText.includes(mapOld)) { console.error(`MISSING anchor "attention list" in ${v.file} - send me ${v.file}`); process.exit(1); }
  const openOld = '{actionItems.length ? (\n              <ul className="mt-5 flex flex-col gap-2.5">';
  if (!attentionText.includes(openOld)) { console.error(`MISSING anchor "attention open" in ${v.file} - send me ${v.file}`); process.exit(1); }
  attentionText = attentionText
    .replace(openOld, () => '{actionItems.length ? (\n              <>\n              <ul className="mt-5 flex flex-col gap-2.5">')
    .replace(mapOld, () => "{actionItems.slice(0, 4).map((item, i) => <AttentionRow key={item.id} item={item} index={i} />)}\n              </ul>\n              {actionItems.length > 4 && (\n                <p className=\"mt-3 text-xs font-semibold text-ink/55\">And {actionItems.length - 4} more in <Link href=\"/app/documents\" className=\"underline underline-offset-2\">All documents</Link>.</p>\n              )}\n              </>");
  const pipelineText = pipeline.text + "          </section>\n";
  const monthlyLine = "        <MonthlyTargets stats={monthly} />\n\n";
  const scoreLine = "        {hasAnyDocs && <Scoreboard data={scoreboard} />}\n\n";
  need(v, "monthly line", monthlyLine); need(v, "scoreboard line", scoreLine);

  // Cut the old block (from {nudges} to the end of the grid) and rebuild it in the new order.
  const start = v.s.indexOf("        {nudges}\n");
  const endMarker = "          </section>\n        </div>\n";
  const end = v.s.indexOf(endMarker, v.s.indexOf('aria-labelledby="pipeline-heading"')) + endMarker.length;
  if (start < 0 || end < endMarker.length) { console.error(`MISSING anchor "layout block" in ${v.file} - send me ${v.file}`); process.exit(1); }
  const more = `        <details className="group fade-up rounded-3xl border border-ink/10 bg-white shadow-[0_8px_30px_-24px_rgba(17,45,35,.35)]">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-5 py-4 text-sm font-extrabold text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-yebo [&::-webkit-details-marker]:hidden">
            <span>More: your numbers and tips</span>
            <span aria-hidden="true" className="text-ink/45 transition group-open:rotate-180">▾</span>
          </summary>
          <div className="flex flex-col gap-6 border-t border-ink/10 bg-paper/60 p-4 sm:p-6">
            {hasAnyDocs && <WhatsNew items={news} />}
            {extras}
            {hasAnyDocs && <Scoreboard data={scoreboard} />}
${pipelineText}          </div>
        </details>
`;
  const block = `        {nudges}\n\n${attentionText}\n${metricsText}\n        <MonthlyTargets stats={monthly} />\n\n${more}`;
  let s = v.s.slice(0, start) + block + v.s.slice(end);
  s = s.replace("        {hasAnyDocs && <WhatsNew items={news} />}\n\n", "")
       .replace("  nudges?: React.ReactNode;\n};", "  nudges?: React.ReactNode;\n  // Weekly report, Instant Pay and the rating card: kept inside the collapsed \"More\" box.\n  extras?: React.ReactNode;\n};")
       .replace("  news,\n  nudges,\n}: DashboardViewProps) {", "  news,\n  nudges,\n  extras,\n}: DashboardViewProps) {");
  v.s = s; v.changed = true; console.log("  done: DashboardView");
}
save(v);

// 2. page.tsx: split the cards into "act on now" and "extras"
const p = load("src/app/app/page.tsx");
if (p.s.includes("extras={")) console.log("  already: page");
else {
  const a1 = "          <WrappedCard />\n          <WeeklyCard />\n";
  const a2 = '          <div className="[&>section]:mb-0 empty:hidden">\n            <InstantPayCard />\n          </div>\n          <RateYeboOwner />\n        </>\n      }\n';
  need(p, "page: top cards", a1); need(p, "page: bottom cards", a2);
  p.s = p.s.replace(a1, () => "          <WrappedCard />\n")
    .replace(a2, () => '        </>\n      }\n      extras={\n        <>\n          <WeeklyCard />\n          <div className="[&>section]:mb-0 empty:hidden">\n            <InstantPayCard />\n          </div>\n          <RateYeboOwner />\n        </>\n      }\n');
  p.changed = true; console.log("  done: page");
}
save(p);

// 3. "After the yes" shows at most 3 lines
const m = load("src/app/app/MoneyReady.tsx");
if (m.s.includes("items.slice(0, 3)")) console.log("  already: money to move");
else { need(m, "money list", "items.slice(0, 5)"); m.s = m.s.replace("items.slice(0, 5)", "items.slice(0, 3)"); m.changed = true; console.log("  done: money to move"); }
save(m);
console.log("Done. Now: NODE_OPTIONS=--max-old-space-size=4096 pnpm build");
