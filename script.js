(function () {
    const LANG_TEXT = {
        tr: {
            pageTitle: "İmplant Bilgi Platformu",
            defaultUserName: "Kullanıcı Adı",
            accountSettings: "Hesap Ayarları",
            helpText: "Yardım",
            loginBtn: "Giriş Yap",
            settingsTitle: "Ayarlar",
            profileSettings: "Profil Ayarları",
            themeOptions: "Tema Seçenekleri",
            lightMode: "Açık Mod",
            darkMode: "Koyu Mod",
            privacyControl: "Gizlilik ve Veri Kontrolü",
            logoutBtn: "Çıkış Yap",
            panel3dTitle: "3D Diş & İmplant İnceleme Alanı",
            panel3dSubtitle: "Modeli döndürmek, incelemek ve simülasyonu görmek için fare ile sürükleyin",
            aiAssistantTitle: "Yapay Zeka Asistanı",
            aiWelcomeMsg: "Merhaba! Ben diş sağlığı yapay zeka asistanınızım. İmplantlar hakkında ne öğrenmek istersiniz?",
            searchPlaceholder: "Platformda bilgi ara...",
            aiPlaceholder: "Yapay zekaya sorun...",
            aiThinking: "Düşünüyor...",
            aiNoReply: "Üzgünüm, şu an cevap veremiyorum.",
            aiApiMissing: "Sistem Uyarısı: Lütfen script.js dosyasındaki API_KEY alanına Google Gemini anahtarınızı ekleyin.",
            aiConnError: "Bağlantı hatası! Lütfen internetinizi kontrol edin.",

            profileModalTitle: "Profil Ayarları",
            uploadPhotoBtn: "Fotoğraf Yükle",
            labelName: "İsim Soyisim",
            labelEmail: "E-posta Adresi",
            labelRole: "Mevcut Rol",
            labelNewPassword: "Yeni Şifre (İsteğe Bağlı)",
            passwordPlaceholder: "Değiştirmek istemiyorsanız boş bırakın",
            healthSectionTitle: "Sağlık & Diş Durumunuz",
            labelAge: "Yaşınız",
            agePlaceholder: "Yaşınızı yazınız (Örn: 35)",
            labelMissingTeeth: "Eksik dişiniz var mı?",
            optNotSpecified: "Seçmek İstemiyorum",
            optMissingNone: "Hayır, yok",
            optMissing1to2: "1 veya 2 adet eksik",
            optMissing3Plus: "3 ve daha fazla eksik",
            optMissingFull: "Tam dişsizlik (Hiç dişim yok)",
            labelChronicDisease: "Kronik bir rahatsızlığınız var mı?",
            optChronicNone: "Hayır, yok",
            optChronicYes: "Evet, var",
            labelChronicDetail: "Lütfen rahatsızlığınızı belirtiniz (Diyabet, Tansiyon vb.):",
            chronicDetailPlaceholder: "Rahatsızlığınızı buraya yazınız",
            labelSmoking: "Sigara kullanıyor musunuz?",
            optSmokeNo: "Kullanmıyorum",
            optSmokeYes: "Kullanıyorum",
            saveChangesBtn: "Değişiklikleri Kaydet",

            eduModalTitle: "İmplant Eğitim Kartları",
            eduIntroNote: "Güncel 3D implant simülasyonundaki anatomik kategoriler, geometriler, bağlantı arayüzleri ve klinik sistemler için bilgilendirme kartlarıdır.",
            indicationLabel: "Kullanıldığı durum / hastalık:",
            eduCat0Title: "1. Anatomik & Yapısal Kategoriler (3 Kart)",
            eduCat0Badge: "2026 Standart",
            eduCat0Badge2: "CAD/CAM & Niş",
            eduCat0Badge3: "Greftsiz All-on-X",
            c0_t1: "1. Kemik İçi (Endosteal) Sistemler",
            c0_d1: "Çene kemiği içine yerleştirilen standart ve modern implant sistemleridir; yeterli kemik hacminde temel rehabilitasyon seçeneğidir.",
            c0_u1: "Tek diş, parsiyel veya total diş eksikliklerinde yeterli alveoler kemik genişliği ve yüksekliği bulunan vakalarda değerlendirilir.",
            c0_t2: "2. Çene Üstü & Özel Kafes Sistemler",
            c0_d2: "Kemik içi yerleştirmenin sınırlı olduğu durumlarda kemik yüzeyi veya özel anatomik planlamalarla desteklenen kafes/kişiye özel sistemlerdir.",
            c0_u2: "İleri kemik rezorpsiyonu, travma veya rekonstrüksiyon gerektiren seçili anatomik vakalarda hekim değerlendirmesiyle ele alınır.",
            c0_t3: "3. Maksiller & Ekstra-Alveoler Sistemler",
            c0_d3: "Üst çene arka bölgede kemik kaybı veya sinüs komşuluğu olan vakalarda alternatif anatomik tutunma noktalarına yönelen yaklaşımlardır.",
            c0_u3: "İleri maksiller kemik kaybı ve sinüs pnömatizasyonu bulunan tam veya geniş dişsizlik vakalarında değerlendirilir.",

            eduCat1Title: "2. 3D İmplant Geometrileri (5 Form)",
            eduCat1Badge: "3D Geometri",
            c1_t1: "Kök Formlu Konik (Tapered) İmplant",
            c1_d1: "Apikale doğru daralan gövde yapısıyla yüksek primer stabilite ve kök anatomisine uyum sunan tasarımdır.",
            c1_u1: "Çekim sonrası soketlere veya immediat yükleme planlanan uygun kemik yataklarında tercih edilir.",
            c1_t2: "Paralel Duvarlı Silindirik İmplant",
            c1_d2: "Boydan uca paralel duvar formu ile yoğun kemikte dengeli yük aktarımı ve stres dağılımı sağlayan klasik geometridir.",
            c1_u2: "D1-D2 yoğun kortikal kemik yapısına sahip, yeterli yüksekliğe sahip bölgelerde değerlendirilir.",
            c1_t3: "Hibrit Gövdeli (Silindirik Boyun + Konik Apeks)",
            c1_d3: "Boyun bölgesinde düşük stres dağılımı, apikal bölgede yüksek mekanik tutunma hedefleyen hibrit formdur.",
            c1_u3: "Farklı kemik yoğunluklarının bir arada görüldüğü bölgesel diş eksikliklerinde kullanılır.",
            c1_t4: "Trabeküler Gözenekli / Yivsiz (Press-Fit & Ceramic)",
            c1_d4: "Gözenekli yüzey mimarisi veya metalsiz seramik/zirkonya yaklaşımıyla doku ve kemik uyumunu hedefleyen seçenektir.",
            c1_u4: "Estetik öncelikli bölgelerde veya metal hassasiyeti/seramik tercih edilen seçili vakalarda incelenir.",
            c1_t5: "Kısa (< 6 mm) ve Mini (< 3.0 mm) İmplantlar",
            c1_d5: "Dikey kemik yüksekliğinin kısıtlı olduğu durumlarda kısa gövde, dar kretlerde ise ince çap sunan çözümlerdir.",
            c1_u5: "Sinüs/sinir yakınlığı veya kemik rezorpsiyonu nedeniyle dikey mesafenin azaldığı ya da dar aralıklı vakalarda kullanılır.",

            eduCat2Title: "3. Parça Sayısı, Bağlantı Arayüzü ve Klinik Sistem (3 Kart)",
            eduCat2Badge: "Parça Yapısı",
            eduCat2Badge2: "Bağlantı Arayüzü",
            eduCat2Badge3: "Klinik Sistem",
            c2_t1: "Tek Parça (Monoblok) ve İki Parçalı (Modüler)",
            c2_d1: "Monoblok sistemlerde gövde ve abutment tek parça iken modüler sistemlerde protez açısı ve restorasyon seçimi esnektir.",
            c2_u1: "Dar alanlarda tek parça, açılı veya sonradan protez değişimi planlanan vakalarda iki parçalı yapı değerlendirilir.",
            c2_t2: "Internal Hex, External Hex ve Morse Taper",
            c2_d2: "İmplant ile üst yapı arasındaki mekanik kilitlenme ve sızdırmazlık geometrisini belirleyen bağlantı arayüzleridir.",
            c2_u2: "Protetik restorasyonun stabilitesi, mikro-hareket kontrolü ve doku uyumuna göre hekim tarafından seçilir.",
            c2_t3: "Straumann BLX / BLT Roxolid® SLActive®",
            c2_d3: "Yüksek mekanik dayanımlı titanyum-zirkonyum alaşımı (Roxolid) ve hidrofilik yüzey teknolojisi (SLActive) ile öne çıkan klinik sistem örneğidir.",
            c2_u3: "İmmediat yükleme, dar çaplı implant ihtiyacı veya hızlandırılmış osseointegrasyon hedeflenen uygun vakalarda planlanır."
        },
        en: {
            pageTitle: "Dental Implant Information Platform",
            defaultUserName: "User Name",
            accountSettings: "Account Settings",
            helpText: "Help",
            loginBtn: "Sign In",
            settingsTitle: "Settings",
            profileSettings: "Profile Settings",
            themeOptions: "Theme Options",
            lightMode: "Light Mode",
            darkMode: "Dark Mode",
            privacyControl: "Privacy & Data Control",
            logoutBtn: "Sign Out",
            panel3dTitle: "3D Tooth & Implant Inspection Area",
            panel3dSubtitle: "Drag with your mouse to rotate, inspect the model, and view the simulation",
            aiAssistantTitle: "AI Assistant",
            aiWelcomeMsg: "Hello! I am your dental health AI assistant. What would you like to learn about implants?",
            searchPlaceholder: "Search information on platform...",
            aiPlaceholder: "Ask the AI...",
            aiThinking: "Thinking...",
            aiNoReply: "Sorry, I cannot answer right now.",
            aiApiMissing: "System Notice: Please add your Google Gemini API key to API_KEY in script.js.",
            aiConnError: "Connection error! Please check your internet connection.",

            profileModalTitle: "Profile Settings",
            uploadPhotoBtn: "Upload Photo",
            labelName: "Full Name",
            labelEmail: "Email Address",
            labelRole: "Current Role",
            labelNewPassword: "New Password (Optional)",
            passwordPlaceholder: "Leave blank if you do not want to change",
            healthSectionTitle: "Health & Dental Status",
            labelAge: "Your Age",
            agePlaceholder: "Enter your age (e.g., 35)",
            labelMissingTeeth: "Do you have missing teeth?",
            optNotSpecified: "Prefer Not to Say",
            optMissingNone: "No, none",
            optMissing1to2: "1 or 2 missing",
            optMissing3Plus: "3 or more missing",
            optMissingFull: "Complete edentulism (No teeth)",
            labelChronicDisease: "Do you have a chronic condition?",
            optChronicNone: "No, none",
            optChronicYes: "Yes, I do",
            labelChronicDetail: "Please specify your condition (Diabetes, Hypertension, etc.):",
            chronicDetailPlaceholder: "Enter your condition here",
            labelSmoking: "Do you smoke?",
            optSmokeNo: "I do not smoke",
            optSmokeYes: "I smoke",
            saveChangesBtn: "Save Changes",

            eduModalTitle: "Implant Education Cards",
            eduIntroNote: "Informational cards covering the anatomical categories, geometries, connection interfaces, and clinical systems in the updated 3D implant simulation.",
            indicationLabel: "Used in / condition:",
            eduCat0Title: "1. Anatomical & Structural Categories (3 Cards)",
            eduCat0Badge: "2026 Standard",
            eduCat0Badge2: "CAD/CAM & Niche",
            eduCat0Badge3: "Graftless All-on-X",
            c0_t1: "1. Endosteal Systems",
            c0_d1: "Standard and modern implant systems placed within the jawbone; the primary rehabilitation option when bone volume is sufficient.",
            c0_u1: "Evaluated in single-tooth, partial, or full edentulism when alveolar bone width and height are adequate.",
            c0_t2: "2. Subperiosteal & Custom Cage Systems",
            c0_d2: "Framework or patient-specific systems supporting the bone surface or specialized anatomical plans when endosteal placement is limited.",
            c0_u2: "Considered under clinician evaluation in advanced bone resorption, trauma, or selected cases requiring reconstruction.",
            c0_t3: "3. Maxillary & Extra-Alveolar Systems",
            c0_d3: "Approaches targeting alternative anatomical anchorage points in cases of posterior upper jaw bone loss or sinus proximity.",
            c0_u3: "Evaluated in extensive or full edentulism involving severe maxillary bone loss and sinus pneumatization.",

            eduCat1Title: "2. 3D Implant Geometries (5 Forms)",
            eduCat1Badge: "3D Geometry",
            c1_t1: "Root-Form Tapered Implant",
            c1_d1: "A design tapering toward the apex to support high primary stability and adaptation to root anatomy.",
            c1_u1: "Preferred in post-extraction sockets or suitable bone beds planned for immediate loading.",
            c1_t2: "Parallel-Walled Cylindrical Implant",
            c1_d2: "A classic geometry with parallel walls along its length for balanced load transfer and stress distribution in dense bone.",
            c1_u2: "Evaluated in regions with D1-D2 dense cortical bone and sufficient vertical height.",
            c1_t3: "Hybrid Body (Cylindrical Neck + Conical Apex)",
            c1_d3: "A hybrid form aiming for lower crestal stress distribution and strong apical mechanical engagement.",
            c1_u3: "Used in localized tooth loss where bone density varies across different bone zones.",
            c1_t4: "Trabecular Porous / Threadless (Press-Fit & Ceramic)",
            c1_d4: "An option focusing on tissue and bone integration via porous architecture or metal-free ceramic/zirconia approaches.",
            c1_u4: "Examined in esthetically sensitive zones or selected cases preferring ceramic or avoiding metal alloys.",
            c1_t5: "Short (< 6 mm) and Mini (< 3.0 mm) Implants",
            c1_d5: "Solutions offering shorter bodies for limited vertical bone height or narrower diameters for slender ridges.",
            c1_u5: "Used when vertical height is reduced due to sinus/nerve proximity or resorption, or in narrow interdental spaces.",

            eduCat2Title: "3. Piece Count, Connection Interface & Clinical System (3 Cards)",
            eduCat2Badge: "Piece Design",
            eduCat2Badge2: "Connection Interface",
            eduCat2Badge3: "Clinical System",
            c2_t1: "One-Piece (Monoblock) & Two-Piece (Modular)",
            c2_d1: "Monoblock systems unite fixture and abutment in one piece, whereas modular systems offer flexibility in angulation and prosthetic choices.",
            c2_u1: "One-piece is considered in narrow spaces; two-piece in angled cases or when future prosthetic changes are anticipated.",
            c2_t2: "Internal Hex, External Hex & Morse Taper",
            c2_d2: "Connection interfaces defining mechanical engagement, seating stability, and sealing geometry between implant and restoration.",
            c2_u2: "Selected by the clinician based on prosthetic stability, micromotion control, and soft-tissue response.",
            c2_t3: "Straumann BLX / BLT Roxolid® SLActive®",
            c2_d3: "An example clinical system featuring a high-strength titanium-zirconium alloy (Roxolid) and hydrophilic surface technology (SLActive).",
            c2_u3: "Planned in suitable cases targeting immediate loading, narrow-diameter implants, or accelerated osseointegration."
        }
    };

    function syncLanguageToIframe(lang) {
        const activeLang = lang === "en" ? "en" : "tr";
        localStorage.setItem("siteLang", activeLang);
        localStorage.setItem("lang", activeLang);
        localStorage.setItem("i18nextLng", activeLang);

        document.querySelectorAll("iframe").forEach((frame) => {
            if (frame.contentWindow) {
                frame.contentWindow.postMessage(
                    { type: "SET_LANGUAGE", lang: activeLang },
                    "*"
                );
            }
        });
    }

    function paintLanguage(lang) {
        const activeLang = lang === "en" ? "en" : "tr";
        const dict = LANG_TEXT[activeLang] || LANG_TEXT.tr;
        document.documentElement.lang = activeLang;

        if (dict.pageTitle) {
            document.title = dict.pageTitle;
        }

        const label = document.getElementById("currentLangLabel");
        if (label) {
            label.textContent = activeLang.toUpperCase();
        }

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        const searchInput = document.querySelector(".search-wrapper input");
        if (searchInput && dict.searchPlaceholder) {
            searchInput.placeholder = dict.searchPlaceholder;
        }

        const aiInputEl = document.getElementById("aiInput");
        if (aiInputEl && dict.aiPlaceholder) {
            aiInputEl.placeholder = dict.aiPlaceholder;
        }

        const passEl = document.getElementById("updatePassword");
        if (passEl && dict.passwordPlaceholder) {
            passEl.placeholder = dict.passwordPlaceholder;
        }

        const ageEl = document.getElementById("updateAge");
        if (ageEl && dict.agePlaceholder) {
            ageEl.placeholder = dict.agePlaceholder;
        }

        const detEl = document.getElementById("updateChronicDiseaseDetail");
        if (detEl && dict.chronicDetailPlaceholder) {
            detEl.placeholder = dict.chronicDetailPlaceholder;
        }

        syncLanguageToIframe(activeLang);
    }

    window.applyLanguage = paintLanguage;

    window.addEventListener("message", function (event) {
        const data = event.data;
        if (!data || typeof data !== "object") return;

        if (
            (data.type === "LANGUAGE_CHANGED" || data.type === "LANG_CHANGE") &&
            (data.lang === "tr" || data.lang === "en")
        ) {
            const currentLang = localStorage.getItem("siteLang") || "tr";
            if (currentLang !== data.lang) {
                paintLanguage(data.lang);
            }
        }
    });

    function getEduModal() {
        return document.getElementById("educationModal") || document.getElementById("eduModal");
    }

    function openEducationView() {
        const eduModal = getEduModal();
        if (!eduModal) return;
        eduModal.classList.add("active", "is-open");
        eduModal.style.display = "flex";
        document.body.style.overflow = "hidden";
        paintLanguage(localStorage.getItem("siteLang") || "tr");
    }

    function closeEducationView() {
        const eduModal = getEduModal();
        if (!eduModal) return;
        eduModal.classList.remove("active", "is-open");
        eduModal.style.display = "none";
        document.body.style.overflow = "";
    }

    document.addEventListener("click", function (e) {
        const langBtn = e.target.closest("#langToggleBtn");
        if (langBtn) {
            e.preventDefault();
            e.stopPropagation();
            const current = localStorage.getItem("siteLang") || "tr";
            paintLanguage(current === "tr" ? "en" : "tr");
            return;
        }

        const openEduTrigger = e.target.closest("#openEducationBtn, #openEduModal, [data-open-edu], .edu-open-btn");
        if (openEduTrigger) {
            e.preventDefault();
            openEducationView();
            return;
        }

        const closeEduTrigger = e.target.closest("#closeEducationModal, #closeEduModal");
        const eduModal = getEduModal();
        if (closeEduTrigger || (eduModal && e.target === eduModal)) {
            closeEducationView();
            return;
        }

        const tabBtn = e.target.closest(".edu-tab-btn");
        if (tabBtn) {
            const targetId = tabBtn.getAttribute("data-tab");
            document.querySelectorAll(".edu-tab-btn").forEach((b) => b.classList.remove("active"));
            document.querySelectorAll(".edu-tab-panel").forEach((p) => p.classList.remove("active"));
            tabBtn.classList.add("active");
            const panel = document.getElementById(targetId);
            if (panel) panel.classList.add("active");
        }
    }, true);

    function initIframeSync() {
        const savedLang = localStorage.getItem("siteLang") || "tr";
        paintLanguage(savedLang);
        document.querySelectorAll("iframe").forEach((frame) => {
            frame.addEventListener("load", () => {
                syncLanguageToIframe(localStorage.getItem("siteLang") || "tr");
            });
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initIframeSync);
    } else {
        initIframeSync();
    }
})();

// --------------------------------------------------------
// --- GELİŞTİRİCİ (DEV) MODU: OTOMATİK ADMİN GİRİŞİ ---
// --------------------------------------------------------


// --------------------------------------------------------
// UI ETKİLEŞİMLERİ (Menüler, Ayarlar)
// --------------------------------------------------------
const menuToggle = document.getElementById("menuToggle");
const sidebar = document.getElementById("sidebar");
if (menuToggle && sidebar) {
    menuToggle.addEventListener("click", () => sidebar.classList.toggle("active"));
}

const profileBtn = document.getElementById("profileBtn");
const profileDropdown = document.getElementById("profileDropdown");
if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", () => profileDropdown.classList.toggle("active"));
    document.addEventListener("click", (event) => {
        if (!profileBtn.contains(event.target) && !profileDropdown.contains(event.target)) {
            profileDropdown.classList.remove("active");
        }
    });
}

