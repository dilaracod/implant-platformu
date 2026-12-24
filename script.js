(function () {
    "use strict";

    const { LANG_TEXT, CARD_MODE_DETAILS, CARD_REGISTRY, AI_TO_3D_MATCHERS } = window.SITE_CONTENT;

    /* Yapılandırma: index.html içinde window.APP_CONFIG ile değiştirilebilir.
       aiEndpoint boşsa asistan, sayfadaki kartlardan yerel yanıt üretir (API anahtarı tarayıcıya konmaz). */
    const CONFIG = Object.assign({
        aiEndpoint: "",
        simOrigin: "https://implant-wise-ai-dental-platform.vercel.app"
    }, window.APP_CONFIG || {});
    const SIM_BASE_URL = CONFIG.simOrigin.replace(/\/$/, "") + "/";

    /* ---------- yardımcılar ---------- */
    const $ = (id) => document.getElementById(id);
    const $$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
    const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
    const stripNum = (s) => String(s || "").replace(/^\d+\.\s*/, "");
    const store = {
        get(k, fb) { try { const v = localStorage.getItem(k); return v === null ? fb : v; } catch (_) { return fb; } },
        set(k, v) { try { localStorage.setItem(k, v); } catch (_) {} },
        remove(k) { try { localStorage.removeItem(k); } catch (_) {} },
        getJSON(k, fb) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : fb; } catch (_) { return fb; } },
        setJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (_) {} }
    };
    const getLang = () => (store.get("siteLang", "tr") === "en" ? "en" : "tr");
    const D = () => LANG_TEXT[getLang()];
    const cardCount = CARD_REGISTRY.reduce((n, t) => n + t.cards.length, 0);
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const pageContextState = {
        userMode: store.get("siteUserMode", "patient") === "clinical" ? "clinical" : "patient",
        sectionKey: "navSimulation",
        selectedCardId: null,
        selectedCardTitle: "",
        selectedCardDetails: ""
    };

    /* ---------- Dil ---------- */
    function paintLanguage(lang, fromIframe) {
        const L = lang === "en" ? "en" : "tr";
        store.set("siteLang", L);
        store.set("lang", L);
        const dict = LANG_TEXT[L];
        document.documentElement.lang = L;
        document.title = dict.pageTitle;
        $("currentLangLabel").textContent = L.toUpperCase();

        $$("[data-i18n]").forEach((el) => {
            const k = el.getAttribute("data-i18n");
            if (dict[k] === undefined) return;
            const v = el.hasAttribute("data-strip") ? stripNum(dict[k]) : dict[k];
            el.textContent = v.replace("{n}", el.dataset.n || cardCount);
        });
        $$("[data-i18n-html]").forEach((el) => {
            const k = el.getAttribute("data-i18n-html");
            if (dict[k] !== undefined) el.innerHTML = dict[k]; // yalnızca kendi sözlüğümüz
        });
        $$("[data-i18n-label]").forEach((el) => { const v = dict[el.getAttribute("data-i18n-label")]; if (v) el.setAttribute("aria-label", v); });
        $$("[data-i18n-title]").forEach((el) => { const v = dict[el.getAttribute("data-i18n-title")]; if (v) el.setAttribute("title", v); });

        $("atlasSearchInput").placeholder = dict.atlasSearchPlaceholder;
        $("aiInput").placeholder = dict.aiPlaceholder;
        $("aiSendBtn").setAttribute("aria-label", L === "en" ? "Send" : "Gönder");
        ["inlineAge", "updateAge"].forEach((id) => { const el = $(id); if (el) el.placeholder = L === "en" ? "e.g. 35" : "Örn: 35"; });
        ["inlineChronicDetail", "updateChronicDiseaseDetail"].forEach((id) => { const el = $(id); if (el) el.placeholder = dict.chronicDetailPlaceholder; });
        $("updatePassword").placeholder = dict.passwordPlaceholder;
        const heroStage = $("heroStage");
        if (heroStage) heroStage.setAttribute("aria-label", dict.heroStageCaption);

        if (fromIframe) $("implantSimIframe").setAttribute("data-synced-lang", L);
        else syncSimIframeLanguage(L);

        updateFullscreenLabels();
        syncAuthUI();
        applyUserMode(pageContextState.userMode);
        renderInsights();
        renderProfileLabelsForEmpty();
    }

    function renderProfileLabelsForEmpty() {
        const s = Auth.session();
        if (!s) $("dropdownUserName").textContent = D().defaultUserName;
    }

    /* ---------- Mod (hasta / klinik) ---------- */
    function applyUserMode(mode) {
        const m = mode === "clinical" ? "clinical" : "patient";
        pageContextState.userMode = m;
        store.set("siteUserMode", m);
        $("modePatientBtn").classList.toggle("is-active", m === "patient");
        $("modeClinicalBtn").classList.toggle("is-active", m === "clinical");
        $("modePatientBtn").setAttribute("aria-pressed", String(m === "patient"));
        $("modeClinicalBtn").setAttribute("aria-pressed", String(m === "clinical"));
        const active = document.querySelector(".edu-panel.is-active");
        if (active) {
            const sel = active.querySelector(".edu-card.is-selected") || active.querySelector(".edu-card");
            if (sel) renderInspector(active, sel, { silent: true });
        }
        updateAssistantContextUI();
        renderGuide();
    }
    $("modePatientBtn").addEventListener("click", () => applyUserMode("patient"));
    $("modeClinicalBtn").addEventListener("click", () => applyUserMode("clinical"));

    /* ---------- Kartlar ---------- */
    const heroViewer = window.Card3DViewer.create();
    const inspectorViewer = window.Card3DViewer.create();
    const cardMeta = {}; // id -> { tabId, badgeKey, hue, el }

    function buildCards() {
        const tabs = $("eduTabs");
        const panels = $("eduPanels");
        CARD_REGISTRY.forEach((tab, ti) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "edu-tab";
            btn.id = "tab-" + tab.id;
            btn.dataset.tab = tab.id;
            btn.dataset.hue = tab.hue;
            btn.setAttribute("role", "tab");
            btn.setAttribute("aria-controls", "panel-" + tab.id);
            btn.setAttribute("aria-selected", "false");
            btn.tabIndex = -1;
            btn.innerHTML = `<span data-i18n="${tab.titleKey}"></span><span class="tab-count" data-i18n="cardsCount" data-n="${tab.cards.length}"></span>`;
            btn.addEventListener("click", () => selectTab(tab.id));
            btn.addEventListener("keydown", (e) => {
                if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
                e.preventDefault();
                const next = CARD_REGISTRY[(ti + (e.key === "ArrowRight" ? 1 : CARD_REGISTRY.length - 1)) % CARD_REGISTRY.length];
                selectTab(next.id);
                $("tab-" + next.id).focus();
            });
            tabs.appendChild(btn);

            const panel = document.createElement("div");
            panel.className = "edu-panel";
            panel.id = "panel-" + tab.id;
            panel.dataset.hue = tab.hue;
            panel.setAttribute("role", "tabpanel");
            panel.setAttribute("aria-labelledby", btn.id);

            const list = document.createElement("div");
            list.className = "edu-list";
            tab.cards.forEach((c) => {
                const card = document.createElement("button");
                card.type = "button";
                card.className = "edu-card";
                card.dataset.modelId = c.id;
                card.innerHTML = `<span class="card-badge" data-i18n="${c.badgeKey}"></span>
                    <span class="card-title" data-i18n="${c.id}" data-strip></span>
                    <span class="card-desc" data-i18n="${c.id.replace("_t", "_d")}"></span>`;
                card.addEventListener("click", () => { renderInspector(panel, card); });
                list.appendChild(card);
                cardMeta[c.id] = { tabId: tab.id, badgeKey: c.badgeKey, el: card };
            });
            const inspector = document.createElement("article");
            inspector.className = "edu-inspector";
            panel.append(list, inspector);
            panels.appendChild(panel);
        });
    }

    function selectTab(tabId, opts) {
        CARD_REGISTRY.forEach((t) => {
            const on = t.id === tabId;
            const btn = $("tab-" + t.id);
            btn.setAttribute("aria-selected", String(on));
            btn.tabIndex = on ? 0 : -1;
            $("panel-" + t.id).classList.toggle("is-active", on);
        });
        const panel = $("panel-" + tabId);
        const sel = panel.querySelector(".edu-card.is-selected") || panel.querySelector(".edu-card");
        if (sel) renderInspector(panel, sel, { silent: !(opts && opts.announce) });
    }

    function renderInspector(panel, card, opts) {
        const silent = !!(opts && opts.silent);
        const lang = getLang();
        const dict = LANG_TEXT[lang];
        const clinical = pageContextState.userMode === "clinical";
        const id = card.dataset.modelId;
        const meta = cardMeta[id];
        const title = stripNum(dict[id]);
        const badge = dict[meta.badgeKey] || "";
        const clinicalDesc = dict[id.replace("_t", "_d")] || "";
        const use = dict[id.replace("_t", "_u")] || "";
        const entry = (CARD_MODE_DETAILS[id] || {})[lang] || (CARD_MODE_DETAILS[id] || {}).tr;
        const desc = !clinical && entry && entry.patientSummary ? entry.patientSummary : clinicalDesc;
        const rows = !entry ? [] : (clinical
            ? [[dict.protocolLabel, entry.protocol], [dict.torqueLabel, entry.torque]]
            : [[dict.healingLabel, entry.healing], [dict.priceLabel, entry.price]]);

        $$(".edu-card", panel).forEach((c) => c.classList.toggle("is-selected", c === card));
        const inspector = panel.querySelector(".edu-inspector");
        inspector.dataset.hue = panel.dataset.hue;
        inspector.innerHTML = `
            <header class="insp-head" data-hue="${panel.dataset.hue}">
                <span class="card-badge">${esc(badge)}</span>
                <h3 class="insp-title">${esc(title)}</h3>
            </header>
            <div class="insp-stage" tabindex="0" role="img" aria-label="${esc(dict.view3dTag + ": " + title)}"></div>
            <p class="insp-desc">${esc(desc)}</p>
            ${rows.length ? `<dl class="insp-data">${rows.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>` : ""}
            ${use ? `<aside class="insp-note"><h4>${esc(clinical ? dict.indicationLabel : dict.patientIndicationLabel)}</h4><p>${esc(use)}</p></aside>` : ""}`;
        inspectorViewer.mount(inspector.querySelector(".insp-stage"), id, dict);

        if (!silent) {
            pageContextState.sectionKey = "educationCards";
            pageContextState.selectedCardId = id;
            pageContextState.selectedCardTitle = title;
            pageContextState.selectedCardDetails = `${desc} | ${use}`;
            updateAssistantContextUI();
        }
    }

    function jumpToCard(card) {
        if (!card) return;
        const id = card.dataset.modelId;
        selectTab(cardMeta[id].tabId);
        const panel = $("panel-" + cardMeta[id].tabId);
        renderInspector(panel, card);
        const target = window.matchMedia("(max-width: 980px)").matches ? panel.querySelector(".edu-inspector") : $("atlas-section");
        target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
    }

    /* ---------- Kart arama ---------- */
    function cardSearchText(id) {
        const dict = D();
        const e = (CARD_MODE_DETAILS[id] || {})[getLang()] || {};
        return [dict[id], dict[id.replace("_t", "_d")], dict[id.replace("_t", "_u")], dict[cardMeta[id].badgeKey], e.patientSummary, e.protocol]
            .join(" ").toLocaleLowerCase("tr");
    }
    function initSearch() {
        const input = $("atlasSearchInput");
        const box = $("atlasSearchResults");
        const close = () => { box.classList.remove("is-open"); input.setAttribute("aria-expanded", "false"); };
        const run = () => {
            const q = input.value.trim().toLocaleLowerCase("tr");
            if (!q) { box.innerHTML = ""; close(); return; }
            const dict = D();
            const hits = Object.keys(cardMeta).filter((id) => cardSearchText(id).includes(q)).slice(0, 8);
            box.innerHTML = hits.length
                ? hits.map((id) => `<button type="button" class="search-item" role="option" data-id="${id}"><strong>${esc(stripNum(dict[id]))}</strong><span>${esc(dict[cardMeta[id].badgeKey])}</span></button>`).join("")
                : `<div class="search-empty">${esc(dict.searchNoResult)}</div>`;
            box.classList.add("is-open");
            input.setAttribute("aria-expanded", "true");
        };
        input.addEventListener("input", run);
        input.addEventListener("focus", run);
        input.addEventListener("keydown", (e) => {
            if (e.key === "Escape") close();
            if (e.key === "Enter") { const first = box.querySelector(".search-item"); if (first) { e.preventDefault(); first.click(); } }
        });
        box.addEventListener("click", (e) => {
            const b = e.target.closest(".search-item");
            if (!b) return;
            close();
            jumpToCard(cardMeta[b.dataset.id].el);
        });
        document.addEventListener("click", (e) => { if (!input.contains(e.target) && !box.contains(e.target)) close(); });
        $("headerSearchBtn").addEventListener("click", () => {
            closeNav();
            $("atlas-section").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
            setTimeout(() => input.focus({ preventScroll: true }), reduceMotion ? 0 : 450);
        });
    }

    /* ---------- Bölüm takibi (asistan bağlamı + menü) ---------- */
    function initSectionTracking() {
        const sections = $$("[data-section-key]");
        if (!("IntersectionObserver" in window)) return;
        const io = new IntersectionObserver((entries) => {
            entries.forEach((en) => {
                if (!en.isIntersecting) return;
                pageContextState.sectionKey = en.target.dataset.sectionKey;
                $$(".nav-link").forEach((a) => a.removeAttribute("aria-current"));
                const link = document.querySelector(`.nav-link[href="#${en.target.id}"]`);
                if (link) link.setAttribute("aria-current", "true");
                updateAssistantContextUI();
            });
        }, { rootMargin: "-40% 0px -55% 0px" });
        sections.forEach((s) => io.observe(s));
    }

    /* ---------- 3D simülasyon (harici sayfa) ---------- */
    let simSlowTimer = null;
    function showSimLoading() {
        $("simLoading").hidden = false;
        $("simSlow").hidden = true;
        clearTimeout(simSlowTimer);
        simSlowTimer = setTimeout(() => { $("simSlow").hidden = false; }, 12000);
    }
    function postToSim(msgs) {
        const iframe = $("implantSimIframe");
        if (!iframe.contentWindow || !iframe.src) return;
        msgs.forEach((m) => { try { iframe.contentWindow.postMessage(m, CONFIG.simOrigin); } catch (_) {} });
    }
    function syncSimIframeLanguage(lang) {
        const iframe = $("implantSimIframe");
        const target = `${SIM_BASE_URL}?lang=${lang}`;
        $("simOpenNew").href = target;
        if (iframe.getAttribute("data-synced-lang") !== lang) {
            iframe.setAttribute("data-synced-lang", lang);
            showSimLoading();
            iframe.src = target;
        } else {
            postToSim([{ type: "SET_LANGUAGE", lang, language: lang }]);
        }
    }
    function initSim() {
        const iframe = $("implantSimIframe");
        iframe.addEventListener("load", () => {
            if (!iframe.src) return;
            $("simLoading").hidden = true;
            $("simSlow").hidden = true;
            clearTimeout(simSlowTimer);
            const lang = getLang();
            postToSim([{ type: "SET_LANGUAGE", lang, language: lang }, { type: "LANGUAGE_CHANGE", lang, language: lang }]);
        });

        const frame = $("simFrame");
        $("simFullscreenBtn").addEventListener("click", () => {
            if (document.fullscreenElement) document.exitFullscreen();
            else if (frame.requestFullscreen) frame.requestFullscreen().catch(() => {});
        });
        document.addEventListener("fullscreenchange", updateFullscreenLabels);

        window.addEventListener("message", (event) => {
            if (event.origin !== CONFIG.simOrigin) return; // yalnızca kendi simülasyon sayfamız
            const data = event.data;
            if (!data || typeof data !== "object") return;

            const incoming = String(data.lang || data.language || "").toLowerCase();
            if ((incoming === "tr" || incoming === "en") && incoming !== getLang()) paintLanguage(incoming, true);

            const h = Number(data.height);
            if (/resize|height/i.test(String(data.type || "")) && h >= 400 && h <= 8000) {
                frame.style.setProperty("--sim-h", Math.round(h) + "px");
            }
            const picked = data.implantName || data.title || data.selectedModel || data.name;
            if (picked && typeof picked === "string") {
                pageContextState.sectionKey = "navSimulation";
                pageContextState.selectedCardId = null;
                pageContextState.selectedCardTitle = picked.trim().slice(0, 120);
                pageContextState.selectedCardDetails = String(data.description || data.details || "").slice(0, 600);
                updateAssistantContextUI();
            }
        });
    }
    function updateFullscreenLabels() {
        const on = !!document.fullscreenElement;
        const dict = D();
        $("simFullscreenText").textContent = on ? dict.simExitFullscreen : dict.simFullscreen;
        $("simFullscreenIcon").className = on ? "fa-solid fa-compress" : "fa-solid fa-expand";
    }

    /* ---------- Profil ve sağlık bilgileri ---------- */
    const DEFAULT_PROFILE = { age: "", missingTeeth: "Belirtilmedi", chronicDisease: "Belirtilmedi", smoking: "Belirtilmedi", healthConsent: false };
    const NEUTRAL = ["Belirtilmedi", ""];

    function readProfile() {
        const s = Auth.session();
        const src = s || store.getJSON("guest_profile", {});
        return Object.assign({}, DEFAULT_PROFILE, {
            age: src.age || "", missingTeeth: src.missingTeeth || "Belirtilmedi", chronicDisease: src.chronicDisease || "Belirtilmedi",
            smoking: src.smoking || "Belirtilmedi", healthConsent: !!src.healthConsent
        });
    }
    async function writeProfile(patch) {
        const s = Auth.session();
        if (s) return Auth.updateProfile(s.email, patch);
        store.setJSON("guest_profile", Object.assign(readProfile(), patch));
        return { ok: true };
    }
    const hasHealthData = (p) => !NEUTRAL.includes(String(p.age)) || !NEUTRAL.includes(p.missingTeeth) || !NEUTRAL.includes(p.chronicDisease) || !NEUTRAL.includes(p.smoking);

    function setStatus(el, text, kind) {
        el.textContent = text || "";
        el.classList.toggle("is-error", kind === "error");
        el.classList.toggle("is-ok", kind === "ok");
    }

    function fillHealthForms() {
        const p = readProfile();
        $("inlineAge").value = p.age;
        $("inlineMissingTeeth").value = p.missingTeeth;
        $("inlineSmoking").value = p.smoking;
        $("inlineConsent").checked = p.healthConsent;
        const sel = $("inlineChronicSelect");
        const known = p.chronicDisease === "Yok" || p.chronicDisease === "Belirtilmedi";
        sel.value = known ? p.chronicDisease : "Var";
        $("inlineChronicDetailWrap").hidden = known;
        $("inlineChronicDetail").value = known ? "" : p.chronicDisease;
    }

    function renderInsights() {
        const box = $("healthInsights");
        const dict = D();
        const p = readProfile();
        if (!p.healthConsent || !hasHealthData(p)) {
            box.innerHTML = `<p class="insight-empty">${esc(dict.insightsEmpty)}</p>`;
            return;
        }
        const notes = [];
        const related = [];
        const age = parseInt(p.age, 10);
        if (age > 0 && age < 18) notes.push(dict.insAgeMinor);
        if (age >= 65) notes.push(dict.insAgeSenior);
        if (p.missingTeeth === "1-2 Diş") { notes.push(dict.insMissing12); related.push("c0_t1", "c2_t1", "c1_t1"); }
        if (p.missingTeeth === "3 ve daha fazla") { notes.push(dict.insMissing3); related.push("c0_t1", "c2_t2", "b_t2"); }
        if (p.missingTeeth === "Tam dişsizlik") { notes.push(dict.insMissingFull); related.push("c0_t3", "b_t2", "b_t3"); }
        if (p.smoking === "Kullanıyorum") { notes.push(dict.insSmoker); related.push("b_t4"); }
        if (!["Yok", "Belirtilmedi", ""].includes(p.chronicDisease)) { notes.push(dict.insChronic); related.push("b_t2"); }
        const ids = Array.from(new Set(related)).slice(0, 4);
        box.innerHTML = `
            ${notes.length ? `<ul class="insight-list">${notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
            ${ids.length ? `<div class="insight-related"><h4>${esc(dict.insRelated)}</h4><div class="chips">${ids.map((id) => `<button type="button" class="chip" data-id="${id}">${esc(stripNum(dict[id]))}</button>`).join("")}</div></div>` : ""}
            <p class="insight-note">${esc(dict.insGeneral)}</p>`;
    }
    $("healthInsights").addEventListener("click", (e) => {
        const b = e.target.closest(".chip");
        if (b) jumpToCard(cardMeta[b.dataset.id].el);
    });

    function initHealthForm() {
        $("inlineChronicSelect").addEventListener("change", function () {
            $("inlineChronicDetailWrap").hidden = this.value !== "Var";
        });
        $("inlineHealthForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const dict = D();
            const status = $("healthStatus");
            const ageRaw = $("inlineAge").value.trim();
            const age = ageRaw === "" ? "" : parseInt(ageRaw, 10);
            if (ageRaw !== "" && (!(age >= 1 && age <= 120))) { setStatus(status, dict.ageInvalid, "error"); $("inlineAge").focus(); return; }
            if (!$("inlineConsent").checked) { setStatus(status, dict.consentRequired, "error"); $("inlineConsent").focus(); return; }
            const sel = $("inlineChronicSelect").value;
            const res = await writeProfile({
                age: String(age), missingTeeth: $("inlineMissingTeeth").value, smoking: $("inlineSmoking").value,
                chronicDisease: sel === "Var" ? ($("inlineChronicDetail").value.trim() || "Var") : sel, healthConsent: true
            });
            if (res.error) { setStatus(status, dict.aiConnError, "error"); return; }
            setStatus(status, dict.healthSaved, "ok");
            renderInsights();
        });
    }

    /* ---------- Oturum arayüzü ---------- */
    function syncAuthUI() {
        const s = Auth.session();
        $("profileContainer").hidden = !s;
        $("mainLoginBtn").hidden = !!s;
        $("logoutBtn").hidden = !s;
        $("openProfileSettings").hidden = !s;
        if (!s) { $("dropdownUserEmail").textContent = ""; return; }
        $("dropdownUserName").textContent = s.name || D().defaultUserName;
        $("dropdownUserEmail").textContent = s.email || "";
        const img = $("headerUserAvatar");
        if (s.avatar) { img.src = s.avatar; img.hidden = false; $("headerUserIcon").hidden = true; }
        else { img.hidden = true; $("headerUserIcon").hidden = false; }
    }

    /* ---------- Modallar ---------- */
    let lastFocus = null;
    function openModal(m) {
        lastFocus = document.activeElement;
        m.hidden = false;
        document.body.style.overflow = "hidden";
        (m.querySelector(".modal-close") || m).focus();
    }
    function closeModal(m) {
        m.hidden = true;
        document.body.style.overflow = "";
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    function initModals() {
        [$("profileModal"), $("privacyModal")].forEach((m) => {
            m.addEventListener("click", (e) => { if (e.target === m) closeModal(m); });
        });
        $("closeProfileModal").addEventListener("click", () => closeModal($("profileModal")));
        $("closePrivacyModal").addEventListener("click", () => closeModal($("privacyModal")));
        document.addEventListener("keydown", (e) => {
            const open = $$(".modal-overlay").find((m) => !m.hidden);
            if (!open || e.key !== "Tab") return;
            const f = $$("button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href]", open).filter((el) => !el.closest("[hidden]") && el.offsetParent !== null);
            if (!f.length) return;
            const first = f[0], last = f[f.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
            else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
        });
    }

    function openPrivacy() { $("profileDropdown").classList.remove("is-open"); openModal($("privacyModal")); }

    let uploadedAvatar = "";
    let profileOriginalEmail = "";
    function openProfileModal() {
        const s = Auth.session();
        if (!s) return;
        profileOriginalEmail = s.email;
        $("updateName").value = s.name || "";
        $("updateEmail").value = s.email || "";
        $("updateRole").value = s.role || "";
        $("updatePassword").value = "";
        const p = readProfile();
        $("updateAge").value = p.age;
        $("updateMissingTeeth").value = p.missingTeeth;
        $("updateSmoking").value = p.smoking;
        $("updateConsent").checked = p.healthConsent;
        const known = p.chronicDisease === "Yok" || p.chronicDisease === "Belirtilmedi";
        $("updateChronicDiseaseSelect").value = known ? p.chronicDisease : "Var";
        $("chronicDiseaseDetailGroup").hidden = known;
        $("updateChronicDiseaseDetail").value = known ? "" : p.chronicDisease;
        uploadedAvatar = s.avatar || "";
        $("profileAvatarImg").hidden = !uploadedAvatar;
        if (uploadedAvatar) $("profileAvatarImg").src = uploadedAvatar;
        $("defaultAvatarIcon").hidden = !!uploadedAvatar;
        setStatus($("profileStatus"), "");
        $("profileDropdown").classList.remove("is-open");
        openModal($("profileModal"));
    }

    function resizeImage(file, max) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onerror = reject;
            reader.onload = () => {
                const img = new Image();
                img.onerror = reject;
                img.onload = () => {
                    const scale = Math.min(1, max / Math.max(img.width, img.height));
                    const c = document.createElement("canvas");
                    c.width = Math.round(img.width * scale);
                    c.height = Math.round(img.height * scale);
                    c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
                    resolve(c.toDataURL("image/jpeg", 0.85));
                };
                img.src = reader.result;
            };
            reader.readAsDataURL(file);
        });
    }

    function initProfile() {
        $("openProfileSettings").addEventListener("click", openProfileModal);
        $("openProfileSettingsFromDropdown").addEventListener("click", openProfileModal);
        $("updateChronicDiseaseSelect").addEventListener("change", function () {
            $("chronicDiseaseDetailGroup").hidden = this.value !== "Var";
        });
        $("avatarUpload").addEventListener("change", async (e) => {
            const file = e.target.files[0];
            if (!file) return;
            if (!file.type.startsWith("image/")) { setStatus($("profileStatus"), D().avatarInvalid, "error"); return; }
            try {
                uploadedAvatar = await resizeImage(file, 256);
                $("profileAvatarImg").src = uploadedAvatar;
                $("profileAvatarImg").hidden = false;
                $("defaultAvatarIcon").hidden = true;
            } catch (_) { setStatus($("profileStatus"), D().avatarInvalid, "error"); }
        });

        $("profileUpdateForm").addEventListener("submit", async (e) => {
            e.preventDefault();
            const dict = D();
            const status = $("profileStatus");
            const ageRaw = $("updateAge").value.trim();
            const age = ageRaw === "" ? "" : parseInt(ageRaw, 10);
            if (ageRaw !== "" && !(age >= 1 && age <= 120)) { setStatus(status, dict.ageInvalid, "error"); return; }
            const sel = $("updateChronicDiseaseSelect").value;
            const patch = {
                name: $("updateName").value.trim(), email: $("updateEmail").value.trim(), avatar: uploadedAvatar,
                age: String(age), missingTeeth: $("updateMissingTeeth").value, smoking: $("updateSmoking").value,
                chronicDisease: sel === "Var" ? ($("updateChronicDiseaseDetail").value.trim() || "Var") : sel,
                healthConsent: $("updateConsent").checked
            };
            if (hasHealthData(patch) && !patch.healthConsent) { setStatus(status, dict.consentRequired, "error"); return; }
            const pw = $("updatePassword").value;
            if (pw) patch.newPassword = pw;
            const res = await Auth.updateProfile(profileOriginalEmail, patch);
            if (res.error === "exists") { setStatus(status, dict.emailExists, "error"); return; }
            if (res.error === "crypto") { setStatus(status, dict.cryptoMissing, "error"); return; }
            if (res.error) { setStatus(status, dict.aiConnError, "error"); return; }
            profileOriginalEmail = res.user.email;
            syncAuthUI(); fillHealthForms(); renderInsights();
            setStatus(status, dict.profileSaved, "ok");
        });
    }

    function handleLogout() {
        Auth.logout();
        $("profileDropdown").classList.remove("is-open");
        syncAuthUI(); fillHealthForms(); renderInsights();
    }
    function deleteAction() {
        if (!confirm(D().confirmDelete)) return;
        Auth.deleteCurrent();
        store.remove("guest_profile");
        closeModal($("privacyModal"));
        syncAuthUI(); fillHealthForms(); renderInsights();
        setStatus($("healthStatus"), "");
    }

    /* ---------- Asistan ---------- */
    const aiWindow = $("aiChatWindow");
    const chatHistory = $("chatHistory");
    const aiInput = $("aiInput");

    function setAiFullscreen(on) {
        aiWindow.classList.toggle("is-fullscreen", on);
        document.body.style.overflow = on ? "hidden" : "";
        $("aiFullscreenIcon").className = on ? "fa-solid fa-compress" : "fa-solid fa-expand";
        $("aiFullscreenBtn").setAttribute("aria-label", on ? D().aiFullscreenExit : D().aiFullscreenEnter);
    }
    function toggleAi(open) {
        const next = typeof open === "boolean" ? open : !aiWindow.classList.contains("is-open");
        aiWindow.classList.toggle("is-open", next);
        aiWindow.setAttribute("aria-hidden", String(!next));
        $("aiFabBtn").setAttribute("aria-expanded", String(next));
        if (!next && aiWindow.classList.contains("is-fullscreen")) setAiFullscreen(false);
        if (next) aiInput.focus();
    }

    function updateAssistantContextUI() {
        const dict = D();
        const modeLabel = pageContextState.userMode === "clinical" ? dict.modeClinical : dict.modePatient;
        $("aiContextBadge").textContent = `${modeLabel}: ${pageContextState.selectedCardTitle || dict[pageContextState.sectionKey] || dict.navSimulation}`;
        $("aiSummarizeText").textContent = pageContextState.selectedCardTitle
            ? `${dict.aiSummarizeCardPrefix} ${pageContextState.selectedCardTitle}` : dict.summarizeSection;
        $("aiQuickLabel").textContent = pageContextState.selectedCardTitle ? dict.aiQuickSelected : dict.aiQuickLabel;
        renderQuickChips();
    }

    function quickQuestions() {
        const en = getLang() === "en";
        const clinical = pageContextState.userMode === "clinical";
        const name = pageContextState.selectedCardTitle;
        if (name) {
            if (clinical) return en
                ? [`What is the surgical protocol and drilling sequence for "${name}"?`, `What insertion torque is targeted for "${name}"?`, `What are the anatomical limits of "${name}"?`]
                : [`"${name}" için cerrahi protokol ve frezeleme adımları nelerdir?`, `"${name}" için hedeflenen giriş torku nedir?`, `"${name}" hangi anatomik sınırlarda seçilir?`];
            return en
                ? [`Explain "${name}" in simple terms.`, `What is the healing timeline and cost for "${name}"?`, `When is "${name}" suitable?`]
                : [`"${name}" nedir, basitçe anlatır mısınız?`, `"${name}" iyileşme süresi ve maliyeti nasıldır?`, `"${name}" ne zaman uygundur?`];
        }
        if (clinical) return en
            ? ["Compare D1–D4 bone drilling protocols and torque targets.", "What are the safety margins for the inferior alveolar nerve and sinus?", "Compare Morse Taper and Internal Hex connections."]
            : ["D1–D4 kemik yoğunluklarına göre frezeleme ve tork farkları nelerdir?", "Sinüs ve alveolar sinir için güvenlik mesafeleri nelerdir?", "Morse Taper ve Internal Hex bağlantı farklarını açıklayın."];
        return en
            ? ["What are the 3 main parts of a dental implant?", "How long does implant healing take?", "What if my jawbone is too thin?"]
            : ["İmplantın 3 temel parçası nelerdir?", "İmplant iyileşme süreci ne kadar sürer?", "Çene kemiğim inceyse ne yapılır?"];
    }
    function renderQuickChips() {
        const box = $("aiQuickChips");
        box.innerHTML = "";
        quickQuestions().forEach((q) => {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = q;
            b.addEventListener("click", () => sendMessage(q));
            box.appendChild(b);
        });
    }

    /* Güvenli, minimal biçimlendirme: önce kaçışla, sonra yalnızca **kalın** ve liste */
    function renderRich(text) {
        const inline = (s) => s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
        let html = "", inList = false;
        esc(text).split("\n").forEach((line) => {
            const m = line.match(/^\s*(?:[-*•]|\d+\.)\s+(.*)$/);
            if (m) { if (!inList) { html += "<ul>"; inList = true; } html += `<li>${inline(m[1])}</li>`; }
            else { if (inList) { html += "</ul>"; inList = false; } if (line.trim()) html += `<p>${inline(line)}</p>`; }
        });
        return html + (inList ? "</ul>" : "");
    }

    function detectMatching3DModel(query, reply) {
        const lowReply = reply.toLocaleLowerCase("tr");
        const combined = `${query} ${reply}`.toLocaleLowerCase("tr");
        let best = null, top = 0;
        AI_TO_3D_MATCHERS.forEach((item) => {
            let score = 0;
            item.keywords.forEach((kw) => { if (combined.includes(kw)) score += lowReply.includes(kw) ? 3 : 1; });
            if (score > top) { top = score; best = item; }
        });
        return best;
    }

    /* Çevrimdışı yanıt: sayfadaki kartlardan derlenir */
    const STOP = new Set(["nedir", "nasıl", "için", "ile", "bana", "anlat", "anlatır", "mısınız", "hakkında", "what", "how", "the", "and", "about", "explain", "tell", "does", "are", "when", "simple", "terms"]);
    function localAnswer(query) {
        const dict = D();
        const lang = getLang();
        const stems = query.toLocaleLowerCase("tr").split(/[^a-zçğıöşüâîû0-9]+/i).filter((w) => w.length >= 3 && !STOP.has(w)).map((w) => w.slice(0, 5));
        let bestId = null, top = 0;
        Object.keys(cardMeta).forEach((id) => {
            const hay = cardSearchText(id);
            const title = String(dict[id]).toLocaleLowerCase("tr");
            const score = stems.reduce((n, s) => n + (hay.includes(s) ? 1 : 0) + (title.includes(s) ? 2 : 0), 0);
            if (score > top) { top = score; bestId = id; }
        });
        if (!bestId) return { text: dict.aiNotFound, modelId: null };
        const e = (CARD_MODE_DETAILS[bestId] || {})[lang] || {};
        const title = stripNum(dict[bestId]);
        const clinical = pageContextState.userMode === "clinical";
        const lines = clinical
            ? [`**${title}**`, dict[bestId.replace("_t", "_d")], e.protocol && `- ${dict.lblProtocol}: ${e.protocol}`, e.torque && `- ${dict.lblTorque}: ${e.torque}`]
            : [`**${title}**`, e.patientSummary || dict[bestId.replace("_t", "_d")], e.healing && `- ${dict.lblHealing}: ${e.healing}`, e.price && `- ${dict.lblPrice}: ${e.price}`];
        lines.push(dict.aiSafety);
        return { text: lines.filter(Boolean).join("\n"), modelId: bestId };
    }

    function siteKnowledge() {
        const lang = getLang();
        const dict = LANG_TEXT[lang];
        const cards = Object.keys(cardMeta).map((id) => {
            const e = (CARD_MODE_DETAILS[id] || {})[lang] || {};
            return `* [${stripNum(dict[id])}] ${dict[id.replace("_t", "_d")]} | ${dict[id.replace("_t", "_u")]} | ${dict.lblHealing}: ${e.healing || "-"} | ${dict.lblPrice}: ${e.price || "-"} | ${dict.lblProtocol}: ${e.protocol || "-"} | ${dict.lblTorque}: ${e.torque || "-"}`;
        }).join("\n");
        const modeName = pageContextState.userMode === "clinical" ? dict.modeClinical : dict.modePatient;
        const sel = pageContextState.selectedCardTitle ? `Seçili: ${pageContextState.selectedCardTitle}` : "Seçili kart yok";
        return `[MOD: ${modeName}] [BÖLÜM: ${dict[pageContextState.sectionKey] || ""}] [${sel}]\n${cards}`;
    }
    function systemPrompt() {
        const en = getLang() === "en";
        const clinical = pageContextState.userMode === "clinical";
        const mode = clinical
            ? (en ? "Use a technical tone; emphasise surgical protocol and torque values." : "Teknik bir dille yanıtlayın; cerrahi protokol ve tork değerlerini öne çıkarın.")
            : (en ? "Use plain, reassuring language; emphasise healing timeline and cost segment." : "Sade ve güven verici bir dille yanıtlayın; iyileşme süresi ve maliyet segmentini vurgulayın.");
        return en
            ? `You are the educational assistant of a dental implant information platform.\nRules: 1) Answer ONLY from the knowledge base below. 2) ${mode} 3) Never diagnose, prescribe, or give personal treatment advice; refer to a dentist. 4) If the answer is not in the knowledge base, say you don't know.\n\n${siteKnowledge()}`
            : `Sen bir implant bilgi platformunun eğitim asistanısın.\nKurallar: 1) YALNIZCA aşağıdaki bilgi tabanından yanıt ver. 2) ${mode} 3) Asla tanı koyma, ilaç veya kişisel tedavi önerme; hekime yönlendir. 4) Bilgi tabanında yoksa bilmediğini söyle.\n\n${siteKnowledge()}`;
    }

    async function askRemote(text) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000);
        try {
            const res = await fetch(CONFIG.aiEndpoint, {
                method: "POST", signal: controller.signal, headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ model: "deepseek-chat", temperature: 0.1, stream: false,
                    messages: [{ role: "system", content: systemPrompt() }, { role: "user", content: text }] })
            });
            const data = await res.json();
            const reply = data && data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content;
            if (!res.ok || !reply) throw new Error("bad-reply");
            return reply;
        } finally { clearTimeout(timer); }
    }

    let busy = false;
    async function sendMessage(override) {
        if (busy) return;
        const text = (typeof override === "string" ? override : aiInput.value).trim();
        if (!text) return;
        const dict = D();
        busy = true;
        if (typeof override !== "string") aiInput.value = "";
        if (!aiWindow.classList.contains("is-open")) toggleAi(true);

        const u = document.createElement("div");
        u.className = "message user-message";
        u.textContent = text;
        const a = document.createElement("div");
        a.className = "message ai-message";
        a.textContent = dict.aiThinking;
        chatHistory.append(u, a);
        chatHistory.scrollTop = chatHistory.scrollHeight;

        let reply = "", modelId = null, local = false;
        if (CONFIG.aiEndpoint) {
            try { reply = await askRemote(text); modelId = (detectMatching3DModel(text, reply) || {}).modelId || null; }
            catch (_) { local = true; }
        } else local = true;
        if (local) { const r = localAnswer(text); reply = r.text; modelId = r.modelId; }

        a.innerHTML = renderRich(reply) + (local ? `<p class="message-note">${esc(dict.aiLocalNote)}</p>` : "");
        if (modelId && cardMeta[modelId]) {
            const bar = document.createElement("div");
            bar.className = "ai-3d-focus-bar";
            const label = document.createElement("span");
            label.textContent = dict.aiFocusSynced;
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "ai-3d-focus-btn";
            btn.textContent = stripNum(dict[modelId]);
            btn.addEventListener("click", () => { setAiFullscreen(false); jumpToCard(cardMeta[modelId].el); });
            bar.append(label, btn);
            a.appendChild(bar);
            const m = AI_TO_3D_MATCHERS.find((x) => x.modelId === modelId);
            if (m) postToSim([
                { type: "FOCUS_MODEL", modelId, modelKey: m.simModelKey, title: stripNum(dict[modelId]) },
                { type: "SELECT_IMPLANT", implant: m.simModelKey, id: modelId }
            ]);
        }
        chatHistory.scrollTop = chatHistory.scrollHeight;
        busy = false;
    }

    function clearChat() {
        if (!confirm(D().confirmClearChat)) return;
        chatHistory.innerHTML = "";
        const m = document.createElement("div");
        m.className = "message ai-message";
        m.textContent = D().chatCleared;
        chatHistory.appendChild(m);
    }

    function initAssistant() {
        $("aiFabBtn").addEventListener("click", () => toggleAi());
        $("closeAiWindowBtn").addEventListener("click", () => toggleAi(false));
        $("heroOpenAiBtn").addEventListener("click", () => toggleAi(true));
        $("aiFullscreenBtn").addEventListener("click", () => setAiFullscreen(!aiWindow.classList.contains("is-fullscreen")));
        $("aiForm").addEventListener("submit", (e) => { e.preventDefault(); sendMessage(); });
        $("aiQuickToggle").addEventListener("click", () => {
            const box = $("aiQuickChips");
            const open = box.hidden;
            box.hidden = !open;
            $("aiQuickToggle").setAttribute("aria-expanded", String(open));
        });
        $("aiSummarizeBtn").addEventListener("click", () => {
            const lang = getLang();
            const dict = D();
            sendMessage(pageContextState.selectedCardTitle
                ? (lang === "en" ? `Explain and summarize "${pageContextState.selectedCardTitle}" for my current mode.` : `"${pageContextState.selectedCardTitle}" konusunu aktif moduma uygun şekilde maddeler halinde anlatın ve özetleyin.`)
                : (lang === "en" ? `Summarize the "${dict[pageContextState.sectionKey]}" section.` : `"${dict[pageContextState.sectionKey]}" bölümündeki bilgileri maddeler halinde özetleyin.`));
        });
        $("clearChatHistoryBtn").addEventListener("click", clearChat);
        $("footerClearChatBtn").addEventListener("click", clearChat);
    }

    /* ---------- Üst çubuk ---------- */
    function closeNav() {
        $("siteHeader").classList.remove("nav-open");
        $("menuToggle").setAttribute("aria-expanded", "false");
        $("menuIcon").className = "fa-solid fa-bars";
    }
    function initHeader() {
        $("menuToggle").addEventListener("click", () => {
            const open = $("siteHeader").classList.toggle("nav-open");
            $("menuToggle").setAttribute("aria-expanded", String(open));
            $("menuIcon").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
        });
        $$(".nav-link").forEach((a) => a.addEventListener("click", closeNav));

        const applyTheme = (dark) => {
            document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
            $("themeIcon").className = dark ? "fa-regular fa-sun" : "fa-regular fa-moon";
            const meta = document.querySelector('meta[name="theme-color"]');
            if (meta) meta.setAttribute("content", dark ? "#0A131B" : "#F2F4F4");
        };
        applyTheme(store.get("siteTheme", "light") === "dark");
        $("themeToggleBtn").addEventListener("click", () => {
            const dark = document.documentElement.getAttribute("data-theme") !== "dark";
            store.set("siteTheme", dark ? "dark" : "light");
            applyTheme(dark);
        });

        $("langToggleBtn").addEventListener("click", () => paintLanguage(getLang() === "tr" ? "en" : "tr"));

        const pBtn = $("profileBtn");
        const dd = $("profileDropdown");
        pBtn.addEventListener("click", () => {
            const open = dd.classList.toggle("is-open");
            pBtn.setAttribute("aria-expanded", String(open));
        });
        document.addEventListener("click", (e) => {
            if (!pBtn.contains(e.target) && !dd.contains(e.target)) { dd.classList.remove("is-open"); pBtn.setAttribute("aria-expanded", "false"); }
        });
        $("openPrivacyBtn").addEventListener("click", openPrivacy);
        $("openPrivacyFromDropdown").addEventListener("click", openPrivacy);
        $("logoutBtn").addEventListener("click", handleLogout);
        $("dropdownLogoutBtn").addEventListener("click", handleLogout);
        $("deleteAccountBtn").addEventListener("click", deleteAction);

        document.addEventListener("keydown", (e) => {
            if (e.key !== "Escape") return;
            const open = $$(".modal-overlay").find((m) => !m.hidden);
            if (open) closeModal(open);
            else if (aiWindow.classList.contains("is-fullscreen")) setAiFullscreen(false);
            else if (dd.classList.contains("is-open")) { dd.classList.remove("is-open"); pBtn.focus(); }
            else closeNav();
        });
        window.addEventListener("resize", () => { if (window.innerWidth > 1180) closeNav(); });
    }

    /* ---------- Rehber (hasta: süreç, sorular, SSS; klinik: quiz, karşılaştırma, kaynaklar) ---------- */
    const GUIDE = window.GUIDE_CONTENT;
    LANG_TEXT.tr.navGuide = GUIDE.tr.ui.title;
    LANG_TEXT.en.navGuide = GUIDE.en.ui.title;
    const quizState = { i: 0, score: 0, picked: null };
    const cmpSel = { a: null, b: null };

    function renderGuide() {
        const g = GUIDE[getLang()];
        const u = g.ui;
        const clinical = pageContextState.userMode === "clinical";
        $$("[data-guide]").forEach((el) => { el.textContent = u[el.dataset.guide] || ""; });
        $("guidePatient").hidden = clinical;
        $("guideClinical").hidden = !clinical;
        if (!clinical) {
            $("guidePatient").innerHTML = `
                <article class="g-card wide"><h3>${esc(u.timelineTitle)}</h3><p class="g-note">${esc(u.timelineNote)}</p>
                    <ol class="g-steps">${g.timeline.map(([t, d]) => `<li><strong>${esc(t)}</strong><span>${esc(d)}</span></li>`).join("")}</ol></article>
                <article class="g-card"><h3>${esc(u.askTitle)}</h3>
                    <ul class="g-list">${g.ask.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>
                <article class="g-card g-faq"><h3>${esc(u.faqTitle)}</h3>
                    ${g.faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("")}</article>
                <article class="g-card"><h3>${esc(u.normalTitle)}</h3><ul class="g-list ok">${g.normal.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>
                <article class="g-card"><h3>${esc(u.callTitle)}</h3><ul class="g-list warn">${g.call.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>`;
            return;
        }
        const ids = Object.keys(cardMeta);
        if (!cmpSel.a) { cmpSel.a = ids[0]; cmpSel.b = ids[Math.min(4, ids.length - 1)]; }
        const dict = D();
        const opts = (sel) => ids.map((id) => `<option value="${id}"${id === sel ? " selected" : ""}>${esc(stripNum(dict[id]))}</option>`).join("");
        const src = GUIDE.sources && GUIDE.sources.length
            ? `<ul class="g-list">${GUIDE.sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.title)}</a></li>`).join("")}</ul>`
            : `<p class="g-note">${esc(u.sourcesEmpty)}</p>`;
        $("guideClinical").innerHTML = `
            <article class="g-card wide" id="quizCard"></article>
            <article class="g-card wide"><h3>${esc(u.compareTitle)}</h3>
                <div class="cmp-pick">
                    <label>${esc(u.compareA)}<select id="cmpA">${opts(cmpSel.a)}</select></label>
                    <label>${esc(u.compareB)}<select id="cmpB">${opts(cmpSel.b)}</select></label>
                </div><div class="cmp-scroll" id="cmpTable"></div></article>
            <article class="g-card wide g-sources"><h3>${esc(u.sourcesTitle)}</h3>${src}</article>`;
        renderQuiz();
        renderCompare();
    }

    function renderQuiz() {
        const box = $("quizCard");
        if (!box) return;
        const g = GUIDE[getLang()], u = g.ui, items = g.quiz;
        const head = `<h3>${esc(u.quizTitle)}</h3><p class="g-note">${esc(u.quizNote)}</p>`;
        if (quizState.i >= items.length) {
            box.innerHTML = `${head}<p class="quiz-q">${esc(u.quizDone)}: ${quizState.score} / ${items.length}</p>
                <button type="button" class="btn btn-quiet btn-sm" data-quiz="again">${esc(u.quizAgain)}</button>`;
            return;
        }
        const q = items[quizState.i];
        const answered = quizState.picked !== null;
        box.innerHTML = `${head}<p class="quiz-q">${quizState.i + 1}/${items.length} · ${esc(q.q)}</p>
            <div class="quiz-opts">${q.o.map((o, n) => {
                const cls = answered ? (n === q.a ? " is-right" : n === quizState.picked ? " is-wrong" : "") : "";
                return `<button type="button" class="quiz-opt${cls}" data-quiz="pick" data-n="${n}"${answered ? " disabled" : ""}>${esc(o)}</button>`;
            }).join("")}</div>
            ${answered ? `<p class="quiz-feedback" role="status"><strong>${esc(quizState.picked === q.a ? u.quizCorrect : u.quizWrong)}</strong> ${esc(q.e)}</p>` : ""}
            <div class="quiz-foot"><span>${esc(u.quizScore)}: ${quizState.score}</span>
                ${answered ? `<button type="button" class="btn btn-primary btn-sm" data-quiz="next">${esc(u.quizNext)}</button>` : ""}</div>`;
    }

    function renderCompare() {
        const box = $("cmpTable");
        if (!box) return;
        const lang = getLang(), dict = D(), u = GUIDE[lang].ui;
        const val = (id) => {
            const e = (CARD_MODE_DETAILS[id] || {})[lang] || {};
            return [dict[cardMeta[id].badgeKey], dict[id.replace("_t", "_d")], e.protocol, e.torque, e.healing, dict[id.replace("_t", "_u")]];
        };
        const labels = [u.rowBadge, u.rowDesc, u.rowProtocol, u.rowTorque, u.rowHealing, u.rowUse];
        const A = val(cmpSel.a), B = val(cmpSel.b);
        box.innerHTML = `<table class="cmp-table"><thead><tr><th></th><th scope="col">${esc(stripNum(dict[cmpSel.a]))}</th><th scope="col">${esc(stripNum(dict[cmpSel.b]))}</th></tr></thead><tbody>
            ${labels.map((l, n) => `<tr><th scope="row">${esc(l)}</th><td>${esc(A[n] || "–")}</td><td>${esc(B[n] || "–")}</td></tr>`).join("")}</tbody></table>`;
    }

    function initGuide() {
        $("guideClinical").addEventListener("click", (e) => {
            const b = e.target.closest("[data-quiz]");
            if (!b) return;
            const items = GUIDE[getLang()].quiz;
            if (b.dataset.quiz === "pick" && quizState.picked === null) {
                quizState.picked = Number(b.dataset.n);
                if (quizState.picked === items[quizState.i].a) quizState.score++;
            } else if (b.dataset.quiz === "next") { quizState.i++; quizState.picked = null; }
            else if (b.dataset.quiz === "again") { quizState.i = 0; quizState.score = 0; quizState.picked = null; }
            renderQuiz();
            const f = $("quizCard").querySelector(".btn, .quiz-opt:not(:disabled)");
            if (f && b.dataset.quiz !== "pick") f.focus();
        });
        $("guideClinical").addEventListener("change", (e) => {
            if (e.target.id === "cmpA") cmpSel.a = e.target.value;
            if (e.target.id === "cmpB") cmpSel.b = e.target.value;
            renderCompare();
        });
    }

    /* ---------- Başlat ---------- */
    function boot() {
        buildCards();
        initHeader();
        initSearch();
        initSim();
        initHealthForm();
        initProfile();
        initModals();
        initAssistant();
        initGuide();
        paintLanguage(getLang());
        fillHealthForms();
        renderInsights();
        selectTab(CARD_REGISTRY[0].id);
        initSectionTracking();
        heroViewer.mount($("heroStage"), "b_t1", D(), { bare: true, zoom: 5.2 });
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
    else boot();
})();
