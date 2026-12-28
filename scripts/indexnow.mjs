// Tells Bing, Yandex, Naver, Seznam and Yep that pages changed (indexnow.org).
// Run it after a deploy is live, with only the pages that really changed:
//   node scripts/indexnow.mjs /ai /products/sfa
// In Git Bash put MSYS_NO_PATHCONV=1 in front, or it turns the paths into C:\\... ones.
// The key is public by design: it only proves we own the site.
const host = "ozzo.co.in";
const key = "0bd4c7a847fff7f8f9fbe547b965e3cf";
const urlList = process.argv.slice(2).map((p) => `https://${host}${p === "/" ? "" : p}`);
if (!urlList.length) throw new Error("Give at least one path, such as /ai");
const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
});
console.log(res.status, res.statusText, await res.text(), `${urlList.length} pages`);
if (!res.ok) process.exit(1);
