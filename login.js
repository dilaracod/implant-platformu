(function () {
    "use strict";

    const TEXT = {
        tr: {
            back: "Ana sayfaya dön", sideTitle: "Hesabınızla, anlatımı size göre ayarlayın",
            sideText: "Hasta ve ziyaretçiler sade anlatımla, öğrenci ve hekimler protokol ve tork değerleriyle başlar. İstediğiniz an değiştirebilirsiniz.",
            tabLogin: "Giriş Yap", tabRegister: "Kayıt Ol", loginTitle: "Tekrar hoş geldiniz", email: "E-posta adresi", password: "Şifre",
            loginSubmit: "Giriş yap", registerTitle: "Hesap oluşturun", name: "İsim soyisim", passwordNew: "Şifre belirleyin (en az 8 karakter)",
            role: "Rolünüz", rolePick: "Rolünüzü seçin", roleStudent: "Öğrenci", roleDentist: "Diş Hekimi", rolePatient: "Hasta", roleVisitor: "Ziyaretçi",
            registerSubmit: "Hesap oluştur", localNote: "Hesap bilgileriniz yalnızca bu tarayıcıda saklanır; şifre özet olarak tutulur.",
            showPw: "Şifreyi göster", hidePw: "Şifreyi gizle",
            errFill: "Lütfen tüm alanları doldurun.", errEmail: "Geçerli bir e-posta adresi girin.", errPw: "Şifre en az 8 karakter olmalıdır.",
            errExists: "Bu e-posta adresi zaten kayıtlı. Giriş yapmayı deneyin.", errBad: "E-posta veya şifre hatalı.",
            errCrypto: "Bu işlem için güvenli bağlantı (https) gerekir.", errStorage: "Tarayıcı verileri kaydedemedi. Gizli sekmede olabilirsiniz.",
            okRegistered: "Kayıt tamamlandı. Şimdi giriş yapabilirsiniz."
        },
        en: {
            back: "Back to home", sideTitle: "Set the explanations to fit you with an account",
            sideText: "Patients and visitors start with plain language; students and dentists start with protocol and torque values. Change it any time.",
            tabLogin: "Sign In", tabRegister: "Register", loginTitle: "Welcome back", email: "Email address", password: "Password",
            loginSubmit: "Sign in", registerTitle: "Create an account", name: "Full name", passwordNew: "Choose a password (at least 8 characters)",
            role: "Your role", rolePick: "Select your role", roleStudent: "Student", roleDentist: "Dentist", rolePatient: "Patient", roleVisitor: "Visitor",
            registerSubmit: "Create account", localNote: "Your account details are stored only in this browser; the password is kept as a hash.",
            showPw: "Show password", hidePw: "Hide password",
            errFill: "Please fill in all fields.", errEmail: "Enter a valid email address.", errPw: "Password must be at least 8 characters.",
            errExists: "This email address is already registered. Try signing in.", errBad: "Incorrect email or password.",
            errCrypto: "A secure connection (https) is required for this.", errStorage: "The browser could not save data. You may be in a private window.",
            okRegistered: "Registration complete. You can sign in now."
        }
    };

    const $ = (id) => document.getElementById(id);
    const getLang = () => { try { return localStorage.getItem("siteLang") === "en" ? "en" : "tr"; } catch (_) { return "tr"; } };
    const t = (k) => TEXT[getLang()][k];

    function paint() {
        const L = getLang();
        document.documentElement.lang = L;
        document.title = L === "en" ? "Sign In / Register" : "Giriş Yap / Kayıt Ol";
        $("langLabel").textContent = L.toUpperCase();
        document.querySelectorAll("[data-i18n]").forEach((el) => { const v = TEXT[L][el.dataset.i18n]; if (v) el.textContent = v; });
        document.querySelectorAll(".pw-toggle").forEach((b) => {
            const shown = $(b.dataset.target).type === "text";
            b.setAttribute("aria-label", shown ? t("hidePw") : t("showPw"));
        });
    }
    $("langBtn").addEventListener("click", () => {
        const next = getLang() === "tr" ? "en" : "tr";
        try { localStorage.setItem("siteLang", next); localStorage.setItem("lang", next); } catch (_) {}
        paint();
    });

    if (Auth.session()) { window.location.replace("index.html"); return; }

    const tabLogin = $("tabLogin"), tabRegister = $("tabRegister"), formLogin = $("formLogin"), formRegister = $("formRegister");
    function showTab(login) {
        tabLogin.classList.toggle("active", login);
        tabRegister.classList.toggle("active", !login);
        tabLogin.setAttribute("aria-selected", String(login));
        tabRegister.setAttribute("aria-selected", String(!login));
        formLogin.classList.toggle("active", login);
        formRegister.classList.toggle("active", !login);
    }
    tabLogin.addEventListener("click", () => showTab(true));
    tabRegister.addEventListener("click", () => showTab(false));

    document.querySelectorAll(".pw-toggle").forEach((b) => b.addEventListener("click", () => {
        const input = $(b.dataset.target);
        input.type = input.type === "password" ? "text" : "password";
        b.firstElementChild.className = input.type === "text" ? "fa-regular fa-eye-slash" : "fa-regular fa-eye";
        paint();
    }));

    const msg = (el, text, ok) => { el.textContent = text || ""; el.classList.toggle("ok", !!ok); };
    const validEmail = (e) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
    const modeForRole = (role) => (role === "Öğrenci" || role === "Diş Hekimi" ? "clinical" : "patient");

    formRegister.addEventListener("submit", async (e) => {
        e.preventDefault();
        const out = $("registerMsg");
        const name = $("regName").value.trim(), email = $("regEmail").value.trim(), password = $("regPassword").value, role = $("regRole").value;
        if (!name || !email || !password || !role) return msg(out, t("errFill"));
        if (!validEmail(email)) return msg(out, t("errEmail"));
        if (password.length < 8) return msg(out, t("errPw"));
        const btn = formRegister.querySelector(".submit-btn");
        btn.disabled = true;
        try {
            const res = await Auth.register({ name, email, password, role });
            if (res.error === "exists") return msg(out, t("errExists"));
            if (res.error) return msg(out, t("errStorage"));
            msg(out, "");
            showTab(true);
            $("loginEmail").value = res.email;
            msg($("loginMsg"), t("okRegistered"), true);
            $("loginPassword").focus();
        } catch (_) { msg(out, t("errCrypto")); }
        finally { btn.disabled = false; }
    });

    formLogin.addEventListener("submit", async (e) => {
        e.preventDefault();
        const out = $("loginMsg");
        const email = $("loginEmail").value.trim(), password = $("loginPassword").value;
        if (!email || !password) return msg(out, t("errFill"));
        const btn = formLogin.querySelector(".submit-btn");
        btn.disabled = true;
        try {
            const user = await Auth.login(email, password);
            if (!user) return msg(out, t("errBad"));
            try { localStorage.setItem("siteUserMode", modeForRole(user.role)); } catch (_) {}
            window.location.href = "index.html";
        } catch (_) { msg(out, t("errCrypto")); }
        finally { btn.disabled = false; }
    });

    paint();
})();
