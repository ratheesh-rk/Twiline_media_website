(() => {
const params = new URLSearchParams(location.search);
const state = { type: params.get("type") || "All", home: "All" };
const uniq = k => ["All", ...new Set(PROJECTS.map(p => p[k]))];
if (!uniq("type").includes(state.type)) state.type = "All";
const bar = (key, label) => `<fieldset><legend>${label}</legend>${uniq(key).map(v => `<button type="button" data-k="${key}" data-v="${v}" aria-pressed="${state[key] === v}">${v}</button>`).join("")}</fieldset>`;
const draw = () => {
  document.getElementById("filters").innerHTML = bar("type", "Room") + bar("home", "Home");
  const list = PROJECTS.filter(p => (state.type === "All" || p.type === state.type) && (state.home === "All" || p.home === state.home));
  document.getElementById("count").textContent = `${list.length} ${list.length === 1 ? "project" : "projects"}`;
  document.getElementById("list").innerHTML = list.length ? list.map(projectCard).join("") : `<p>No sample project matches both choices. <button type="button" class="link" data-reset>Show all</button></p>`;
};
document.getElementById("main").addEventListener("click", e => {
  const b = e.target.closest("[data-k]");
  if (b) { state[b.dataset.k] = b.dataset.v; draw(); document.querySelector(`[data-k="${b.dataset.k}"][data-v="${b.dataset.v}"]`).focus(); }
  if (e.target.closest("[data-reset]")) { state.type = state.home = "All"; draw(); }
});
draw();
})();