const togglePanelBtn = document.getElementById("togglePanelBtn");
const rightPanel = document.getElementById("rightPanel");
if (togglePanelBtn && rightPanel) {
    togglePanelBtn.addEventListener("click", () => rightPanel.classList.toggle("collapsed"));
}

const lightModeBtn = document.getElementById("lightModeBtn");
const darkModeBtn = document.getElementById("darkModeBtn");
if (lightModeBtn) lightModeBtn.addEventListener("click", () => document.body.classList.remove("dark-mode"));
if (darkModeBtn) darkModeBtn.addEventListener("click", () => document.body.classList.add("dark-mode"));

// --------------------------------------------------------
// --- GEMINI YAPAY ZEKA API ENTEGRASYONU ---
// --------------------------------------------------------
const API_KEY = "BURAYA_API_ANAHTARINI_YAPISTIR";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${API_KEY}`;

const aiInput = document.getElementById("aiInput");
const aiSendBtn = document.getElementById("aiSendBtn");
const chatHistory = document.getElementById("chatHistory");

async function sendMessage() {
    if (!aiInput || !chatHistory) return;
    const text = aiInput.value.trim();
    if (text === "") return;

    const lang = localStorage.getItem("siteLang") || "tr";
    const t = LANG_TEXT[lang] || LANG_TEXT.tr;

    const userMsgDiv = document.createElement("div");
    userMsgDiv.className = "message user-message";
    userMsgDiv.textContent = text;
    chatHistory.appendChild(userMsgDiv);
    aiInput.value = "";
    chatHistory.scrollTop = chatHistory.scrollHeight;

    const aiMsgDiv = document.createElement("div");
    aiMsgDiv.className = "message ai-message";
    aiMsgDiv.textContent = t.aiThinking;
    chatHistory.appendChild(aiMsgDiv);
    chatHistory.scrollTop = chatHistory.scrollHeight;

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ contents: [{ parts: [{ text: text }] }] })
        });

        const data = await response.json();

        if (data.candidates && data.candidates.length > 0) {
            const replyText = data.candidates[0].content.parts[0].text;
            aiMsgDiv.innerHTML = replyText.replace(/\n/g, "<br>");
        } else {
            aiMsgDiv.textContent = t.aiNoReply;
        }
    } catch (error) {
        console.error("Yapay Zeka Hatası:", error);
        if (API_KEY === "BURAYA_API_ANAHTARINI_YAPISTIR") {
            aiMsgDiv.textContent = t.aiApiMissing;
        } else {
            aiMsgDiv.textContent = t.aiConnError;
        }
    }
    chatHistory.scrollTop = chatHistory.scrollHeight;
}

if (aiInput) aiInput.addEventListener("keypress", (e) => { if (e.key === "Enter") sendMessage(); });
if (aiSendBtn) aiSendBtn.addEventListener("click", sendMessage);

// --------------------------------------------------------
// --- PROFİL FOTOĞRAFI, AYARLAR VE SAĞLIK VERİLERİ ---
// --------------------------------------------------------
const profileModal = document.getElementById("profileModal");
const openProfileSettings = document.getElementById("openProfileSettings");
const openProfileSettingsFromDropdown = document.getElementById("openProfileSettingsFromDropdown");
const closeProfileModal = document.getElementById("closeProfileModal");
const profileUpdateForm = document.getElementById("profileUpdateForm");
const avatarUpload = document.getElementById("avatarUpload");
const profileAvatarImg = document.getElementById("profileAvatarImg");
const defaultAvatarIcon = document.getElementById("defaultAvatarIcon");

let uploadedAvatarBase64 = "";

function openProfileModal() {
    const activeUser = JSON.parse(localStorage.getItem("active_user"));
    if (activeUser) {
        document.getElementById("updateName").value = activeUser.name;
        document.getElementById("updateEmail").value = activeUser.email;
        document.getElementById("updateRole").value = activeUser.role;
        document.getElementById("updatePassword").value = "";

        document.getElementById("updateAge").value = activeUser.age || "";
        document.getElementById("updateMissingTeeth").value = activeUser.missingTeeth || "Belirtilmedi";
        document.getElementById("updateSmoking").value = activeUser.smoking || "Belirtilmedi";

        const savedDisease = activeUser.chronicDisease || "Belirtilmedi";
        const chronicSel = document.getElementById("updateChronicDiseaseSelect");
        const chronicGrp = document.getElementById("chronicDiseaseDetailGroup");
        const chronicDet = document.getElementById("updateChronicDiseaseDetail");

        if (savedDisease === "Yok" || savedDisease === "Belirtilmedi") {
            chronicSel.value = savedDisease;
            chronicGrp.style.display = "none";
            chronicDet.value = "";
        } else {
            chronicSel.value = "Var";
            chronicGrp.style.display = "block";
            chronicDet.value = savedDisease;
        }

        if (activeUser.avatar) {
            profileAvatarImg.src = activeUser.avatar;
            profileAvatarImg.style.display = "block";
            defaultAvatarIcon.style.display = "none";
            uploadedAvatarBase64 = activeUser.avatar;
        } else {
            profileAvatarImg.style.display = "none";
            defaultAvatarIcon.style.display = "block";
            uploadedAvatarBase64 = "";
        }
    } else {
        alert("Lütfen profil ayarlarını görmek için önce giriş yapın.");
        return;
    }
    if (profileModal) profileModal.classList.add("active");
    if (sidebar) sidebar.classList.remove("active");
}

if (openProfileSettings) openProfileSettings.addEventListener("click", openProfileModal);
if (openProfileSettingsFromDropdown) {
    openProfileSettingsFromDropdown.addEventListener("click", () => {
        openProfileModal();
        if (profileDropdown) profileDropdown.classList.remove("active");
    });
}

if (closeProfileModal && profileModal) {
    closeProfileModal.addEventListener("click", () => profileModal.classList.remove("active"));
}
window.addEventListener("click", (e) => {
    if (profileModal && e.target === profileModal) profileModal.classList.remove("active");
});

if (avatarUpload) {
    avatarUpload.addEventListener("change", function (e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function (event) {
                uploadedAvatarBase64 = event.target.result;
                profileAvatarImg.src = uploadedAvatarBase64;
                profileAvatarImg.style.display = "block";
                defaultAvatarIcon.style.display = "none";
            };
            reader.readAsDataURL(file);
        }
    });
}

if (profileUpdateForm) {
    profileUpdateForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const activeUser = JSON.parse(localStorage.getItem("active_user"));
        let users = JSON.parse(localStorage.getItem("app_users")) || [];

        const newName = document.getElementById("updateName").value;
        const newEmail = document.getElementById("updateEmail").value;
        const newPassword = document.getElementById("updatePassword").value;

        if (newEmail !== activeUser.email) {
            const emailExists = users.some((u) => u.email === newEmail);
            if (emailExists) {
                alert("Bu e-posta adresi başka bir hesaba ait! Lütfen farklı bir adres girin.");
                return;
            }
        }

        activeUser.name = newName;
        activeUser.email = newEmail;
        if (newPassword.trim() !== "") activeUser.password = newPassword;
        if (uploadedAvatarBase64 !== "") activeUser.avatar = uploadedAvatarBase64;

        activeUser.age = document.getElementById("updateAge").value;
        activeUser.missingTeeth = document.getElementById("updateMissingTeeth").value;
        activeUser.smoking = document.getElementById("updateSmoking").value;

        const selectedDisease = document.getElementById("updateChronicDiseaseSelect").value;
        if (selectedDisease === "Var") {
            activeUser.chronicDisease = document.getElementById("updateChronicDiseaseDetail").value;
        } else {
            activeUser.chronicDisease = selectedDisease;
        }

        localStorage.setItem("active_user", JSON.stringify(activeUser));

        const userIndex = users.findIndex((u) => u.email === activeUser.email || u.name === activeUser.name);
        if (userIndex !== -1) {
            users[userIndex] = activeUser;
            localStorage.setItem("app_users", JSON.stringify(users));
        }

        alert("Profil bilgileriniz başarıyla güncellendi!");
        if (profileModal) profileModal.classList.remove("active");
        window.location.reload();
    });
}

const chronicSelect = document.getElementById("updateChronicDiseaseSelect");
const chronicDetailGroup = document.getElementById("chronicDiseaseDetailGroup");

if (chronicSelect && chronicDetailGroup) {
    chronicSelect.addEventListener("change", function () {
        if (this.value === "Var") {
            chronicDetailGroup.style.display = "block";
        } else {
            chronicDetailGroup.style.display = "none";
        }
    });
}

// --------------------------------------------------------
// --- GİZLİLİK POLİTİKASI MODALI VE KONTROL MERKEZİ ---
// --------------------------------------------------------
const privacyModal = document.getElementById("privacyModal");
const openPrivacyBtn = document.getElementById("openPrivacyBtn");
const closePrivacyModal = document.getElementById("closePrivacyModal");
const clearChatHistoryBtn = document.getElementById("clearChatHistoryBtn");
const deleteAccountBtn = document.getElementById("deleteAccountBtn");

if (openPrivacyBtn && privacyModal) {
    openPrivacyBtn.addEventListener("click", () => {
        privacyModal.classList.add("active");
        if (sidebar) sidebar.classList.remove("active");
    });
}
if (closePrivacyModal && privacyModal) {
    closePrivacyModal.addEventListener("click", () => privacyModal.classList.remove("active"));
}
window.addEventListener("click", (e) => {
    if (privacyModal && e.target === privacyModal) privacyModal.classList.remove("active");
});

if (clearChatHistoryBtn) {
    clearChatHistoryBtn.addEventListener("click", () => {
        if (confirm("Yapay zeka ile olan tüm sohbet geçmişiniz silinecek. Emin misiniz?")) {
            if (chatHistory) {
                chatHistory.innerHTML = `
                    <div class="message ai-message">
                        Sohbet geçmişiniz güvenle temizlendi. Yeni bir konuya başlayabiliriz, size nasıl yardımcı olabilirim?
                    </div>
                `;
            }
            alert("Sohbet geçmişi başarıyla temizlendi.");
            if (privacyModal) privacyModal.classList.remove("active");
        }
    });
}

if (deleteAccountBtn) {
    deleteAccountBtn.addEventListener("click", () => {
        if (confirm("DİKKAT: Hesabınız, sağlık verileriniz ve tüm kayıtlarınız sistemden KALICI olarak silinecektir. Bu işlem geri alınamaz!\n\nEmin misiniz?")) {
            const activeUser = JSON.parse(localStorage.getItem("active_user"));
            let users = JSON.parse(localStorage.getItem("app_users")) || [];

            if (activeUser) {
                users = users.filter((u) => u.email !== activeUser.email);
                localStorage.setItem("app_users", JSON.stringify(users));
            }
            localStorage.removeItem("active_user");

            alert("Unutulma hakkınız kullanıldı. Tüm verileriniz kalıcı olarak silindi. Çıkış yapılıyor...");
            window.location.href = "login.html";
        }
    });
}

// --------------------------------------------------------
// --- GİRİŞ KONTROLÜ VE ÇIKIŞ YAPMA ---
// --------------------------------------------------------
window.addEventListener("DOMContentLoaded", () => {
    const activeUser = JSON.parse(localStorage.getItem("active_user"));

    if (activeUser) {
        const loginBtn = document.getElementById("mainLoginBtn");
        if (loginBtn) loginBtn.style.display = "none";

        const userInfoContainer = document.querySelector(".user-info");
        if (userInfoContainer) {
            userInfoContainer.innerHTML = `
                <strong>${activeUser.name}</strong>
                <span>${activeUser.role} - ${activeUser.email}</span>
            `;
        }

        const headerProfileCircle = document.getElementById("profileBtn");
        if (headerProfileCircle && activeUser.avatar) {
            headerProfileCircle.innerHTML = `<img src="${activeUser.avatar}" style="width:100%; height:100%; border-radius:50%; object-fit:cover;">`;
        }
    }
});

const logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("active_user");
        alert("Çıkış yapıldı.");
        window.location.reload();
    });
}
const implantsData = [
  { id: 1, name: "Straumann", origin: "İsviçre", surface: "SLActive", healing: "3-4 Hafta", success: "%98.5", cost: "Premium ($$$)" },
  { id: 2, name: "Nobel Biocare", origin: "İsviçre / İsveç", surface: "TiUnite", healing: "6-8 Hafta", success: "%98.0", cost: "Premium ($$$)" },
  { id: 3, name: "Zimmer Biomet", origin: "ABD", surface: "MTX / Osseotite", healing: "6-8 Hafta", success: "%97.5", cost: "Premium ($$$)" },
  { id: 4, name: "Dentsply Sirona (Astra Tech)", origin: "İsveç", surface: "OsseoSpeed", healing: "6-8 Hafta", success: "%98.0", cost: "Premium ($$$)" },
  { id: 5, name: "Camlog", origin: "Almanya", surface: "Promote", healing: "6-10 Hafta", success: "%97.2", cost: "Üst-Orta ($$)" },
  { id: 6, name: "Bicon", origin: "ABD", surface: "Integra-Ti", healing: "8-12 Hafta", success: "%96.8", cost: "Üst-Orta ($$)" },
  { id: 7, name: "BioHorizons", origin: "ABD", surface: "Laser-Lok", healing: "6-8 Hafta", success: "%97.4", cost: "Üst-Orta ($$)" },
  { id: 8, name: "MIS Implants", origin: "İsrail", surface: "B+ / Sandblasted", healing: "8-12 Hafta", success: "%96.5", cost: "Orta ($$)" },
  { id: 9, name: "Osstem", origin: "Güney Kore", surface: "SA / CA", healing: "6-8 Hafta", success: "%97.0", cost: "Orta ($$)" },
  { id: 10, name: "Dentium", origin: "Güney Kore", surface: "SLA", healing: "8-12 Hafta", success: "%96.8", cost: "Ekonomik-Orta ($)" },
  { id: 11, name: "Megagen", origin: "Güney Kore", surface: "Xpeed", healing: "6-8 Hafta", success: "%97.2", cost: "Orta ($$)" },
  { id: 12, name: "Bego", origin: "Almanya", surface: "TiPurePlus", healing: "8-12 Hafta", success: "%96.9", cost: "Orta ($$)" },
  { id: 13, name: "Medentika", origin: "Almanya", surface: "SLA", healing: "8-12 Hafta", success: "%96.7", cost: "Orta ($$)" },
  { id: 14, name: "Neodent", origin: "Brezilya", surface: "Acqua", healing: "4-6 Hafta", success: "%97.3", cost: "Orta ($$)" },
  { id: 15, name: "Anthogyr", origin: "Fransa", surface: "BCP", healing: "8-12 Hafta", success: "%96.6", cost: "Orta ($$)" },
  { id: 16, name: "Hiossen", origin: "ABD / Güney Kore", surface: "SA", healing: "8-12 Hafta", success: "%96.8", cost: "Orta ($$)" },
  { id: 17, name: "Thomman Medical", origin: "İsviçre", surface: "INICELL", healing: "3-5 Hafta", success: "%98.1", cost: "Premium ($$$)" },
  { id: 18, name: "ICX", origin: "Almanya", surface: "SLA", healing: "8-12 Hafta", success: "%96.5", cost: "Ekonomik-Orta ($)" },
  { id: 19, name: "NucleOSS", origin: "Türkiye", surface: "MaxiCELL", healing: "8-12 Hafta", success: "%96.0", cost: "Ekonomik ($)" },
  { id: 20, name: "Bilimplant", origin: "Türkiye", surface: "SLA", healing: "8-12 Hafta", success: "%95.8", cost: "Ekonomik ($)" },
  { id: 21, name: "DTI Implant", origin: "Türkiye", surface: "SLA / Active", healing: "8-12 Hafta", success: "%96.0", cost: "Ekonomik ($)" },
  { id: 22, name: "Implance", origin: "Türkiye", surface: "SLA", healing: "8-12 Hafta", success: "%95.9", cost: "Ekonomik ($)" }
];

function initComparisonMatrix() {
  const selects = [
    document.getElementById("marka1"),
    document.getElementById("marka2"),
    document.getElementById("marka3")
  ];

  if (!selects[0]) return;

  selects.forEach((sel, idx) => {
    sel.innerHTML = `<option value="">-- ${idx + 1}. Marka Seç --</option>` +
      implantsData.map(item => `<option value="${item.id}">${item.name}</option>`).join("");
    sel.value = implantsData[idx].id; // Varsayılan olarak ilk 3 marka gelsin
    sel.addEventListener("change", (e) => {
      renderComparisonTable();
      if (e.target.value) saveViewedImplantToDB(Number(e.target.value));
    });
  });

  renderComparisonTable();
}

function renderComparisonTable() {
  const ids = [
    Number(document.getElementById("marka1").value),
    Number(document.getElementById("marka2").value),
    Number(document.getElementById("marka3").value)
  ];

  const selected = ids.map(id => implantsData.find(item => item.id === id) || null);

  const header = document.getElementById("comparisonHeader");
  header.innerHTML = `<th>Özellik</th>` + selected.map((item, idx) =>
    `<th>${item ? item.name : (idx + 1) + ". Marka"}</th>`
  ).join("");

  const rows = [
    { label: "Menşei", key: "origin" },
    { label: "Yüzey Teknolojisi", key: "surface" },
    { label: "İyileşme Süresi", key: "healing" },
    { label: "Başarı Oranı", key: "success" },
    { label: "Maliyet Segmenti", key: "cost" }
  ];

  const body = document.getElementById("comparisonBody");
  body.innerHTML = rows.map(row =>
    `<tr>
      <td><strong>${row.label}</strong></td>
      ${selected.map(item => `<td>${item ? item[row.key] : "-"}</td>`).join("")}
    </tr>`
  ).join("");
}

async function saveViewedImplantToDB(implantId) {
  const userId = localStorage.getItem("user_id") || 1;
  try {
    await fetch("/klinik/viewed-implants", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user_id: Number(userId), implant_id: implantId })
    });
  } catch (err) {
    console.warn("İncelenen implant kaydedilemedi:", err);
  }
}

document.addEventListener("DOMContentLoaded", initComparisonMatrix);

async function loadViewedHistory() {
  const listEl = document.getElementById("viewedHistoryList");
  if (!listEl) return;

  const userId = localStorage.getItem("user_id") || 1;
  try {
    const res = await fetch(`/klinik/viewed-implants/${userId}`);
    if (!res.ok) throw new Error("Veri alınamadı");
    const records = await res.json();

    if (!records.length) {
      listEl.innerHTML = "<li>Henüz incelenen implant kaydı yok.</li>";
      return;
    }

    listEl.innerHTML = records.slice(0, 10).map((rec) => {
      const brand = implantsData.find(i => i.id === rec.implant_id);
      return `<li>${brand ? brand.name + " (" + brand.origin + ")" : "İmplant ID: " + rec.implant_id}</li>`;
    }).join("");
  } catch (err) {
    listEl.innerHTML = "<li>Geçmiş yüklenemedi.</li>";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  loadViewedHistory();
  document.getElementById("refreshHistoryBtn")?.addEventListener("click", loadViewedHistory);
});