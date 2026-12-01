const terms = process.argv.slice(2);
for (const s of terms) {
  const u = new URL("https://ru.wikisource.org/w/api.php");
  u.searchParams.set("action", "query");
  u.searchParams.set("list", "search");
  u.searchParams.set("srsearch", s);
  u.searchParams.set("format", "json");
  u.searchParams.set("srlimit", "10");
  try {
    const r = await fetch(u, { headers: { "User-Agent": "LecturaApp/1.0" } });
    const j = await r.json();
    console.log(`${s}\n  ${j.query.search.map((x) => x.title).join("\n  ")}`);
  } catch (e) {
    console.log(`${s}\tERR ${e.message}`);
  }
  await new Promise((x) => setTimeout(x, 1500));
}