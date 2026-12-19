// ===== Membership settings (edit these) =====
// Firebase web config from the dedicated 學華語很簡單 Firebase project: console → Project settings → General → Your apps.
// It is safe to publish; access is controlled by the Firestore rules in firestore.rules.
// While apiKey is empty the site runs in "free only" mode (first 3 of each section, no sign-in).
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyAGWcRFuN5F_GHp4X4RMKOusJXNgt1vGpc",
  authDomain: "mandarin-made-easy.firebaseapp.com",
  projectId: "mandarin-made-easy",
  storageBucket: "mandarin-made-easy.firebasestorage.app",
  messagingSenderId: "736650630572",
  appId: "1:736650630572:web:d7298cdb42fe223b2a5609"
};
// Gmail address(es) allowed to manage members in admin.html (must match firestore.rules).
window.ADMIN_EMAILS = ["tinachang19790501@gmail.com"];
// How new learners ask to join (shown on the "Members only" page).
window.JOIN_CONTACT = { email: "tinachang19790501@gmail.com", line: "tinachang0501", page: "" };
