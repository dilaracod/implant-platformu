/* Ortak oturum ve kullanıcı yardımcıları (login.js ve script.js kullanır).
   NOT: Bu yalnızca tarayıcıda çalışan bir demo katmanıdır; gerçek güvenlik için sunucu tarafı kimlik doğrulama gerekir.
   Şifreler artık düz metin değil, PBKDF2 ile türetilmiş özet olarak saklanır. */
(function () {
  "use strict";

  const USERS_KEY = "app_users";
  const SESSION_KEY = "active_user";
  const SECRET_FIELDS = ["salt", "hash", "password"];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) { return fallback; }
  }
  function writeJSON(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch (_) { return false; }
  }

  const normEmail = (e) => String(e || "").trim().toLowerCase();
  const toHex = (buf) => Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");

  function randomSalt() {
    const a = new Uint8Array(16);
    crypto.getRandomValues(a);
    return toHex(a);
  }

  async function hashPassword(password, salt) {
    if (!window.crypto || !crypto.subtle) throw new Error("no-crypto");
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
    const bits = await crypto.subtle.deriveBits(
      { name: "PBKDF2", salt: enc.encode(salt), iterations: 150000, hash: "SHA-256" }, key, 256);
    return toHex(bits);
  }

  function publicUser(u) {
    const copy = Object.assign({}, u);
    SECRET_FIELDS.forEach((f) => delete copy[f]);
    return copy;
  }

  const getUsers = () => readJSON(USERS_KEY, []);
  const saveUsers = (users) => writeJSON(USERS_KEY, users);

  function session() {
    const u = readJSON(SESSION_KEY, null);
    if (!u || !u.email) return null;
    return publicUser(u);
  }

  async function register({ name, email, password, role }) {
    const users = getUsers();
    const mail = normEmail(email);
    if (users.some((u) => normEmail(u.email) === mail)) return { error: "exists" };
    const salt = randomSalt();
    const hash = await hashPassword(password, salt);
    users.push({ name: name.trim(), email: mail, role, salt, hash, avatar: "",
      age: "", missingTeeth: "Belirtilmedi", chronicDisease: "Belirtilmedi", smoking: "Belirtilmedi", healthConsent: false });
    if (!saveUsers(users)) return { error: "storage" };
    return { ok: true, email: mail };
  }

  async function login(email, password) {
    const users = getUsers();
    const mail = normEmail(email);
    const idx = users.findIndex((u) => normEmail(u.email) === mail);
    if (idx === -1) return null;
    const u = users[idx];
    let valid = false;
    if (u.hash && u.salt) {
      valid = (await hashPassword(password, u.salt)) === u.hash;
    } else if (typeof u.password === "string") {
      // Eski düz metin kayıt: doğrula ve hemen güvenli biçime çevir
      valid = u.password === password;
      if (valid) {
        u.salt = randomSalt();
        u.hash = await hashPassword(password, u.salt);
        delete u.password;
        users[idx] = u;
        saveUsers(users);
      }
    }
    if (!valid) return null;
    const pub = publicUser(u);
    writeJSON(SESSION_KEY, pub);
    return pub;
  }

  /* patch: { name, email, avatar, age, ... , newPassword } */
  async function updateProfile(originalEmail, patch) {
    const users = getUsers();
    const idx = users.findIndex((u) => normEmail(u.email) === normEmail(originalEmail));
    if (idx === -1) return { error: "missing" };
    const next = Object.assign({}, users[idx]);
    const newPassword = patch.newPassword;
    const data = Object.assign({}, patch);
    delete data.newPassword;
    if (data.email) {
      data.email = normEmail(data.email);
      if (data.email !== normEmail(next.email) && users.some((u, i) => i !== idx && normEmail(u.email) === data.email)) {
        return { error: "exists" };
      }
    }
    Object.assign(next, data);
    if (newPassword) {
      try {
        next.salt = randomSalt();
        next.hash = await hashPassword(newPassword, next.salt);
        delete next.password;
      } catch (_) { return { error: "crypto" }; }
    }
    users[idx] = next;
    if (!saveUsers(users)) return { error: "storage" };
    const pub = publicUser(next);
    writeJSON(SESSION_KEY, pub);
    return { ok: true, user: pub };
  }

  function logout() { try { localStorage.removeItem(SESSION_KEY); } catch (_) {} }

  function deleteCurrent() {
    const s = session();
    if (s) saveUsers(getUsers().filter((u) => normEmail(u.email) !== normEmail(s.email)));
    logout();
  }

  window.Auth = { session, register, login, updateProfile, logout, deleteCurrent, normEmail };
})();
