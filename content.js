(function () {
"use strict";
/* Site içeriği: metinler, kart verileri, 3D eşleştirme anahtarları. */
    const LANG_TEXT = {
        tr: {
            pageTitle: "İmplant Bilgi Platformu",
            defaultUserName: "Kullanıcı Adı",
            modePatient: "Hasta Modu",
            modeClinical: "Klinik & Öğrenci",
            navSimulation: "3D Simülasyon",
            educationCards: "Eğitim Kartları",
            navHealth: "Sağlık Profili",
            navPrivacy: "KVKK & Gizlilik",
            accountSettings: "Hesap Ayarları",
            profileSettings: "Profil Ayarları",
            privacyControl: "Gizlilik ve Veri Kontrolü",
            loginBtn: "Giriş Yap",
            logoutBtn: "Çıkış Yap",

            heroBadge: "DİJİTAL İMPLANTOLOJİ REHBERİ",
            heroTitle: "İmplant Sistemlerini ve Klinik Geometrileri 3 Boyutlu Keşfedin",
            heroSubtitle: "Anatomik kategorileri, 3D gövde geometrilerini, bağlantı arayüzlerini ve klinik marka segmentlerini gerçek zamanlı simülasyon üzerinde inceleyin.",
            heroCtaAi: "Asistana sor",
            panel3dTitle: "3D Diş & İmplant İnceleme Alanı",
            panel3dSubtitle: "Modeli döndürmek, incelemek ve simülasyonu görmek için fare ile sürükleyin",
            pillLangSync: "TR/EN Senkron",
            pillInteractive: "İnteraktif 3D",
            pillCategories: "4 Klinik Kategori",

            atlasKicker: "KLİNİK EĞİTİM REHBERİ",
            eduModalTitle: "İmplant Eğitim Kartları",
            eduIntroNote: "Güncel 3D implant simülasyonundaki temel kavramlar, anatomik kategoriler, geometriler, bağlantı arayüzleri ve klinik sistemler için 3 boyutlu görsel destekli bilgilendirme kartlarıdır.",
            indicationLabel: "Kullanıldığı durum / hastalık:",
            patientIndicationLabel: "Sizin için ne zaman uygundur?",
            healingLabel: "Tahmini İyileşme Takvimi",
            priceLabel: "Maliyet & Fiyat Segmenti",
            protocolLabel: "Cerrahi Protokol & Frezeleme",
            torqueLabel: "Önerilen Giriş Torku & Stabilite",
            view3dTag: "3D Klinik Görünüm",
            drag3dHint: "Döndürmek için sürükleyin",
            reset3dBtn: "Sıfırla",

            healthKicker: "KİŞİSELLEŞTİRİLMİŞ REHBERLİK",
            healthSectionTitle: "Sağlık & Diş Durumunuz",
            healthBannerSub: "Temel klinik parametrelerinizi yerel profilinize kaydederek eğitim içeriklerini kendi durumunuzla karşılaştırabilirsiniz.",
            footerDisclaimer: "Bu platformdaki 3D simülasyonlar ve klinik eğitim kartları yalnızca bilgilendirme ve akademik farkındalık amaçlıdır; profesyonel diş hekimliği muayenesi ve teşhisinin yerine geçmez.",
            clearChatBtn: "Sohbet Geçmişini Temizle",

            aiAssistantTitle: "Yapay Zeka Asistanı",
            aiFabLabel: "Asistana sor",
            aiWelcomeMsg: "Merhaba! Ben diş sağlığı yapay zeka asistanınızım. İmplantlar hakkında ne öğrenmek istersiniz?",
            aiFullscreenEnter: "Tam Ekran Yap",
            aiFullscreenExit: "Tam Ekrandan Çık",
            aiSummarizeSection: "Bulunduğum Bölümü Özetle",
            aiSummarizeCardPrefix: "Anlat & Özetle:",
            aiSummarizeSite: "Tüm Platformu Özetle",
            searchPlaceholder: "Platformda bilgi ara...",
            atlasSearchPlaceholder: "Eğitim kartlarında ara (ör: sinüs, konik, kafes, Straumann)...",
            aiPlaceholder: "Yapay zekaya sorun...",
            aiThinking: "Düşünüyor...",
            aiNoReply: "Üzgünüm, şu an cevap veremiyorum.",
            aiConnError: "Bağlantı hatası! Lütfen internetinizi kontrol edin.",

            profileModalTitle: "Profil Ayarları",
            uploadPhotoBtn: "Fotoğraf Yükle",
            labelName: "İsim Soyisim",
            labelEmail: "E-posta Adresi",
            labelRole: "Mevcut Rol",
            labelNewPassword: "Yeni Şifre (İsteğe Bağlı)",
            passwordPlaceholder: "Değiştirmek istemiyorsanız boş bırakın",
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

            eduCatBaseTitle: "Temel kavramlar",
            b_b1: "Temel Yapı",
            b_t1: "1. İmplant Bileşenleri ve Temel Yapı",
            b_d1: "Dental implant sistemi temel olarak çene kemiği içine yerleşen implant gövdesi (fikstür), dişeti geçişini ve protetik bağlantıyı sağlayan abutment (dayanak) ve üst yapıyı tamamlayan kron/protez bileşenlerinden oluşur. 3 boyutlu simülasyonda bu üç katmanın eksenel uyumu, hem cerrahi yerleşim derinliğini hem de protetik çıkış profilini belirleyen ana çerçevedir.",
            b_u1: "Tüm tek diş, kısmi ve tam dişsizlik simülasyonlarında; cerrahi planlama ile üst yapı tasarımının birbiriyle uyumlu kurgulanması gereken başlangıç aşamalarında değerlendirilir.",
            b_b2: "Temel Anatomi",
            b_t2: "2. Kemik Hacmi ve Kemik Kalitesi (D1–D4)",
            b_d2: "Başarılı bir implant yerleşimi için alveolar kretin genişlik, yükseklik ve kemik yoğunluğu (kortikal/trabeküler oran) birlikte değerlendirilir. Yoğun kortikal kemik yüksek başlangıç tutunması sağlarken, daha süngerimsi trabeküler kemik yapılarında implant geometrisi, çap seçimi ve frezeleme protokolü primer stabiliteyi korumak adına önem kazanır.",
            b_u2: "Herhangi bir implant sistemi seçilmeden önce CBCT/3D kesit analizlerinde kemik yeterliliğinin belirlenmesi, implant boyutlandırılması ve olası greft ihtiyacının öngörülmesi aşamalarında kullanılır.",
            b_b3: "Güvenlik Sınırı",
            b_t3: "3. Kritik Anatomik Yapılar ve Güvenlik Payları",
            b_d3: "Çene kemikleri içinde yer alan maksiller sinüs, inferior alveolar sinir kanalı, mental foramen, nazal taban ve komşu diş kökleri, 3D implant konumlandırmasında kesinlikle korunması gereken anatomik sınırlardır. Sanal planlamada implant ucu ve gövdesi ile bu yapılar arasında güvenli kemik mesafesinin bırakılması, sinir hasarı veya sinüs perforasyonu gibi komplikasyonları önlemenin temelidir.",
            b_u3: "Üst ve alt çenede yapılan tüm 3D implant yerleşim simülasyonlarında derinlik, açı ve konum doğrulaması yapılırken zorunlu kontrol kriteri olarak ele alınır.",
            b_b4: "Biyomekanik Temel",
            b_t4: "4. Osseointegrasyon ve Primer / Sekonder Stabilite",
            b_d4: "Primer stabilite, implantın yerleştirildiği anda kemikle kurduğu mekanik sıkışma ve tutunmayı; sekonder stabilite (osseointegrasyon) ise iyileşme sürecinde canlı kemik dokusunun implant yüzeyiyle kurduğu doğrudan yapısal ve işlevsel bağlantıyı ifade eder. 3D planlamada doğru çap, boy, yiv yapısı ve yük dağılımı seçimi, mekanik tutunmadan biyolojik kaynaşmaya geçiş sürecini doğrudan destekler.",
            b_u4: "İmplant seçimi, cerrahi protokol belirlenmesi ve protetik yükleme zamanlamasının (hemen, erken veya gecikmiş yükleme) planlandığı tüm klinik eğitim senaryolarında temel referans olarak değerlendirilir.",

            eduCat0Title: "Anatomik ve yapısal",
            eduCat0Badge: "Standart yaklaşım",
            eduCat0Badge2: "CAD/CAM & Niş",
            eduCat0Badge3: "Greft azaltan yaklaşım",
            c0_t1: "1. Kemik İçi (Endosteal) Sistemler",
            c0_d1: "Çene kemiğinin alveolar kret bölgesi içine yerleştirilen standart ve modern implant sistemleridir; kemik hacminin genişlik, yükseklik ve yoğunluk açısından yeterli olduğu durumlarda birincil ve en yaygın rehabilitasyon seçeneğidir. Hem primer stabilitenin sağlanmasında hem de uzun dönem osseointegrasyon ve protetik yük aktarımında temel referans yaklaşım olarak kullanılır.",
            c0_u1: "Alveolar kemik genişliği ve yüksekliğinin yeterli olduğu tek diş eksiklikleri, kısmi dişsizlikler veya tam dişsizlik durumlarında değerlendirilir; komşu anatomik yapılara (sinüs, sinir kanalı, kökler) güvenli mesafe korunduğunda ve greft ihtiyacının sınırlı ya da planlanabilir olduğu vakalarda öncelikli olarak ele alınır.",
            c0_t2: "2. Periost Altı (Subperiosteal) ve Özel Kafes Sistemler",
            c0_d2: "Standart endosteal implant yerleştirmenin anatomik olarak sınırlı veya yetersiz olduğu durumlarda kemik yüzeyini destekleyen, çerçeve veya hastaya özgü CAD/CAM kafes formunda tasarlanan ya da özel anatomik planlarla kurgulanan sistemlerdir. 3 boyutlu görüntüleme verilerine dayalı olarak çene kemiğinin dış kontürüne uyumlanacak şekilde planlanır ve seçilmiş vakalarda kemik içi yerleşime alternatif ya da tamamlayıcı bir çözüm sunar.",
            c0_u2: "İleri düzey alveolar kemik erimesi, travma sonrası doku kaybı veya rekonstrüksiyon gerektiren seçilmiş vakalarda, standart implantasyonun tek başına yeterli destek sunamadığı durumlarda multidisipliner klinik değerlendirme altında düşünülebilir.",
            c0_t3: "3. Maksiller & Ekstra-Alveoler Sistemler",
            c0_d3: "Üst çenenin arka bölgesinde ileri kemik kaybı, kret rezorpsiyonu veya maksiller sinüs pnömatizasyonu bulunan olgularda, yalnızca standart alveolar kret kemiğine dayanmak yerine alternatif anatomik ankraj bölgelerini (örneğin ekstra-alveolar kemik koridorları veya açılı/uzun implant stratejileri) hedefleyen yaklaşımlardır. Çoklu implant destekli tam ark protez planlamalarında, greftleme ihtiyacını azaltmak veya kaçınmak amacıyla biyomekanik ve anatomik denge gözetilerek kurgulanır.",
            c0_u3: "Şiddetli maksiller kemik kaybı ve sinüs yakınlığı içeren yaygın veya tam dişsizlik durumlarında, özellikle ileri sinüs yükseltme/greft işlemlerine alternatif olarak değerlendirilen uygun vakalarda klinik planlama kapsamında ele alınır.",

            eduCat1Title: "3D geometriler",
            eduCat1Badge: "3D Geometri",
            c1_t1: "Kök Formlu Konik (Tapered) İmplant",
            c1_d1: "Apikale doğru kademeli olarak daralan, doğal diş kökünü andıran konik gövde tasarımıdır; yerleştirme esnasında çevre kemikte sıkıştırma (kondensasyon) ve artan giriş torku oluşturmaya yardımcı olabilir. 3D planlamada apeks bölgesinin incelmesi, komşu kök uçlarına veya anatomik konturlara yaklaşırken manevra ve yerleşim açısından dikkatle incelenir.",
            c1_u1: "Komşu kök yakınsaması bulunan dar mesafelerde, çekim sonrası soketlere veya kret konturunun daraldığı bölgelerde primer stabilite hedefiyle planlanan vakalarda ele alınır.",
            c1_t2: "Paralel Duvarlı Silindirik İmplant",
            c1_d2: "Gövde çapı boyunca paralel duvar yapısına sahip klasik implant formudur; yerleştirme sırasında kemik dokuda kontrollü kesme ve dengeli ilerleme sağlayacak şekilde kurgulanır. Üç boyutlu simülasyonda implant aksı ve duvar kalınlığının üniform olması, özellikle yeterli kemik genişliği bulunan bölgelerde derinlik ve eksen kontrolünü netleştirir.",
            c1_u2: "Yeterli alveoler kret genişliğine sahip, paralel duvarlı yerleşimin anatomik sınırlarla çakışmadığı ve kademeli osteotomi/frezeleme protokollerinin uygulandığı vakalarda değerlendirilir.",
            c1_t3: "Hibrit Gövdeli (Silindirik Boyun + Konik Apeks)",
            c1_d3: "Üst (krestal) bölümü silindirik, apikal bölümü konik olan karma gövde formudur; boyun bölgesi krestal kemikte dengeli yük aktarımı sağlarken konik uç yerleşimi kolaylaştırır ve apikal tutunmayı artırır. Yiv adımı, derinliği ve profil açısı giriş torkunu ve kemik-implant temas yüzeyini etkiler. 3D simülasyonda geçiş bölgesinin formu, kortikal ve trabeküler kemikte mekanik tutunma ve stres dağılımı açısından incelenir.",
            c1_u3: "Farklı kemik yoğunluklarına sahip çene bölgelerinde, yüksek primer stabilite veya kontrollü yük aktarımı amaçlanan standart ve özel implant tasarımlarında dikkate alınır.",
            c1_t4: "Trabeküler Gözenekli / Yivsiz (Press-Fit & Ceramic)",
            c1_d4: "Vida yivi yerine sıkı geçme (press-fit) veya gözenekli yüzey üzerinden tutunmayı hedefleyen yivsiz tasarımlar ile seramik (zirkonya) implantları kapsar. Gözenekli/trabeküler yüzey kemik büyümesine izin verir; seramik gövde metal içermez ve yumuşak doku uyumu ile estetik açıdan öne çıkabilir, ancak kırılma riski nedeniyle tork ve yanal yük sınırları dardır. 3D simülasyonda kretal kemik yüksekliği ve bukkal duvar kalınlığıyla birlikte değerlendirilir.",
            c1_u4: "Marjinal kemik stabilitesinin ve dişeti kenarı estetiğinin ön planda olduğu ön bölge, ince kretli alanlar veya protetik platform geçişlerinin planlandığı durumlarda incelenir.",
            c1_t5: "Kısa (< 6 mm) ve Mini (< 3.0 mm) İmplantlar",
            c1_d5: "Kısa implantlar (< 6 mm), kemik yüksekliğinin sinüs tabanı veya sinir kanalı nedeniyle sınırlı olduğu bölgelerde; mini implantlar (< 3.0 mm çap) ise dar kret genişliğinde kullanılan kompakt formlardır. Kısa implantlarda geniş çap ve yiv tasarımı yüzey alanını artırır; mini implantlarda tork kontrolü önemlidir ve çoğunlukla komşu implantlarla splintlenir. 3D görünümde apikal ucun sinüs tabanı, nazal kavite veya sinir kanalına olan mesafesi sınır değerlerde özellikle önem taşır.",
            c1_u5: "Kritik anatomik yapılara yakın derinliklerde, dar osteotomilerde veya kontrollü ilerleme gerektiren cerrahi senaryolarda güvenli yerleşim sınırları içinde değerlendirilir.",

            eduCat2Title: "Bağlantı ve klinik sistem",
            eduCat2Badge: "Parça Yapısı",
            eduCat2Badge2: "Bağlantı Arayüzü",
            eduCat2Badge3: "Klinik Sistem",
            c2_t1: "Tek Parça (Monoblok) ve İki Parçalı (Modüler)",
            c2_d1: "İmplant gövdesi ile protetik/transmukozal kısmın tek bir bütün halinde üretildiği tek parça sistemler ile implant gövdesi ve abutment/protetik bileşenlerin ayrı parçalardan oluştuğu çok parçalı sistemlerin yapısal farkını ifade eder. Çok parçalı sistemler açılı abutment ve farklı protetik seçeneklerle esneklik sunarken, tek parça sistemler parça bağlantısı olmaksızın bütünleşik bir gövde yapısı sunar.",
            c2_u1: "Dar mesafeler, belirli transmukozal geçiş yükseklikleri veya modüler protetik açı düzeltmesi gerektiren vakalarda; seçilen restoratif yaklaşıma ve anatomik uygunluğa göre değerlendirilir.",
            c2_t2: "Internal Hex, External Hex ve Morse Taper",
            c2_d2: "İmplant gövdesi ile abutment arasındaki mekanik birleşim tipini (örneğin iç altıgen, iç konik/Morse konik, dış bağlantı) ve çap uyumsuzluklarına dayalı platform switching yaklaşımını kapsar. Bağlantı geometrisi; yük iletimini, bağlantı stabilitesini, mikro-hareket/mikro-sızıntı direncini ve protetik bileşenlerin oturma hassasiyetini etkiler.",
            c2_u2: "Tek kron, köprü veya tam ark protez planlamalarında; protetik aks açıları, restoratif boşluk ve marjinal doku uyumu göz önünde bulundurularak sistem seçimi kapsamında ele alınır.",
            c2_t3: "Straumann BLX / BLT Roxolid® SLActive®",
            c2_d3: "İmplant sisteminin cerrahi iş akışı, yüzey/stabilite özellikleri ve protetik yükleme zamanlamasıyla (erken, gecikmiş veya uygun seçilmiş olgularda immediyat yükleme) birlikte ele alındığı bütünsel klinik kurguyu tanımlar. 3D planlamada kemik desteği, implant sayısı/dağılımı ve oklüzal kuvvetlerin dengesi, uygulanacak klinik protokolün temel belirleyicileri arasında yer alır.",
            c2_u3: "Tek diş, kısmi veya tam dişsizlik vakalarında; kemik kalitesi, primer stabilite koşulları ve hasta/klinik planlama kriterlerine göre uygun protetik yükleme stratejisiyle birlikte değerlendirilir."
        },
        en: {
            pageTitle: "Dental Implant Information Platform",
            defaultUserName: "User Name",
            modePatient: "Patient Mode",
            modeClinical: "Clinical & Student",
            navSimulation: "3D Simulation",
            educationCards: "Education Cards",
            navHealth: "Health Profile",
            navPrivacy: "Privacy & KVKK",
            accountSettings: "Account Settings",
            profileSettings: "Profile Settings",
            privacyControl: "Privacy & Data Control",
            loginBtn: "Sign In",
            logoutBtn: "Sign Out",

            heroBadge: "DIGITAL IMPLANTOLOGY GUIDE",
            heroTitle: "Explore Implant Systems and Clinical Geometries in 3D",
            heroSubtitle: "Examine anatomical categories, 3D body geometries, connection interfaces, and clinical brand segments on a real-time interactive simulation.",
            heroCtaAi: "Ask the assistant",
            panel3dTitle: "3D Tooth & Implant Inspection Area",
            panel3dSubtitle: "Drag with your mouse to rotate, inspect the model, and view the simulation",
            pillLangSync: "TR/EN Synced",
            pillInteractive: "Interactive 3D",
            pillCategories: "4 Clinical Categories",

            atlasKicker: "CLINICAL EDUCATION GUIDE",
            eduModalTitle: "Implant Education Cards",
            eduIntroNote: "Informational cards with interactive 3D visualizations covering core concepts, anatomical categories, geometries, connection interfaces, and clinical systems.",
            indicationLabel: "Clinical indication / Condition:",
            patientIndicationLabel: "When is it suitable for you?",
            healingLabel: "Estimated Healing Timeline",
            priceLabel: "Cost & Price Segment",
            protocolLabel: "Surgical Protocol & Drilling",
            torqueLabel: "Recommended Insertion Torque & Stability",
            view3dTag: "3D Clinical View",
            drag3dHint: "Drag to rotate",
            reset3dBtn: "Reset",

            healthKicker: "PERSONALIZED GUIDANCE",
            healthSectionTitle: "Health & Dental Status",
            healthBannerSub: "Save your baseline clinical parameters locally to compare educational modules with your personal profile.",
            footerDisclaimer: "The 3D simulations and clinical education cards on this platform are for informational and academic awareness purposes only and do not replace professional dental examination or diagnosis.",
            clearChatBtn: "Clear Chat History",

            aiAssistantTitle: "AI Assistant",
            aiFabLabel: "Ask the assistant",
            aiWelcomeMsg: "Hello! I am your dental health AI assistant. What would you like to learn about implants?",
            aiFullscreenEnter: "Full Screen",
            aiFullscreenExit: "Exit Full Screen",
            aiSummarizeSection: "Summarize Current Section",
            aiSummarizeCardPrefix: "Explain & Summarize:",
            aiSummarizeSite: "Summarize Entire Platform",
            searchPlaceholder: "Search information on platform...",
            atlasSearchPlaceholder: "Search education cards (e.g., sinus, tapered, cage, Straumann)...",
            aiPlaceholder: "Ask the AI...",
            aiThinking: "Thinking...",
            aiNoReply: "Sorry, I cannot answer right now.",
            aiConnError: "Connection error! Please check your internet connection.",

            profileModalTitle: "Profile Settings",
            uploadPhotoBtn: "Upload Photo",
            labelName: "Full Name",
            labelEmail: "Email Address",
            labelRole: "Current Role",
            labelNewPassword: "New Password (Optional)",
            passwordPlaceholder: "Leave blank if you do not want to change",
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

            eduCatBaseTitle: "Core concepts",
            b_b1: "Core Structure",
            b_t1: "1. Implant Components and Core Structure",
            b_d1: "A dental implant system primarily consists of the implant body (fixture) placed into the jawbone, the abutment providing gingival passage and prosthetic connection, and the crown/prosthesis completing the restoration. In 3D simulation, the axial alignment of these three layers defines both surgical placement depth and prosthetic emergence profile.",
            b_u1: "Evaluated across single-tooth, partial, and full-arch simulations during initial stages where surgical planning and prosthetic design must be aligned.",
            b_b2: "Core Anatomy",
            b_t2: "2. Bone Volume and Bone Quality (D1–D4)",
            b_d2: "Successful implant placement requires evaluating alveolar ridge width, height, and bone density (cortical-to-trabecular ratio) together. Dense cortical bone supports initial engagement, whereas in more porous trabecular bone, implant geometry, diameter selection, and osteotomy drilling protocol become critical for primary stability.",
            b_u2: "Used in CBCT/3D cross-sectional analysis to assess bone sufficiency, size implants, and anticipate potential grafting needs before selecting an implant system.",
            b_b3: "Safety Margin",
            b_t3: "3. Critical Anatomical Structures and Safety Margins",
            b_d3: "The maxillary sinus, inferior alveolar nerve canal, mental foramen, nasal floor, and adjacent tooth roots are anatomical boundaries that must be protected during 3D implant positioning. Maintaining a safe bone buffer between the implant apex/body and these structures in virtual planning helps prevent nerve injury or sinus perforation.",
            b_u3: "Treated as a mandatory verification criterion when checking depth, angulation, and position in maxillary and mandibular 3D implant simulations.",
            b_b4: "Biomechanical Basis",
            b_t4: "4. Osseointegration and Primary / Secondary Stability",
            b_d4: "Primary stability refers to mechanical engagement at placement, while secondary stability (osseointegration) refers to direct structural and functional bone-to-implant integration during healing. In 3D planning, selecting diameter, length, thread design, and load distribution supports the transition from mechanical retention to biological integration.",
            b_u4: "Evaluated as a core reference across clinical training scenarios involving implant selection, surgical protocol planning, and prosthetic loading timing (immediate, early, or delayed).",

            eduCat0Title: "Anatomical and structural",
            eduCat0Badge: "Standard approach",
            eduCat0Badge2: "CAD/CAM & Niche",
            eduCat0Badge3: "Reduced-graft approach",
            c0_t1: "1. Endosteal Systems",
            c0_d1: "Standard and modern implant systems placed within the alveolar ridge of the jawbone, serving as the primary and most common rehabilitation option when bone width, height, and density are sufficient. They act as a core reference for achieving primary stability, long-term osseointegration, and prosthetic load transfer.",
            c0_u1: "Evaluated for single-tooth, partial, or full edentulism with adequate alveolar ridge width and height, and prioritized when safe clearances from adjacent structures (sinus, nerve canal, roots) are maintained and grafting needs are limited or plannable.",
            c0_t2: "2. Subperiosteal & Custom Cage Systems",
            c0_d2: "Frame or patient-specific CAD/CAM cage systems—or custom anatomical designs—that support the bone surface when standard endosteal placement is anatomically limited or insufficient. Planned from 3D imaging to conform to the external bone contour, they offer an alternative or adjunct to endosteal placement in selected cases.",
            c0_u2: "Considered under multidisciplinary clinical evaluation in selected cases of severe alveolar resorption, post-traumatic tissue loss, or reconstruction where standard implants alone cannot provide adequate support.",
            c0_t3: "3. Maxillary & Extra-Alveolar Systems",
            c0_d3: "Approaches targeting alternative anatomical anchorage sites—such as extra-alveolar bone corridors or tilted/longer implant strategies—rather than relying solely on the posterior maxillary alveolar ridge in cases of advanced bone loss, ridge resorption, or sinus pneumatization. Designed for multi-implant full-arch prostheses to reduce or avoid grafting while balancing biomechanics and anatomy.",
            c0_u3: "Addressed in clinical planning for extensive or complete maxillary edentulism with severe bone loss and sinus proximity, particularly in suitable cases evaluated as an alternative to extensive sinus augmentation/grafting.",

            eduCat1Title: "3D geometries",
            eduCat1Badge: "3D Geometry",
            c1_t1: "Tapered (Root-Form) Implant",
            c1_d1: "A root-like body design tapering gradually toward the apex, which can help create local bone condensation and higher insertion torque during placement. In 3D planning, apical narrowing is examined closely for clearance and positioning near adjacent root apices or anatomical contours.",
            c1_u1: "Considered in cases targeting primary stability in narrow spaces with root convergence, post-extraction sockets, or regions where ridge contour narrows.",
            c1_t2: "Parallel-Walled Cylindrical Implant",
            c1_d2: "A classic implant profile with parallel walls along the body diameter, engineered for controlled cutting and balanced advancement in bone. In 3D simulation, uniform wall thickness and axial alignment clarify depth and axis control, especially where ridge width is sufficient.",
            c1_u2: "Evaluated in cases with sufficient alveolar ridge width where parallel-walled placement does not conflict with anatomical boundaries and step-by-step osteotomy/drilling protocols are used.",
            c1_t3: "Hybrid Body (Cylindrical Neck + Tapered Apex)",
            c1_d3: "A body form that is cylindrical at the crestal portion and tapered toward the apex: the neck distributes load evenly in crestal bone while the tapered tip eases placement and adds apical engagement. Thread pitch, depth, width and profile angle influence insertion torque and bone-to-implant contact. In 3D simulation the transition zone is assessed for mechanical engagement and stress distribution in cortical and trabecular bone.",
            c1_u3: "Accounted for in standard and specialized implant designs aimed at achieving primary stability or controlled load transfer across jaw regions with varying bone densities.",
            c1_t4: "Trabecular Porous / Threadless (Press-Fit & Ceramic)",
            c1_d4: "Threadless (press-fit) or porous-surface designs and ceramic (zirconia) implants, which rely on a tight fit or a porous structure rather than screw threads for retention. Porous/trabecular surfaces allow bone ingrowth, while ceramic bodies are metal-free and can offer good soft-tissue response and esthetics, but their torque and lateral-load limits are narrower because of fracture risk. In 3D simulation they are evaluated together with crestal bone height and buccal wall thickness.",
            c1_u4: "Examined in anterior zones where marginal bone stability and gingival margin esthetics are prioritized, in thin ridges, or when planning prosthetic platform transitions.",
            c1_t5: "Short (< 6 mm) and Mini (< 3.0 mm) Implants",
            c1_d5: "Short implants (< 6 mm) are used where bone height is limited by the sinus floor or nerve canal; mini implants (< 3.0 mm diameter) are compact forms for narrow ridges. Short designs rely on wider diameters and thread design to add surface area, while mini implants require careful torque control and are often splinted. In 3D view, the distance of the apex to the sinus floor, nasal cavity or nerve canal is critical at threshold values.",
            c1_u5: "Evaluated within safe placement limits at depths near critical anatomical structures, in narrow osteotomies, or in surgical scenarios requiring controlled advancement.",

            eduCat2Title: "Connection and clinical system",
            eduCat2Badge: "Piece Design",
            eduCat2Badge2: "Connection Interface",
            eduCat2Badge3: "Clinical System",
            c2_t1: "One-Piece (Monoblock) & Two-Piece (Modular)",
            c2_d1: "Represents the structural difference between one-piece systems—where the implant body and transmucosal/prosthetic portion form a single unit—and multi-piece systems with separate implant and abutment/prosthetic components. Multi-piece systems offer prosthetic flexibility such as angled abutments, whereas one-piece systems provide an integral body without a component junction.",
            c2_u1: "Evaluated according to restorative approach and anatomical suitability in narrow spaces, specific transmucosal heights, or cases requiring modular prosthetic angle correction.",
            c2_t2: "Internal Hex, External Hex & Morse Taper",
            c2_d2: "Covers the mechanical implant-abutment interface (such as internal hexagon, internal conical/Morse taper, or external connection) and platform switching based on diameter mismatch. Connection geometry affects load transfer, joint stability, resistance to micro-movement/micro-leakage, and seating precision.",
            c2_u2: "Addressed during system selection for single crowns, bridges, or full-arch prostheses, taking prosthetic angulation, restorative space, and marginal tissue compatibility into account.",
            c2_t3: "Straumann BLX / BLT Roxolid® SLActive®",
            c2_d3: "Describes the overall clinical framework combining surgical workflow, surface/stability characteristics, and prosthetic loading timing (early, delayed, or immediate loading in selected cases). In 3D planning, bone support, implant count/distribution, and occlusal load balance are key determinants of the protocol used.",
            c2_u3: "Evaluated alongside an appropriate prosthetic loading strategy in single-tooth, partial, or full-arch cases based on bone quality, primary stability, and clinical planning criteria."
        }
    };

    const CARD_MODE_DETAILS = {
        b_t1: {
            tr: {
                patientSummary: "İmplant 3 ana parçadan oluşur: çene kemiğine yerleşen yapay kök (vida), ara bağlantı parçası ve üzerine takılan porselen/zirkonyum diş.",
                healing: "1. Gün cerrahi yerleşim; alt çenede 2–3 ay, üst çenede 3–4 ay kemik kaynaşması sonrası kalıcı diş takılır.",
                price: "Standart – Orta Segment (Kullanılan üst yapı materyaline göre değişir)",
                protocol: "2 aşamalı veya tek aşamalı subkrestal/epikrestal yerleşim; protetik çıkış profili için 2–3 mm yumuşak doku kalınlığı gözetilir.",
                torque: "30–45 Ncm primer stabilite; ≥35 Ncm değerlerinde geçici immediyat kron değerlendirilebilir."
            },
            en: {
                patientSummary: "An implant has 3 main parts: the artificial root placed in the jawbone, a connector (abutment), and the visible porcelain/zirconia tooth.",
                healing: "Day 1 placement; permanent crown is placed after 2–3 months (lower jaw) or 3–4 months (upper jaw) of bone integration.",
                price: "Standard – Mid Segment (Varies by crown material)",
                protocol: "Subcrestal or equicrestal placement; requires 2–3 mm soft-tissue thickness for optimal emergence profile.",
                torque: "30–45 Ncm primary stability; immediate provisionalization considered at ≥35 Ncm."
            }
        },
        b_t2: {
            tr: {
                patientSummary: "İmplantın sağlam tutunabilmesi için çene kemiğinizin yeterli kalınlıkta ve yoğunlukta olması gerekir; kemik inceyse kemik tozu (greft) desteği yapılabilir.",
                healing: "Yeterli kemikte standart 3 ay; kemik tozu ilavesi yapılırsa 4–6 ay iyileşme süresi gerekir.",
                price: "Standart Segment (Kemik grefti/membran gerekirse ek maliyet oluşur)",
                protocol: "D1–D2 yoğun kemikte tam boy frezeleme ve boyun havşası (countersink); D3–D4 süngerimsi kemikte undersized (daraltılmış) osteotomi.",
                torque: "D1–D2 kemikte 35–45 Ncm; D3–D4 kemikte kemik kondensasyonu ile ≥30 Ncm hedeflenir."
            },
            en: {
                patientSummary: "Your jawbone needs enough thickness and density to hold the implant firmly; if thin, bone grafting can rebuild support.",
                healing: "Standard 3 months in adequate bone; 4–6 months if bone grafting is performed.",
                price: "Standard Segment (Additional cost if bone graft/membrane is needed)",
                protocol: "Full-sequence drilling with countersink in D1–D2 bone; undersized osteotomy in D3–D4 trabecular bone.",
                torque: "35–45 Ncm in D1–D2 bone; target ≥30 Ncm via bone condensation in D3–D4."
            }
        },
        b_t3: {
            tr: {
                patientSummary: "3 boyutlu tomografi planlaması ile implantın sinüs boşluklarına ve çene sinirlerine güvenli mesafede yerleştirilmesi sağlanır.",
                healing: "İyileşme süresini değiştirmez; işlem sonrası uyuşukluk veya sinüs hassasiyeti riskini önler.",
                price: "Standart Planlama Kapsamında (3D CBCT görüntüleme dahil)",
                protocol: "İnferior alveolar sinir kanalına en az 2 mm, komşu diş köklerine 1.5 mm ve maksiller sinüs tabanına güvenli mesafe bırakılır.",
                torque: "Anatomik sınırlara yakın bölgelerde apikal baskıyı önlemek için 30–35 Ncm kontrollü tork uygulanır."
            },
            en: {
                patientSummary: "3D scan planning ensures the implant stays at a safe distance from sinus cavities and jaw nerves.",
                healing: "Does not extend healing; prevents post-op numbness or sinus irritation.",
                price: "Included in Standard 3D CBCT Planning",
                protocol: "Maintain ≥2 mm safety margin above inferior alveolar nerve canal and ≥1.5 mm from adjacent roots.",
                torque: "Controlled 30–35 Ncm insertion torque to prevent apical over-compression near vital structures."
            }
        },
        b_t4: {
            tr: {
                patientSummary: "Osseointegrasyon, çene kemiğinizin implant yüzeyine biyolojik olarak kaynamasıdır. Bu süreç tamamlandığında implant kendi diş kökünüz gibi sağlamlaşır.",
                healing: "İlk 2–4 hafta mekanik tutunma kritik dönemdir; 8–12 haftada biyolojik kemik kaynaşması tamamlanır.",
                price: "Tüm İmplant Sistemlerinde Temel Süreç",
                protocol: "ISQ (Implant Stability Quotient) ölçümü ≥65–70 ise erken/immediyat yükleme; <60 ise konvansiyonel gecikmiş yükleme protokolü uygulanır.",
                torque: "35–50 Ncm primer mekanik stabilite; iyileşme boyunca mikro-hareket <100–150 µm sınırında tutulmalıdır."
            },
            en: {
                patientSummary: "Osseointegration is the biological fusion of your jawbone to the implant surface, making it as sturdy as a natural root.",
                healing: "First 2–4 weeks are critical; full biological bone fusion completes in 8–12 weeks.",
                price: "Core Biological Process Across All Systems",
                protocol: "ISQ ≥65–70 supports early/immediate loading; ISQ <60 indicates conventional delayed loading.",
                torque: "35–50 Ncm primary mechanical stability; keep micromotion below 100–150 µm."
            }
        },
        c0_t1: {
            tr: {
                patientSummary: "Günümüzde en sık kullanılan standart yöntemdir. Çene kemiğinin içine doğrudan yerleştirilen vida formlu implantlardır.",
                healing: "Alt çenede ortalama 2–3 ay, üst çenede 3–4 ay içinde kalıcı diş protezi takılabilir.",
                price: "Ekonomik – Orta – Üst Segment (Marka seçeneği en geniş kategoridir)",
                protocol: "Pilot frez → kademeli twist frezler → krestal profil frezi → implant yerleştirme. Standart iki aşamalı veya transmukozal iyileşme.",
                torque: "35–45 Ncm (Yüksek başarı oranlı standart endosteal protokol)."
            },
            en: {
                patientSummary: "The most common modern method: screw-shaped implants placed directly inside the jawbone.",
                healing: "Permanent teeth typically placed in 2–3 months (lower jaw) or 3–4 months (upper jaw).",
                price: "Economy – Mid – Premium Segment (Widest brand availability)",
                protocol: "Pilot drill → sequential twist drills → crestal profiler → fixture placement.",
                torque: "35–45 Ncm standard endosteal insertion torque."
            }
        },
        c0_t2: {
            tr: {
                patientSummary: "İleri derecede kemik erimesi olan ve kemik tozu ameliyatına uygun olmayan hastalarda, çene kemiğinin üzerine kişiye özel 3D yazıcıyla üretilen kafes sistemidir.",
                healing: "Uygun vakalarda, yumuşak doku iyileşmesinin ardından yaklaşık 4–8 hafta içinde sabit proteze geçilebilir; süre kişiye göre değişir.",
                price: "Üst Segment (Kişiye özel 3D CAD/CAM titanyum üretim maliyeti içerir)",
                protocol: "CBCT verisinden 3D kemik segmentasyonu, lazer sinterleme (DMLS) ile kişiye özel subperiosteal kafes ve osteosentez vidalarıyla fiksasyon.",
                torque: "Fiksasyon vidaları üretici protokolüne göre kontrollü tork ile sabitlenir."
            },
            en: {
                patientSummary: "A custom 3D-printed titanium mesh frame resting over the jawbone for patients with severe bone loss who cannot undergo grafting.",
                healing: "In suitable cases, fixed teeth may be delivered about 4–8 weeks after soft tissue heals; timing varies by patient.",
                price: "Premium Segment (Custom 3D CAD/CAM titanium manufacturing)",
                protocol: "CBCT bone segmentation, DMLS 3D-printed titanium subperiosteal mesh, fixed with cortical osteosynthesis screws.",
                torque: "Fixation screws are tightened with controlled torque per the manufacturer protocol."
            }
        },
        c0_t3: {
            tr: {
                patientSummary: "Üst çenede sinüs sarkması ve ileri kemik kaybı olduğunda, sinüs ameliyatına gerek kalmadan açılı ve uzun implantlarla sabit diş yapılmasını sağlar.",
                healing: "Uygun vakalarda geçici sabit dişler aynı gün veya 48 saat içinde takılabilir; kalıcı protez genellikle 3–4 ay sonra yapılır.",
                price: "Orta – Üst Segment (İleri cerrahi planlama ve çoklu implant paketi)",
                protocol: "30°–45° açılı posterior implantlar + anterior aksiyel implantlar; multi-unit abutment ile pasif oturumlu tam ark sabit köprü.",
                torque: "İmmediyat tam ark yükleme için her implantta ≥35–45 Ncm primer stabilite gereklidir."
            },
            en: {
                patientSummary: "Uses tilted and longer implants in the upper jaw to deliver fixed full-arch teeth without needing sinus lift bone grafts.",
                healing: "In suitable cases, temporary fixed teeth may be delivered within 24–48 hours (All-on-X); the final bridge usually follows in 3–4 months.",
                price: "Mid – Premium Segment (Advanced full-arch surgical package)",
                protocol: "30°–45° tilted posterior implants + axial anterior implants restored via multi-unit abutments.",
                torque: "≥35–45 Ncm per fixture required for immediate full-arch splinted loading."
            }
        },
        c1_t1: {
            tr: {
                patientSummary: "Doğal diş köküne benzeyen, uca doğru incelen konik yapıdır. Özellikle diş çekimiyle aynı seansta yapılan implantlarda güçlü tutunma sağlar.",
                healing: "Yüksek ilk tutunma sayesinde uygun vakalarda aynı gün geçici diş takılabilir; tam iyileşme 2.5–3.5 aydır.",
                price: "Orta – Üst Segment",
                protocol: "Konik form frez seti kullanılır; çekim soketinde palatinal duvara yaslı yerleştirme ve bukkal gap greftlemesi önerilir.",
                torque: "40–50 Ncm (Kemik kondensasyonu sayesinde yüksek primer stabilite sağlar)."
            },
            en: {
                patientSummary: "A root-shaped tapered body narrowing toward the tip, offering strong initial grip especially right after tooth extraction.",
                healing: "Allows same-day temporary tooth in suitable cases; full healing in 2.5–3.5 months.",
                price: "Mid – Premium Segment",
                protocol: "Tapered osteotomy drill sequence; palatal positioning in extraction sockets with buccal gap grafting.",
                torque: "40–50 Ncm (High primary stability via lateral bone condensation)."
            }
        },
        c1_t2: {
            tr: {
                patientSummary: "Baştan sona aynı genişlikte inen düz silindirik implanttır. Kemik genişliği yeterli ve sağlam olan bölgelerde dengeli yük dağılımı sunar.",
                healing: "Standart 3 ay iyileşme süresi sonunda kalıcı porselen/zirkonyum dişe geçilir.",
                price: "Ekonomik – Orta Segment",
                protocol: "Kademeli paralel duvarlı twist frez protokolü; yoğun kortikal kemikte aşırı ısınmayı önlemek için bol irrigasyon ve tap (yiv açıcı) kullanımı.",
                torque: "30–40 Ncm (Dengeli kesme ve düşük kortikal stres)."
            },
            en: {
                patientSummary: "A straight, parallel-walled cylindrical implant providing balanced load distribution where bone width is ample.",
                healing: "Standard 3-month healing period before placing the final crown.",
                price: "Economy – Mid Segment",
                protocol: "Sequential parallel twist drills; bone tap recommended in dense cortical bone.",
                torque: "30–40 Ncm (Balanced cutting with low cortical stress)."
            }
        },
        c1_t3: {
            tr: {
                patientSummary: "Üst kısmı düz, uç kısmı konik olan karma (hibrit) tasarımdır. Hem kemik boynunu korur hem de uca doğru sıkı tutunma sağlar.",
                healing: "2–3.5 ay içinde kemikle bütünleşir; ön ve arka diş bölgelerinde güvenle kullanılır.",
                price: "Orta – Üst Segment",
                protocol: "Silindirik krestal hazırlık + konik apikal frezeleme; mikro-yivli boyun bölgesiyle marjinal kemik kaybını minimize eder.",
                torque: "35–45 Ncm (Boyunda düşük stres, apekste yüksek tutunma)."
            },
            en: {
                patientSummary: "A hybrid design combining a straight neck with a tapered tip to protect crestal bone while achieving tight apical grip.",
                healing: "Integrates within 2–3.5 months; versatile for both front and back teeth.",
                price: "Mid – Premium Segment",
                protocol: "Cylindrical crestal prep + tapered apical osteotomy; microthreaded neck preserves marginal bone.",
                torque: "35–45 Ncm (Low crestal stress with high apical engagement)."
            }
        },
        c1_t4: {
            tr: {
                patientSummary: "Metal alerjisi olan veya ön diş bölgesinde dişeti estetiğini en üst düzeyde isteyen hastalar için geliştirilen beyaz seramik (zirkonyum) veya gözenekli yüzeyli tasarımdır.",
                healing: "Dişeti dokusu seramik yüzeye çok hızlı uyum sağlar; kemik iyileşmesi ortalama 3–4 aydır.",
                price: "Üst Segment (Biyoseramik / özel yüzey teknolojisi)",
                protocol: "Aşırı tork ve yanal kuvvetlerden kaçınılarak hassas krestal hazırlık yapılır; metal içermeyen protetik restorasyonla tamamlanır.",
                torque: "25–35 Ncm (Seramik gövdede kırılma riskini önlemek için tork sınırı aşılmaz)."
            },
            en: {
                patientSummary: "Metal-free white ceramic (zirconia) or porous press-fit design ideal for metal sensitivities and high front-tooth gum esthetics.",
                healing: "Gums adapt rapidly to ceramic; bone integration takes about 3–4 months.",
                price: "Premium Segment (Bioceramic / specialized surface)",
                protocol: "Precision crestal osteotomy avoiding lateral bending; restored with metal-free prosthetics.",
                torque: "25–35 Ncm (Strict upper torque limit to protect ceramic body)."
            }
        },
        c1_t5: {
            tr: {
                patientSummary: "Kemik yüksekliği veya kalınlığı az olan bölgelerde, ek kemik ameliyatına gerek kalmadan uygulanabilen kısa veya ince (mini) implantlardır.",
                healing: "Ek kemik tozu ameliyatı gerekmediği için iyileşme süreci daha konforlu ve kısadır (2.5–3 ay).",
                price: "Ekonomik – Orta Segment",
                protocol: "Sinüs veya sinir kanalına 1.5–2 mm güvenli mesafe bırakılarak kısa frez stoperleriyle çalışılır; genellikle komşu implantlarla splintlenir.",
                torque: "25–35 Ncm (İnce çaplı mini implantlarda deformasyonu önlemek için tork kontrolü kritiktir)."
            },
            en: {
                patientSummary: "Compact short or narrow implants used where bone height or width is limited, avoiding additional bone graft surgeries.",
                healing: "Shorter, more comfortable recovery (2.5–3 months) since bone grafting is avoided.",
                price: "Economy – Mid Segment",
                protocol: "Drill stops maintaining 1.5–2 mm clearance from sinus/nerve; splinting with adjacent fixtures recommended.",
                torque: "25–35 Ncm (Torque control is critical in narrow-diameter fixtures)."
            }
        },
        c2_t1: {
            tr: {
                patientSummary: "Tek parçalı sistemde vida ve üst bağlantı tek gövdedir (ince boşluklar için); iki parçalı sistemde ise açı ayarı yapılabilen ayrı bağlantı parçası bulunur.",
                healing: "İki parçalı sistemlerde implant dişeti altında korunarak 2–3 ay iyileşir; tek parçalıda aynı gün geçici diş takılabilir.",
                price: "Tek Parça: Ekonomik Segment | İki Parçalı: Orta – Üst Segment",
                protocol: "Tek parçalıda paralel yerleştirme zorunludur (açı düzeltmesi sınırlı); iki parçalıda 15°–30° açılı abutment ile protetik telafi mümkündür.",
                torque: "35–45 Ncm; iki parçalı sistemlerde abutment vidası finalde 25–35 Ncm ile torklanır."
            },
            en: {
                patientSummary: "One-piece combines root and connector in a single unit (for narrow gaps); two-piece uses a separate connector allowing angle adjustment.",
                healing: "Two-piece heals submerged for 2–3 months; one-piece often receives an immediate temporary tooth.",
                price: "One-Piece: Economy | Two-Piece: Mid – Premium Segment",
                protocol: "One-piece requires strict axial alignment; two-piece allows 15°–30° angled abutment correction.",
                torque: "35–45 Ncm fixture placement; 25–35 Ncm final abutment screw torque."
            }
        },
        c2_t2: {
            tr: {
                patientSummary: "İmplant ile üzerine takılan parçanın birbirine kilitlenme şeklidir. Konik (Morse Taper) bağlantı, bakteri sızıntısını ve mikro-hareketi azaltmayı hedefler.",
                healing: "Kemik ve dişeti sağlığını uzun vadede koruduğu için iyileşme sonrası dişeti çekilmesi riskini azaltır.",
                price: "Orta – Üst Segment (İç konik ve Platform Switching tasarımlar)",
                protocol: "Platform switching ile implant-abutment mikro-aralığı (micro-gap) merkeze taşınarak krestal kemik rezorpsiyonu önlenir.",
                torque: "Abutment bağlantı vidası sistem protokolüne göre 25–35 Ncm tork anahtarı ile sabitlenir."
            },
            en: {
                patientSummary: "The locking mechanism joining the implant and the tooth connector. Conical (Morse Taper) connections aim to reduce bacterial leakage and micro-movement.",
                healing: "Protects surrounding bone and gums long-term, minimizing gum recession.",
                price: "Mid – Premium Segment (Internal conical & platform switching)",
                protocol: "Platform switching shifts the implant-abutment micro-gap inward to preserve crestal bone.",
                torque: "Abutment screw tightened to 25–35 Ncm per system torque wrench protocol."
            }
        },
        c2_t3: {
            tr: {
                patientSummary: "İsviçre menşeli, üst segment bir klinik implant sistemidir. Hidrofilik yüzeyi iyileşme sürecini kısaltmak üzere geliştirilmiştir; sigara veya diyabet gibi risk faktörlerinde sonucu hekiminiz değerlendirir.",
                healing: "Üretici verilerine göre uygun vakalarda erken yükleme (yaklaşık 3–4 hafta) mümkün olabilir; gerçek süreyi kemik kalitesi ve hekiminiz belirler.",
                price: "Üst / Premium Segment (garanti koşulları ve ücretler kliniğe göre değişir)",
                protocol: "Roxolid® (Ti-Zr alaşım) yüksek mekanik dayanım hedefler; SLActive® hidrofilik yüzey, uygun vakalarda erken yükleme protokolleriyle birlikte değerlendirilir.",
                torque: "35–45 Ncm; yüksek tork direnci sayesinde immediyat yükleme endikasyonlarında güvenle kullanılır."
            },
            en: {
                patientSummary: "A Swiss premium clinical implant system. Its hydrophilic surface is designed to shorten healing; with risk factors such as smoking or diabetes, your dentist assesses the outcome.",
                healing: "According to manufacturer data, early loading (about 3–4 weeks) may be possible in suitable cases; actual timing depends on bone quality and your dentist.",
                price: "Premium Segment (warranty terms and fees vary by clinic)",
                protocol: "Roxolid® (Ti-Zr alloy) aims at high mechanical strength; the SLActive® hydrophilic surface is considered with early-loading protocols in suitable cases.",
                torque: "35–45 Ncm; high torsional resistance suited for immediate loading protocols."
            }
        }
    };

    const AI_TO_3D_MATCHERS = [
        {
            modelId: "c0_t2",
            simModelKey: "subperiosteal",
            keywords: ["periost", "çene üstü", "subperiosteal", "kafes", "cad/cam", "ileri düzey kemik erimesi", "cage"]
        },
        {
            modelId: "c0_t3",
            simModelKey: "all-on-x",
            keywords: ["ekstra-alveoler", "all-on-4", "all-on-6", "all-on-x", "greftsiz", "açılı implant", "sinüs pnömatizasyonu", "sinüs sarkması", "tam ark"]
        },
        {
            modelId: "c2_t3",
            simModelKey: "straumann-blx",
            keywords: ["straumann", "blx", "blt", "roxolid", "slactive", "hidrofilik", "3-4 hafta"]
        },
        {
            modelId: "c1_t1",
            simModelKey: "tapered",
            keywords: ["konik", "tapered", "kök formlu", "çekim sonrası", "çekim soketi", "aynı gün"]
        },
        {
            modelId: "c1_t2",
            simModelKey: "cylindrical",
            keywords: ["silindirik", "paralel duvar", "cylindrical", "parallel-walled"]
        },
        {
            modelId: "c1_t3",
            simModelKey: "hybrid",
            keywords: ["hibrit", "silindirik boyun", "hybrid"]
        },
        {
            modelId: "c1_t4",
            simModelKey: "ceramic",
            keywords: ["seramik", "zirkonyum", "trabeküler", "yivsiz", "press-fit", "metal alerjisi", "ceramic", "porous"]
        },
        {
            modelId: "c1_t5",
            simModelKey: "short-mini",
            keywords: ["kısa implant", "mini implant", "6 mm", "3.0 mm", "kemik yüksekliği az", "dar kemik", "short", "mini"]
        },
        {
            modelId: "c2_t1",
            simModelKey: "monoblock",
            keywords: ["tek parça", "monoblok", "iki parçalı", "modüler", "one-piece", "two-piece", "monoblock"]
        },
        {
            modelId: "c2_t2",
            simModelKey: "morse-taper",
            keywords: ["morse taper", "internal hex", "external hex", "platform switching", "bağlantı arayüzü", "konik kilit"]
        },
        {
            modelId: "b_t3",
            simModelKey: "safety-margin",
            keywords: ["sinüs", "alveolar sinir", "mental foramen", "güvenlik payı", "sinir kanalı", "safety margin"]
        },
        {
            modelId: "b_t2",
            simModelKey: "bone-density",
            keywords: ["d1", "d2", "d3", "d4", "kemik yoğunluğu", "kemik kalitesi", "greft", "kemik tozu", "bone quality"]
        },
        {
            modelId: "b_t4",
            simModelKey: "osseointegration",
            keywords: ["osseointegrasyon", "primer stabilite", "sekonder stabilite", "isq", "kemik kaynaşması", "osseointegration"]
        },
        {
            modelId: "c0_t1",
            simModelKey: "endosteal",
            keywords: ["kemik içi", "endosteal", "standart implant"]
        },
        {
            modelId: "b_t1",
            simModelKey: "components",
            keywords: ["abutment", "fikstür", "kron", "3 ana parça", "implant bileşenleri", "components"]
        }
    ];

const CARD_REGISTRY = [
  { id: "eduTabBase", titleKey: "eduCatBaseTitle", hue: "gold", cards: [
    { id: "b_t1", badgeKey: "b_b1" }, { id: "b_t2", badgeKey: "b_b2" },
    { id: "b_t3", badgeKey: "b_b3" }, { id: "b_t4", badgeKey: "b_b4" } ] },
  { id: "eduTab0", titleKey: "eduCat0Title", hue: "blue", cards: [
    { id: "c0_t1", badgeKey: "eduCat0Badge" }, { id: "c0_t2", badgeKey: "eduCat0Badge2" },
    { id: "c0_t3", badgeKey: "eduCat0Badge3" } ] },
  { id: "eduTab1", titleKey: "eduCat1Title", hue: "green", cards: [
    { id: "c1_t1", badgeKey: "eduCat1Badge" }, { id: "c1_t2", badgeKey: "eduCat1Badge" },
    { id: "c1_t3", badgeKey: "eduCat1Badge" }, { id: "c1_t4", badgeKey: "eduCat1Badge" },
    { id: "c1_t5", badgeKey: "eduCat1Badge" } ] },
  { id: "eduTab2", titleKey: "eduCat2Title", hue: "rose", cards: [
    { id: "c2_t1", badgeKey: "eduCat2Badge" }, { id: "c2_t2", badgeKey: "eduCat2Badge2" },
    { id: "c2_t3", badgeKey: "eduCat2Badge3" } ] }
];

const EXTRA = {
  tr: {
    skipLink: "Ana içeriğe geç",
    menuLabel: "Menü",
    searchCardsLabel: "Kartlarda ara",
    themeLabel: "Temayı değiştir",
    langLabel: "Dili değiştir",
    profileLabel: "Kullanıcı menüsü",
    closeLabel: "Kapat",
    modeLabel: "Anlatım modu",
    heroTitle: "İmplantı üç boyutta, parça parça inceleyin",
    heroSubtitle: "Gövde geometrilerini, bağlantı tiplerini ve klinik sistemleri etkileşimli modeller üzerinde karşılaştırın. Her kavram hem hasta hem klinik diliyle anlatılır.",
    heroPartCrown: "Kron",
    heroPartAbutment: "Dayanak (abutment)",
    heroPartFixture: "İmplant gövdesi",
    heroStageCaption: "Tek diş implantı örneği. Sürükleyerek döndürün.",
    panel3dTitle: "3D diş ve implant inceleme alanı",
    simFullscreen: "Tam ekran",
    simExitFullscreen: "Tam ekrandan çık",
    simOpenNew: "Yeni sekmede aç",
    simLoading: "3D model yükleniyor",
    simSlow: "Model geç yükleniyor. Bağlantınızı kontrol edin ya da yeni sekmede açın.",
    view3dUnavailable: "3D görünüm bu cihazda başlatılamadı.",
    searchNoResult: "Eşleşen kart bulunamadı.",
    tabsLabel: "Kart kategorileri",
    cardsCount: "{n} kart",
    healthSectionTitle: "Sağlık ve diş durumunuz",
    healthBannerSub: "Birkaç bilgiyi bu tarayıcıya kaydedin; kartları kendi durumunuzla ilişkilendiren genel notlar çıksın. Giriş yapmadan da kullanabilirsiniz.",
    consentLabel: "Sağlık bilgilerimin bu tarayıcıda yerel olarak saklanmasına açık rıza veriyorum.",
    consentRequired: "Kaydetmek için açık rıza kutusunu işaretleyin.",
    ageInvalid: "Yaş 1 ile 120 arasında olmalıdır.",
    healthSaved: "Bilgileriniz bu tarayıcıya kaydedildi.",
    insightsTitle: "Durumunuza göre genel notlar",
    insightsEmpty: "Bilgilerinizi kaydettiğinizde, ilgili kartlar ve genel notlar burada görünür.",
    insRelated: "İlgili kartlar",
    insAgeMinor: "18 yaşın altında çene gelişimi sürebildiği için implant genellikle büyüme tamamlanana kadar ertelenir; karar diş hekimi veya ortodontist değerlendirmesiyle verilir.",
    insAgeSenior: "İleri yaşta tek başına yaş bir engel değildir; kemik kalitesi, kullanılan ilaçlar ve genel sağlık durumu birlikte değerlendirilir.",
    insMissing12: "1–2 eksik diş için tek implant veya implant destekli köprü gibi seçenekler konuşulur.",
    insMissing3: "Birden fazla eksik dişte implant sayısı ve köprü ya da protez tasarımı kemik durumuna göre planlanır.",
    insMissingFull: "Tam dişsizlikte az sayıda implantla sabit ya da hareketli protez seçenekleri değerlendirilir; kemik hacmi belirleyicidir.",
    insSmoker: "Sigara yara iyileşmesini geciktirebilir ve komplikasyon riskini artırabilir. Bırakma veya azaltma konusunu hekiminizle konuşun.",
    insChronic: "Diyabet, kalp-damar hastalıkları, kan sulandırıcı ya da kemik ilaçları gibi durumlar cerrahi planlamayı etkileyebilir; hekiminize mutlaka bildirin.",
    insGeneral: "Bu notlar genel bilgidir. Kişisel tedavi planını muayene ve görüntülemeyle hekiminiz yapar.",
    profileSaved: "Profil güncellendi.",
    emailExists: "Bu e-posta adresi başka bir hesapta kayıtlı.",
    cryptoMissing: "Şifreyi değiştirmek için güvenli bağlantı (https) gerekir.",
    avatarInvalid: "Lütfen bir görsel dosyası seçin.",
    privTitle1: "Sağlık verileriniz",
    privBody1: "Yaş, eksik diş, kronik rahatsızlık ve sigara bilgisi yalnızca size genel notlar göstermek için ve <strong>açık rızanızla</strong> istenir. Veriler <strong>bu tarayıcının yerel hafızasında</strong> tutulur; bu sitenin bir sunucusuna gönderilmez, başkalarıyla paylaşılmaz. Yerel hafıza şifreli değildir: aynı cihazı ve tarayıcıyı kullanan biri verilere erişebilir. Ortak bilgisayarda işiniz bitince verilerinizi silin.",
    privTitle2: "Yapay zeka asistanı",
    privBody2: "Asistana yazdığınız sorular ve açık olan bölüm bilgisi, yanıt üretmek için yapay zeka hizmet sağlayıcısına iletilebilir. Sağlık profiliniz iletilmez. T.C. kimlik numarası, telefon veya adres yazmayın. Yanıtlar eğitim amaçlıdır; tanı veya tedavi önerisi değildir.",
    privTitle3: "Verilerinizi silme",
    privBody3: "Aşağıdaki düğmelerle sohbeti temizleyebilir, bu tarayıcıdaki sağlık bilgilerinizi ve varsa hesabınızı kalıcı olarak silebilirsiniz.",
    privCenterTitle: "Veri kontrol merkezi",
    privClearChat: "Asistan sohbetini temizle",
    privDeleteAccount: "Verilerimi ve hesabımı sil",
    confirmClearChat: "Asistanla olan sohbet silinecek. Devam edilsin mi?",
    confirmDelete: "Bu tarayıcıdaki sağlık bilgileriniz ve hesabınız kalıcı olarak silinecek. Devam edilsin mi?",
    chatCleared: "Sohbet temizlendi. Ne öğrenmek istersiniz?",
    aiWelcomeMsg: "Merhaba, ben bu platformdaki kartlara dayanarak yanıt veren bir yapay zeka asistanıyım. İmplantlar hakkında ne öğrenmek istersiniz?",
    aiAssistantTitle: "Asistan",
    aiDisclosure: "Yapay zeka destekli eğitim asistanı. Tanı veya tedavi önerisi vermez.",
    aiQuickLabel: "Örnek sorular",
    aiQuickSelected: "Seçili kartla ilgili sorular",
    aiFocusSynced: "3D sahne odaklandı:",
    aiLocalNote: "Çevrimiçi yapay zeka bağlı değil; yanıt platformdaki kartlardan derlendi.",
    aiNotFound: "Bu bilgi platformda yer almıyor. Soruyu farklı sözcüklerle deneyin ya da hekiminize danışın.",
    aiSafety: "Bu bilgi geneldir; karar için hekiminize danışın.",
    aiInputLabel: "Sorunuzu yazın",
    lblHealing: "İyileşme",
    lblPrice: "Maliyet",
    lblProtocol: "Protokol",
    lblTorque: "Tork",
    footerBrandNote: "Marka adları (ör. Straumann) yalnızca eğitim amaçlı örnek olarak anılır; bir ürünü önermez.",
    summarizeSection: "Bu bölümü özetle",
    aiSummarizeCardPrefix: "Anlat ve özetle:",
    noscript: "Bu sayfanın kartları ve 3D modeli için JavaScript gerekir."
  },
  en: {
    skipLink: "Skip to main content",
    menuLabel: "Menu",
    searchCardsLabel: "Search cards",
    themeLabel: "Toggle theme",
    langLabel: "Switch language",
    profileLabel: "User menu",
    closeLabel: "Close",
    modeLabel: "Explanation mode",
    heroTitle: "Take an implant apart in three dimensions",
    heroSubtitle: "Compare body geometries, connection types and clinical systems on interactive models. Every concept is explained in both patient and clinical language.",
    heroPartCrown: "Crown",
    heroPartAbutment: "Abutment",
    heroPartFixture: "Implant body",
    heroStageCaption: "Single-tooth implant example. Drag to rotate.",
    panel3dTitle: "3D tooth and implant inspection area",
    simFullscreen: "Full screen",
    simExitFullscreen: "Exit full screen",
    simOpenNew: "Open in new tab",
    simLoading: "Loading 3D model",
    simSlow: "The model is slow to load. Check your connection or open it in a new tab.",
    view3dUnavailable: "The 3D view could not start on this device.",
    searchNoResult: "No matching card found.",
    tabsLabel: "Card categories",
    cardsCount: "{n} cards",
    healthSectionTitle: "Health and dental status",
    healthBannerSub: "Save a few details in this browser to get general notes that connect the cards to your situation. No account needed.",
    consentLabel: "I explicitly consent to my health information being stored locally in this browser.",
    consentRequired: "Tick the consent box to save.",
    ageInvalid: "Age must be between 1 and 120.",
    healthSaved: "Your details were saved in this browser.",
    insightsTitle: "General notes for your situation",
    insightsEmpty: "Once you save your details, related cards and general notes appear here.",
    insRelated: "Related cards",
    insAgeMinor: "Under 18 the jaw may still be growing, so implants are usually postponed until growth is complete; a dentist or orthodontist decides.",
    insAgeSenior: "Age alone is not a barrier; bone quality, medications and general health are assessed together.",
    insMissing12: "For 1–2 missing teeth, options such as a single implant or an implant-supported bridge are discussed.",
    insMissing3: "With several missing teeth, the number of implants and the bridge or prosthesis design are planned around bone condition.",
    insMissingFull: "For complete edentulism, fixed or removable prostheses on a small number of implants are considered; bone volume is decisive.",
    insSmoker: "Smoking can delay wound healing and raise the risk of complications. Talk to your dentist about quitting or cutting down.",
    insChronic: "Conditions such as diabetes, cardiovascular disease, blood thinners or bone medications can affect surgical planning; always tell your dentist.",
    insGeneral: "These notes are general information. Your personal treatment plan is made by your dentist after examination and imaging.",
    profileSaved: "Profile updated.",
    emailExists: "This email address belongs to another account.",
    cryptoMissing: "Changing the password needs a secure connection (https).",
    avatarInvalid: "Please choose an image file.",
    privTitle1: "Your health data",
    privBody1: "Age, missing teeth, chronic condition and smoking details are requested only to show you general notes, and only with your <strong>explicit consent</strong>. They are kept in <strong>this browser's local storage</strong>; they are not sent to a server of this site or shared. Local storage is not encrypted: someone using the same device and browser could read it. On a shared computer, delete your data when you finish.",
    privTitle2: "AI assistant",
    privBody2: "Questions you type and the section you are viewing may be sent to the AI service provider to produce an answer. Your health profile is not sent. Do not enter ID numbers, phone numbers or addresses. Answers are educational, not a diagnosis or treatment advice.",
    privTitle3: "Deleting your data",
    privBody3: "Use the buttons below to clear the chat, or to permanently delete the health details in this browser and your account, if you have one.",
    privCenterTitle: "Data controls",
    privClearChat: "Clear assistant chat",
    privDeleteAccount: "Delete my data and account",
    confirmClearChat: "The chat with the assistant will be deleted. Continue?",
    confirmDelete: "Your health details in this browser and your account will be permanently deleted. Continue?",
    chatCleared: "Chat cleared. What would you like to learn?",
    aiWelcomeMsg: "Hello, I am an AI assistant that answers from the cards on this platform. What would you like to learn about implants?",
    aiAssistantTitle: "Assistant",
    aiDisclosure: "AI-supported educational assistant. It does not give diagnosis or treatment advice.",
    aiQuickLabel: "Example questions",
    aiQuickSelected: "Questions about the selected card",
    aiFocusSynced: "3D scene focused:",
    aiLocalNote: "The online AI is not connected; this answer was compiled from the platform cards.",
    aiNotFound: "This information is not on the platform. Try different wording or ask your dentist.",
    aiSafety: "This is general information; consult your dentist for decisions.",
    aiInputLabel: "Type your question",
    lblHealing: "Healing",
    lblPrice: "Cost",
    lblProtocol: "Protocol",
    lblTorque: "Torque",
    footerBrandNote: "Brand names (e.g. Straumann) appear only as educational examples and are not endorsements.",
    summarizeSection: "Summarize this section",
    aiSummarizeCardPrefix: "Explain and summarize:",
    noscript: "The cards and 3D model on this page need JavaScript."
  }
};
Object.keys(EXTRA).forEach((l) => Object.assign(LANG_TEXT[l], EXTRA[l]));

window.SITE_CONTENT = { LANG_TEXT, CARD_MODE_DETAILS, AI_TO_3D_MATCHERS, CARD_REGISTRY };
})();
