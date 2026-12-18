/* ========== Membership boot: Google sign-in + members list (Firestore) ========== */
// Free lessons are baked into the page. Members-only lessons live in Firestore (collection hy_lessons) and can
// only be read by signed-in users whose email is in hy_members (see firestore.rules). After loading, startApp() runs.
window.MEMBER = { status: "free", email: "", name: "" }; // free | guest | pending | member | offline
(async function boot() {
  const cfg = window.FIREBASE_CONFIG || {};
  const done = () => { try { startApp(); } catch (e) { console.error(e); document.getElementById("view").textContent = "Something went wrong — please reload."; } };
  if (!cfg.apiKey || !window.firebase) return done();
  try {
    firebase.initializeApp(cfg);
    const auth = firebase.auth();
    window.FB = { auth, db: firebase.firestore() };
    try { await auth.getRedirectResult(); } catch (e) {}
    const user = await new Promise(res => { const off = auth.onAuthStateChanged(u => { off(); res(u); }); setTimeout(() => res(auth.currentUser), 6000); });
    if (!user) { MEMBER.status = "guest"; return done(); }
    Object.assign(MEMBER, { email: user.email || "", name: user.displayName || "" });
    try {
      const snap = await FB.db.collection("hy_lessons").get();
      const have = new Set(LESSONS.concat(EXTRAS).map(L => L.id));
      snap.forEach(doc => { const L = JSON.parse(doc.data().json); if (have.has(L.id)) return; (L.track ? EXTRAS : LESSONS).push(L); have.add(L.id); });
      LESSONS.sort((a, b) => a.id - b.id);
      const loaded = new Set(LESSONS.concat(EXTRAS).map(L => L.id));
      for (let i = LOCKED.length - 1; i >= 0; i--) if (loaded.has(LOCKED[i].id)) LOCKED.splice(i, 1);
      MEMBER.status = "member";
    } catch (e) { MEMBER.status = e && e.code === "permission-denied" ? "pending" : "offline"; }
  } catch (e) { console.error(e); MEMBER.status = "offline"; }
  done();
})();
async function memberSignIn() {
  if (!window.FB) return;
  const p = new firebase.auth.GoogleAuthProvider(); p.setCustomParameters({ prompt: "select_account" });
  try { await FB.auth.signInWithPopup(p); location.reload(); }
  catch (e) { if (/popup|operation-not-supported/.test(e.code || "")) FB.auth.signInWithRedirect(p); else alert("Sign-in failed: " + (e.message || e)); }
}
async function memberSignOut() { if (window.FB) { await FB.auth.signOut(); location.reload(); } }
