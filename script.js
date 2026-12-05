(function () {
    const LANG_TEXT = {
        tr: {
            pageTitle: "İmplant Bilgi Platformu",
            defaultUserName: "Kullanıcı Adı",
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
            heroCtaAi: "AI Asistana Sor",
            panel3dTitle: "3D Diş & İmplant İnceleme Alanı",
            panel3dSubtitle: "Modeli döndürmek, incelemek ve simülasyonu görmek için fare ile sürükleyin",
            pillLangSync: "TR/EN Senkron",
            pillInteractive: "İnteraktif 3D",
            pillCategories: "4 Klinik Kategori",

            atlasKicker: "KLİNİK EĞİTİM REHBERİ",
            eduModalTitle: "İmplant Eğitim Kartları",
            eduIntroNote: "Güncel 3D implant simülasyonundaki temel kavramlar, anatomik kategoriler, geometriler, bağlantı arayüzleri ve klinik sistemler için 3 boyutlu görsel destekli bilgilendirme kartlarıdır.",
            indicationLabel: "Kullanıldığı durum / hastalık:",
            view3dTag: "3D Klinik Görünüm",
            drag3dHint: "Döndürmek için sürükleyin",
            reset3dBtn: "Sıfırla",

            healthKicker: "KİŞİSELLEŞTİRİLMİŞ REHBERLİK",
            healthSectionTitle: "Sağlık & Diş Durumunuz",
            healthBannerSub: "Temel klinik parametrelerinizi yerel profilinize kaydederek eğitim içeriklerini kendi durumunuzla karşılaştırabilirsiniz.",
            footerDisclaimer: "Bu platformdaki 3D simülasyonlar ve klinik eğitim kartları yalnızca bilgilendirme ve akademik farkındalık amaçlıdır; profesyonel diş hekimliği muayenesi ve teşhisinin yerine geçmez.",
            clearChatBtn: "Sohbet Geçmişini Temizle",

            aiAssistantTitle: "Yapay Zeka Asistanı",
            aiFabLabel: "AI Diş Sağlığı Asistanı",
            aiWelcomeMsg: "Merhaba! Ben diş sağlığı yapay zeka asistanınızım. İmplantlar hakkında ne öğrenmek istersiniz?",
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

            eduCatBaseTitle: "0. Temel Kartlar (4 Kart)",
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

            eduCat0Title: "1. Anatomik & Yapısal Kategoriler (3 Kart)",
            eduCat0Badge: "2026 Standart",
            eduCat0Badge2: "CAD/CAM & Niş",
            eduCat0Badge3: "Greftsiz All-on-X",
            c0_t1: "1. Kemik İçi (Endosteal) Sistemler",
            c0_d1: "Çene kemiğinin alveolar kret bölgesi içine yerleştirilen standart ve modern implant sistemleridir; kemik hacminin genişlik, yükseklik ve yoğunluk açısından yeterli olduğu durumlarda birincil ve en yaygın rehabilitasyon seçeneğidir. Hem primer stabilitenin sağlanmasında hem de uzun dönem osseointegrasyon ve protetik yük aktarımında temel referans yaklaşım olarak kullanılır.",
            c0_u1: "Alveolar kemik genişliği ve yüksekliğinin yeterli olduğu tek diş eksiklikleri, kısmi dişsizlikler veya tam dişsizlik durumlarında değerlendirilir; komşu anatomik yapılara (sinüs, sinir kanalı, kökler) güvenli mesafe korunduğunda ve greft ihtiyacının sınırlı ya da planlanabilir olduğu vakalarda öncelikli olarak ele alınır.",
            c0_t2: "2. Çene Üstü & Özel Kafes Sistemler",
            c0_d2: "Standart endosteal implant yerleştirmenin anatomik olarak sınırlı veya yetersiz olduğu durumlarda kemik yüzeyini destekleyen, çerçeve veya hastaya özgü CAD/CAM kafes formunda tasarlanan ya da özel anatomik planlarla kurgulanan sistemlerdir. 3 boyutlu görüntüleme verilerine dayalı olarak çene kemiğinin dış kontürüne uyumlanacak şekilde planlanır ve seçilmiş vakalarda kemik içi yerleşime alternatif ya da tamamlayıcı bir çözüm sunar.",
            c0_u2: "İleri düzey alveolar kemik erimesi, travma sonrası doku kaybı veya rekonstrüksiyon gerektiren seçilmiş vakalarda, standart implantasyonun tek başına yeterli destek sunamadığı durumlarda multidisipliner klinik değerlendirme altında düşünülebilir.",
            c0_t3: "3. Maksiller & Ekstra-Alveoler Sistemler",
            c0_d3: "Üst çenenin arka bölgesinde ileri kemik kaybı, kret rezorpsiyonu veya maksiller sinüs pnömatizasyonu bulunan olgularda, yalnızca standart alveolar kret kemiğine dayanmak yerine alternatif anatomik ankraj bölgelerini (örneğin ekstra-alveolar kemik koridorları veya açılı/uzun implant stratejileri) hedefleyen yaklaşımlardır. Çoklu implant destekli tam ark protez planlamalarında, greftleme ihtiyacını azaltmak veya kaçınmak amacıyla biyomekanik ve anatomik denge gözetilerek kurgulanır.",
            c0_u3: "Şiddetli maksiller kemik kaybı ve sinüs yakınlığı içeren yaygın veya tam dişsizlik durumlarında, özellikle ileri sinüs yükseltme/greft işlemlerine alternatif olarak değerlendirilen uygun vakalarda klinik planlama kapsamında ele alınır.",

            eduCat1Title: "2. 3D İmplant Geometrileri (5 Form)",
            eduCat1Badge: "3D Geometri",
            c1_t1: "Kök Formlu Konik (Tapered) İmplant",
            c1_d1: "Apikale doğru kademeli olarak daralan, doğal diş kökünü andıran konik gövde tasarımıdır; yerleştirme esnasında çevre kemikte sıkıştırma (kondensasyon) ve artan giriş torku oluşturmaya yardımcı olabilir. 3D planlamada apeks bölgesinin incelmesi, komşu kök uçlarına veya anatomik konturlara yaklaşırken manevra ve yerleşim açısından dikkatle incelenir.",
            c1_u1: "Komşu kök yakınsaması bulunan dar mesafelerde, çekim sonrası soketlere veya kret konturunun daraldığı bölgelerde primer stabilite hedefiyle planlanan vakalarda ele alınır.",
            c1_t2: "Paralel Duvarlı Silindirik İmplant",
            c1_d2: "Gövde çapı boyunca paralel duvar yapısına sahip klasik implant formudur; yerleştirme sırasında kemik dokuda kontrollü kesme ve dengeli ilerleme sağlayacak şekilde kurgulanır. Üç boyutlu simülasyonda implant aksı ve duvar kalınlığının üniform olması, özellikle yeterli kemik genişliği bulunan bölgelerde derinlik ve eksen kontrolünü netleştirir.",
            c1_u2: "Yeterli alveoler kret genişliğine sahip, paralel duvarlı yerleşimin anatomik sınırlarla çakışmadığı ve kademeli osteotomi/frezeleme protokollerinin uygulandığı vakalarda değerlendirilir.",
            c1_t3: "Hibrit Gövdeli (Silindirik Boyun + Konik Apeks)",
            c1_d3: "İmplant gövdesi üzerindeki yivlerin adımı, derinliği, genişliği ve profil açısı ile boyun/apeks geçişinin birleşimi cerrahi giriş torkunu, yükün çevre kemiğe aktarılma biçimini ve kemik-implant temas yüzeyini doğrudan etkiler. 3D simülasyonda geçiş formunun değişimi, farklı kemik yoğunluklarında (kortikal/trabeküler) mekanik tutunma ve stres dağılımı açısından değerlendirilir.",
            c1_u3: "Farklı kemik yoğunluklarına sahip çene bölgelerinde, yüksek primer stabilite veya kontrollü yük aktarımı amaçlanan standart ve özel implant tasarımlarında dikkate alınır.",
            c1_t4: "Trabeküler Gözenekli / Yivsiz (Press-Fit & Ceramic)",
            c1_d4: "İmplantın krestal kemik ve yumuşak doku ile temas eden üst/yüzey bölgesinin düz, pürüzlü, gözenekli, mikro-yivli veya daraltılmış/eğimli yapıda tasarlanmasıdır; marjinal kemik seviyesinin korunması ve yumuşak doku ataşmanı ile yakından ilişkilidir. 3D simülasyonda kretal kemik yüksekliği ve bukkal duvar kalınlığıyla birlikte değerlendirilerek estetik ve biyolojik profili anlamaya yardımcı olur.",
            c1_u4: "Marjinal kemik stabilitesinin ve dişeti kenarı estetiğinin ön planda olduğu ön bölge, ince kretli alanlar veya protetik platform geçişlerinin planlandığı durumlarda incelenir.",
            c1_t5: "Kısa (< 6 mm) ve Mini (< 3.0 mm) İmplantlar",
            c1_d5: "İmplantın en uç (apikal) kısmının yuvarlatılmış, konik, oluklu veya kendi kendine yiv açan (self-tapping) formda ve kompakt/ince boyutlarda tasarlanmasıdır; kemik içine giriş kolaylığını ve apikal bölgedeki doku etkileşimini belirler. 3D görünümlerde apikal ucun konumu, sinüs tabanı, nasal kavite veya sinir kanalına olan mesafenin sınır değerlerinde özellikle önem kazanır.",
            c1_u5: "Kritik anatomik yapılara yakın derinliklerde, dar osteotomilerde veya kontrollü ilerleme gerektiren cerrahi senaryolarda güvenli yerleşim sınırları içinde değerlendirilir.",

            eduCat2Title: "3. Parça Sayısı, Bağlantı Arayüzü ve Klinik Sistem (3 Kart)",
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
            heroCtaAi: "Ask AI Assistant",
            panel3dTitle: "3D Tooth & Implant Inspection Area",
            panel3dSubtitle: "Drag with your mouse to rotate, inspect the model, and view the simulation",
            pillLangSync: "TR/EN Synced",
            pillInteractive: "Interactive 3D",
            pillCategories: "4 Clinical Categories",

            atlasKicker: "CLINICAL EDUCATION GUIDE",
            eduModalTitle: "Implant Education Cards",
            eduIntroNote: "Informational cards with interactive 3D visualizations covering core concepts, anatomical categories, geometries, connection interfaces, and clinical systems.",
            indicationLabel: "Clinical indication / Condition:",
            view3dTag: "3D Clinical View",
            drag3dHint: "Drag to rotate",
            reset3dBtn: "Reset",

            healthKicker: "PERSONALIZED GUIDANCE",
            healthSectionTitle: "Health & Dental Status",
            healthBannerSub: "Save your baseline clinical parameters locally to compare educational modules with your personal profile.",
            footerDisclaimer: "The 3D simulations and clinical education cards on this platform are for informational and academic awareness purposes only and do not replace professional dental examination or diagnosis.",
            clearChatBtn: "Clear Chat History",

            aiAssistantTitle: "AI Assistant",
            aiFabLabel: "AI Dental Health Assistant",
            aiWelcomeMsg: "Hello! I am your dental health AI assistant. What would you like to learn about implants?",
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

            eduCatBaseTitle: "0. Core Cards (4 Cards)",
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

            eduCat0Title: "1. Anatomical & Structural Categories (3 Cards)",
            eduCat0Badge: "2026 Standard",
            eduCat0Badge2: "CAD/CAM & Niche",
            eduCat0Badge3: "Graftless All-on-X",
            c0_t1: "1. Endosteal Systems",
            c0_d1: "Standard and modern implant systems placed within the alveolar ridge of the jawbone, serving as the primary and most common rehabilitation option when bone width, height, and density are sufficient. They act as a core reference for achieving primary stability, long-term osseointegration, and prosthetic load transfer.",
            c0_u1: "Evaluated for single-tooth, partial, or full edentulism with adequate alveolar ridge width and height, and prioritized when safe clearances from adjacent structures (sinus, nerve canal, roots) are maintained and grafting needs are limited or plannable.",
            c0_t2: "2. Subperiosteal & Custom Cage Systems",
            c0_d2: "Frame or patient-specific CAD/CAM cage systems—or custom anatomical designs—that support the bone surface when standard endosteal placement is anatomically limited or insufficient. Planned from 3D imaging to conform to the external bone contour, they offer an alternative or adjunct to endosteal placement in selected cases.",
            c0_u2: "Considered under multidisciplinary clinical evaluation in selected cases of severe alveolar resorption, post-traumatic tissue loss, or reconstruction where standard implants alone cannot provide adequate support.",
            c0_t3: "3. Maxillary & Extra-Alveolar Systems",
            c0_d3: "Approaches targeting alternative anatomical anchorage sites—such as extra-alveolar bone corridors or tilted/longer implant strategies—rather than relying solely on the posterior maxillary alveolar ridge in cases of advanced bone loss, ridge resorption, or sinus pneumatization. Designed for multi-implant full-arch prostheses to reduce or avoid grafting while balancing biomechanics and anatomy.",
            c0_u3: "Addressed in clinical planning for extensive or complete maxillary edentulism with severe bone loss and sinus proximity, particularly in suitable cases evaluated as an alternative to extensive sinus augmentation/grafting.",

            eduCat1Title: "2. 3D Implant Geometries (5 Shapes)",
            eduCat1Badge: "3D Geometry",
            c1_t1: "Tapered (Root-Form) Implant",
            c1_d1: "A root-like body design tapering gradually toward the apex, which can help create local bone condensation and higher insertion torque during placement. In 3D planning, apical narrowing is examined closely for clearance and positioning near adjacent root apices or anatomical contours.",
            c1_u1: "Considered in cases targeting primary stability in narrow spaces with root convergence, post-extraction sockets, or regions where ridge contour narrows.",
            c1_t2: "Parallel-Walled Cylindrical Implant",
            c1_d2: "A classic implant profile with parallel walls along the body diameter, engineered for controlled cutting and balanced advancement in bone. In 3D simulation, uniform wall thickness and axial alignment clarify depth and axis control, especially where ridge width is sufficient.",
            c1_u2: "Evaluated in cases with sufficient alveolar ridge width where parallel-walled placement does not conflict with anatomical boundaries and step-by-step osteotomy/drilling protocols are used.",
            c1_t3: "Hybrid Body (Cylindrical Neck + Tapered Apex)",
            c1_d3: "Combines thread pitch, depth, width, and profile angle with a cylindrical-neck to tapered-apex transition, directly influencing insertion torque, load transfer, and bone-to-implant contact. Evaluated in 3D for mechanical engagement and stress distribution across cortical and trabecular bone.",
            c1_u3: "Accounted for in standard and specialized implant designs aimed at achieving primary stability or controlled load transfer across jaw regions with varying bone densities.",
            c1_t4: "Trabecular Porous / Threadless (Press-Fit & Ceramic)",
            c1_d4: "Features smooth, rough, porous, microthreaded, or beveled upper/surface profiles contacting crestal bone and soft tissue, supporting marginal bone stability and soft-tissue attachment. Evaluated in 3D alongside crestal height and buccal wall thickness.",
            c1_u4: "Examined in anterior zones where marginal bone stability and gingival margin esthetics are prioritized, in thin ridges, or when planning prosthetic platform transitions.",
            c1_t5: "Short (< 6 mm) and Mini (< 3.0 mm) Implants",
            c1_d5: "Compact and narrow apical/body designs—such as rounded, tapered, fluted, or self-tapping tips—determining ease of entry and apical tissue interaction near threshold distances to the sinus floor, nasal cavity, or nerve canal.",
            c1_u5: "Evaluated within safe placement limits at depths near critical anatomical structures, in narrow osteotomies, or in surgical scenarios requiring controlled advancement.",

            eduCat2Title: "3. Parts, Connection Interface & Clinical System (3 Cards)",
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

    const QUICK_QUESTIONS = {
        tr: [
            "İmplant bileşenleri nelerdir?",
            "Kök formlu konik implant hangi durumlarda kullanılır?",
            "Sinüs yakınlığında nelere dikkat edilir?"
        ],
        en: [
            "What are the main implant components?",
            "When is a tapered root-form implant used?",
            "What should be checked near the maxillary sinus?"
        ]
    };

    // --------------------------------------------------------
    // --- DİL SENKRONİZASYONU (SİTE <-> 3D İNCELEME ALANI) ---
    // --------------------------------------------------------
    const SIM_BASE_URL = "https://implant-wise-ai-dental-platform.vercel.app/";

    function syncSimIframeLanguage(lang) {
        const activeLang = lang === "en" ? "en" : "tr";
        const iframe = document.getElementById("implantSimIframe");
        if (!iframe) return;

        // 1. URL parametresi üzerinden senkronizasyon
        const targetUrl = `${SIM_BASE_URL}?lang=${activeLang}`;
        if (iframe.getAttribute("data-synced-lang") !== activeLang) {
            iframe.setAttribute("data-synced-lang", activeLang);
            if (iframe.src !== targetUrl) {
                iframe.src = targetUrl;
            }
        }

        // 2. postMessage üzerinden anlık senkronizasyon
        const postPayload = () => {
            if (!iframe.contentWindow) return;
            const messages = [
                { type: "SET_LANGUAGE", lang: activeLang, language: activeLang },
                { type: "LANGUAGE_CHANGE", lang: activeLang, language: activeLang },
                { lang: activeLang, language: activeLang }
            ];
            messages.forEach((msg) => {
                try {
                    iframe.contentWindow.postMessage(msg, "*");
                } catch (_) {}
            });
        };

        postPayload();
        iframe.onload = postPayload;
    }

    // 3D İnceleme Alanı içinden gelen dil değişimi mesajlarını dinle
    window.addEventListener("message", (event) => {
        if (!event.origin.includes("implant-wise-ai-dental-platform.vercel.app")) return;
        const data = event.data;
        if (!data || typeof data !== "object") return;
        const incoming = (data.lang || data.language || "").toString().toLowerCase();
        if (incoming === "tr" || incoming === "en") {
            const current = localStorage.getItem("siteLang") || "tr";
            if (current !== incoming) {
                paintLanguage(incoming, true);
            }
        }
    });

    // --------------------------------------------------------
    // --- EĞİTİM KARTLARI 3D MODEL MOTORU (THREE.JS) ---
    // --------------------------------------------------------
    const Card3DViewer = (function () {
        let renderer = null;
        let scene = null;
        let camera = null;
        let modelGroup = null;
        let animId = null;
        let resizeObserver = null;
        let isDragging = false;
        let autoRotate = true;
        let prevX = 0;
        let prevY = 0;
        let rotX = 0.22;
        let rotY = -0.45;
        let zoomDist = 5.4;

        function cleanup() {
            if (animId) {
                cancelAnimationFrame(animId);
                animId = null;
            }
            if (resizeObserver) {
                resizeObserver.disconnect();
                resizeObserver = null;
            }
            if (renderer) {
                renderer.dispose();
                renderer = null;
            }
            scene = null;
            camera = null;
            modelGroup = null;
        }

        function createMaterials() {
            return {
                titanium: new THREE.MeshStandardMaterial({
                    color: 0xb8c4d0,
                    metalness: 0.78,
                    roughness: 0.26
                }),
                roxolid: new THREE.MeshStandardMaterial({
                    color: 0xd0dae5,
                    metalness: 0.85,
                    roughness: 0.2
                }),
                goldHex: new THREE.MeshStandardMaterial({
                    color: 0xf59e0b,
                    metalness: 0.75,
                    roughness: 0.28
                }),
                tealAccent: new THREE.MeshStandardMaterial({
                    color: 0x14b8a6,
                    metalness: 0.35,
                    roughness: 0.35,
                    emissive: 0x0f766e,
                    emissiveIntensity: 0.22
                }),
                crown: new THREE.MeshStandardMaterial({
                    color: 0xf8fafc,
                    metalness: 0.05,
                    roughness: 0.22
                }),
                corticalBone: new THREE.MeshStandardMaterial({
                    color: 0xd6b48a,
                    roughness: 0.65,
                    transparent: true,
                    opacity: 0.45
                }),
                trabecularBone: new THREE.MeshStandardMaterial({
                    color: 0xb07d56,
                    roughness: 0.8,
                    transparent: true,
                    opacity: 0.32
                }),
                gingiva: new THREE.MeshStandardMaterial({
                    color: 0xe87996,
                    roughness: 0.55,
                    transparent: true,
                    opacity: 0.52
                }),
                sinusBlue: new THREE.MeshStandardMaterial({
                    color: 0x38bdf8,
                    roughness: 0.3,
                    transparent: true,
                    opacity: 0.48
                }),
                nerveAmber: new THREE.MeshStandardMaterial({
                    color: 0xfbbf24,
                    emissive: 0xd97706,
                    emissiveIntensity: 0.35,
                    roughness: 0.35
                })
            };
        }

        function buildThreadedFixture(mats, opts = {}) {
            const group = new THREE.Group();
            const topR = opts.topR ?? 0.36;
            const botR = opts.botR ?? 0.24;
            const height = opts.height ?? 1.85;
            const threads = opts.threads ?? 10;
            const mat = opts.mat || mats.titanium;

            const coreGeo = new THREE.CylinderGeometry(topR * 0.86, botR * 0.82, height, 32);
            const core = new THREE.Mesh(coreGeo, mat);
            group.add(core);

            // Collar
            const collarGeo = new THREE.CylinderGeometry(topR * 1.03, topR * 0.96, 0.22, 32);
            const collar = new THREE.Mesh(collarGeo, opts.collarMat || mat);
            collar.position.y = height / 2 + 0.08;
            group.add(collar);

            // Helical / stacked precision threads
            if (!opts.threadless) {
                for (let i = 0; i < threads; i++) {
                    const t = i / (threads - 1);
                    const y = (height / 2 - 0.18) - t * (height - 0.34);
                    const r = topR + (botR - topR) * t;
                    const ringGeo = new THREE.TorusGeometry(r, 0.036, 12, 36);
                    const ring = new THREE.Mesh(ringGeo, mat);
                    ring.rotation.x = Math.PI / 2 + 0.08;
                    ring.position.y = y;
                    group.add(ring);
                }
            } else {
                // Trabecular porous band
                const porousGeo = new THREE.CylinderGeometry(topR * 0.96, botR * 0.94, height * 0.55, 24, 6, true);
                const porousWire = new THREE.Mesh(
                    porousGeo,
                    new THREE.MeshBasicMaterial({ color: 0x2dd4bf, wireframe: true })
                );
                porousWire.position.y = -0.05;
                group.add(porousWire);
            }

            // Rounded apex
            const apexGeo = new THREE.SphereGeometry(botR * 0.82, 24, 16);
            const apex = new THREE.Mesh(apexGeo, mat);
            apex.position.y = -height / 2;
            group.add(apex);

            return group;
        }

        function buildAbutment(mats, matOverride) {
            const g = new THREE.Group();
            const base = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.2, 0.22, 24), mats.goldHex);
            base.position.y = -0.18;
            const post = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 0.55, 28), matOverride || mats.titanium);
            post.position.y = 0.18;
            g.add(base, post);
            return g;
        }

        function buildCrown(mats) {
            const g = new THREE.Group();
            const body = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.44, 0.72, 28), mats.crown);
            const top = new THREE.Mesh(new THREE.SphereGeometry(0.54, 28, 18), mats.crown);
            top.scale.set(1, 0.42, 0.9);
            top.position.y = 0.32;
            g.add(body, top);
            return g;
        }

        function buildBoneBlock(mats, width = 2.6, height = 1.9, depth = 1.5) {
            const g = new THREE.Group();
            const bone = new THREE.Mesh(new THREE.BoxGeometry(width, height, depth), mats.corticalBone);
            bone.position.y = -0.25;
            const gum = new THREE.Mesh(new THREE.BoxGeometry(width + 0.04, 0.34, depth + 0.04), mats.gingiva);
            gum.position.y = height / 2 - 0.08;
            const wire = new THREE.LineSegments(
                new THREE.EdgesGeometry(new THREE.BoxGeometry(width, height, depth)),
                new THREE.LineBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.35 })
            );
            wire.position.y = -0.25;
            g.add(bone, gum, wire);
            return g;
        }

        function buildSceneForModel(modelId) {
            const mats = createMaterials();
            const root = new THREE.Group();

            switch (modelId) {
                case "b_t1": {
                    // 1. İmplant Bileşenleri (Exploded 3-layer stack)
                    const fixture = buildThreadedFixture(mats, { height: 1.5 });
                    fixture.position.y = -0.95;
                    const abutment = buildAbutment(mats);
                    abutment.position.y = 0.25;
                    const crown = buildCrown(mats);
                    crown.position.y = 1.15;
                    root.add(fixture, abutment, crown);
                    break;
                }
                case "b_t2": {
                    // 2. Kemik Hacmi ve Kalitesi (D1-D4)
                    const bone = buildBoneBlock(mats, 2.8, 1.9, 1.6);
                    const innerGrid = new THREE.Mesh(
                        new THREE.BoxGeometry(2.4, 1.5, 1.2),
                        new THREE.MeshBasicMaterial({ color: 0xd97706, wireframe: true, transparent: true, opacity: 0.25 })
                    );
                    innerGrid.position.y = -0.25;
                    const fixture = buildThreadedFixture(mats, { height: 1.55 });
                    fixture.position.y = -0.15;
                    const crown = buildCrown(mats);
                    crown.position.y = 1.12;
                    root.add(bone, innerGrid, fixture, crown);
                    break;
                }
                case "b_t3": {
                    // 3. Kritik Anatomik Yapılar (Sinüs & Sinir Kanalı)
                    const bone = buildBoneBlock(mats, 3.0, 2.1, 1.5);
                    const sinus = new THREE.Mesh(new THREE.SphereGeometry(0.68, 24, 18), mats.sinusBlue);
                    sinus.position.set(0.75, 0.45, 0);
                    const nerve = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 3.2, 18), mats.nerveAmber);
                    nerve.rotation.z = Math.PI / 2;
                    nerve.position.set(0, -0.92, 0.1);
                    const fixture = buildThreadedFixture(mats, { height: 1.35, topR: 0.34, botR: 0.22 });
                    fixture.position.set(-0.35, 0.05, 0);
                    // Safety clearance ring
                    const safetyRing = new THREE.Mesh(
                        new THREE.TorusGeometry(0.46, 0.025, 12, 32),
                        mats.tealAccent
                    );
                    safetyRing.rotation.x = Math.PI / 2;
                    safetyRing.position.set(-0.35, -0.68, 0);
                    root.add(bone, sinus, nerve, fixture, safetyRing);
                    break;
                }
                case "b_t4": {
                    // 4. Osseointegrasyon & Stabilite
                    const fixture = buildThreadedFixture(mats, { height: 1.85 });
                    for (let i = 0; i < 6; i++) {
                        const halo = new THREE.Mesh(
                            new THREE.TorusGeometry(0.45 - i * 0.02, 0.022, 10, 32),
                            mats.tealAccent
                        );
                        halo.rotation.x = Math.PI / 2;
                        halo.position.y = 0.55 - i * 0.24;
                        root.add(halo);
                    }
                    root.add(fixture);
                    break;
                }
                case "c0_t1": {
                    // Kemik İçi (Endosteal) Sistemler
                    const bone = buildBoneBlock(mats, 2.6, 1.95, 1.5);
                    const fixture = buildThreadedFixture(mats, { height: 1.65 });
                    fixture.position.y = -0.15;
                    const crown = buildCrown(mats);
                    crown.position.y = 1.15;
                    root.add(bone, fixture, crown);
                    break;
                }
                case "c0_t2": {
                    // Çene Üstü & Özel Kafes Sistemler (Subperiosteal CAD/CAM Cage)
                    const resorbedRidge = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.75, 0.95, 2.8, 24, 1, false, 0, Math.PI),
                        mats.corticalBone
                    );
                    resorbedRidge.rotation.z = Math.PI / 2;
                    resorbedRidge.rotation.y = Math.PI / 2;
                    resorbedRidge.position.y = -0.55;

                    const cageArch = new THREE.Mesh(
                        new THREE.TorusGeometry(0.86, 0.055, 12, 32, Math.PI),
                        mats.roxolid
                    );
                    cageArch.position.set(0, -0.52, -0.55);
                    const cageArch2 = cageArch.clone();
                    cageArch2.position.z = 0.55;

                    const strap = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.06, 1.45), mats.roxolid);
                    strap.position.set(0, 0.34, 0);

                    const post1 = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.18, 0.65, 20), mats.tealAccent);
                    post1.position.set(0, 0.65, -0.45);
                    const post2 = post1.clone();
                    post2.position.set(0, 0.65, 0.45);

                    root.add(resorbedRidge, cageArch, cageArch2, strap, post1, post2);
                    break;
                }
                case "c0_t3": {
                    // Maksiller & Ekstra-Alveoler Sistemler (Tilted / Zygomatic All-on-X)
                    const maxilla = buildBoneBlock(mats, 3.3, 1.6, 1.5);
                    const sinusL = new THREE.Mesh(new THREE.SphereGeometry(0.55, 20, 16), mats.sinusBlue);
                    sinusL.position.set(-0.55, 0.15, 0);
                    const sinusR = sinusL.clone();
                    sinusR.position.set(0.55, 0.15, 0);

                    const imp1 = buildThreadedFixture(mats, { height: 2.15, topR: 0.24, botR: 0.16 });
                    imp1.rotation.z = 0.48;
                    imp1.position.set(-1.05, 0.05, 0);

                    const imp2 = buildThreadedFixture(mats, { height: 1.55, topR: 0.24, botR: 0.16 });
                    imp2.position.set(-0.28, -0.1, 0);

                    const imp3 = buildThreadedFixture(mats, { height: 1.55, topR: 0.24, botR: 0.16 });
                    imp3.position.set(0.28, -0.1, 0);

                    const imp4 = buildThreadedFixture(mats, { height: 2.15, topR: 0.24, botR: 0.16 });
                    imp4.rotation.z = -0.48;
                    imp4.position.set(1.05, 0.05, 0);

                    const bar = new THREE.Mesh(new THREE.BoxGeometry(2.7, 0.22, 0.34), mats.crown);
                    bar.position.y = 0.92;

                    root.add(maxilla, sinusL, sinusR, imp1, imp2, imp3, imp4, bar);
                    break;
                }
                case "c1_t1": {
                    // Kök Formlu Konik (Tapered) İmplant
                    const tapered = buildThreadedFixture(mats, {
                        topR: 0.48,
                        botR: 0.17,
                        height: 2.1,
                        threads: 12,
                        collarMat: mats.tealAccent
                    });
                    root.add(tapered);
                    break;
                }
                case "c1_t2": {
                    // Paralel Duvarlı Silindirik İmplant
                    const cyl = buildThreadedFixture(mats, {
                        topR: 0.38,
                        botR: 0.38,
                        height: 2.1,
                        threads: 12,
                        collarMat: mats.tealAccent
                    });
                    root.add(cyl);
                    break;
                }
                case "c1_t3": {
                    // Hibrit Gövdeli (Silindirik Boyun + Konik Apeks)
                    const upper = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 0.95, 32), mats.tealAccent);
                    upper.position.y = 0.52;
                    const lower = buildThreadedFixture(mats, {
                        topR: 0.4,
                        botR: 0.18,
                        height: 1.25,
                        threads: 7
                    });
                    lower.position.y = -0.48;
                    root.add(upper, lower);
                    break;
                }
                case "c1_t4": {
                    // Trabeküler Gözenekli / Yivsiz (Press-Fit & Ceramic)
                    const ceramic = buildThreadedFixture(mats, {
                        topR: 0.38,
                        botR: 0.28,
                        height: 2.0,
                        threadless: true,
                        mat: mats.crown,
                        collarMat: mats.tealAccent
                    });
                    root.add(ceramic);
                    break;
                }
                case "c1_t5": {
                    // Kısa (< 6 mm) ve Mini (< 3.0 mm) İmplantlar
                    const shortImp = buildThreadedFixture(mats, {
                        topR: 0.48,
                        botR: 0.42,
                        height: 0.95,
                        threads: 5,
                        collarMat: mats.tealAccent
                    });
                    shortImp.position.set(-0.75, -0.35, 0);

                    const miniImp = buildThreadedFixture(mats, {
                        topR: 0.2,
                        botR: 0.14,
                        height: 2.1,
                        threads: 12,
                        collarMat: mats.goldHex
                    });
                    miniImp.position.set(0.75, 0, 0);
                    root.add(shortImp, miniImp);
                    break;
                }
                case "c2_t1": {
                    // Tek Parça (Monoblok) ve İki Parçalı (Modüler)
                    const mono = buildThreadedFixture(mats, { height: 1.5, topR: 0.32, botR: 0.22 });
                    mono.position.set(-0.85, -0.35, 0);
                    const monoHead = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.3, 0.72, 24), mats.titanium);
                    monoHead.position.set(-0.85, 0.78, 0);

                    const modFix = buildThreadedFixture(mats, { height: 1.5, topR: 0.34, botR: 0.22 });
                    modFix.position.set(0.85, -0.45, 0);
                    const modAbut = buildAbutment(mats, mats.tealAccent);
                    modAbut.position.set(0.85, 0.72, 0);

                    root.add(mono, monoHead, modFix, modAbut);
                    break;
                }
                case "c2_t2": {
                    // Internal Hex, External Hex ve Morse Taper
                    const collar = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.62, 0.56, 1.15, 36, 1, true),
                        mats.titanium
                    );
                    collar.position.y = -0.35;
                    const innerSeat = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.32, 0.5, 0.85, 32),
                        mats.tealAccent
                    );
                    innerSeat.position.y = -0.22;
                    const hexBolt = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.28, 0.28, 0.65, 6),
                        mats.goldHex
                    );
                    hexBolt.position.y = 0.65;
                    root.add(collar, innerSeat, hexBolt);
                    break;
                }
                case "c2_t3":
                default: {
                    // Straumann BLX / BLT Roxolid SLActive
                    const slactive = buildThreadedFixture(mats, {
                        topR: 0.42,
                        botR: 0.2,
                        height: 1.95,
                        threads: 11,
                        mat: mats.roxolid,
                        collarMat: mats.tealAccent
                    });
                    slactive.position.y = -0.25;
                    const abut = buildAbutment(mats, mats.roxolid);
                    abut.position.y = 0.92;
                    root.add(slactive, abut);
                    break;
                }
            }

            return root;
        }

        function mount(container, modelId, lang) {
            cleanup();
            if (!container) return;

            const activeLang = lang === "en" ? "en" : "tr";
            const dict = LANG_TEXT[activeLang] || LANG_TEXT.tr;

            container.innerHTML = `
                <div class="stage-3d-overlay-top">
                    <span class="stage-3d-tag"><i class="fa-solid fa-cube"></i> ${dict.view3dTag}</span>
                    <div class="stage-3d-controls">
                        <button type="button" class="stage-ctrl-btn" data-action="reset">
                            <i class="fa-solid fa-rotate-left"></i> ${dict.reset3dBtn}
                        </button>
                    </div>
                </div>
                <span class="stage-3d-hint"><i class="fa-solid fa-arrows-rotate"></i> ${dict.drag3dHint}</span>
            `;

            if (typeof THREE === "undefined") {
                return;
            }

            try {
                const width = container.clientWidth || 560;
                const height = container.clientHeight || 285;

                scene = new THREE.Scene();
                camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
                camera.position.set(0, 0.25, zoomDist);

                renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
                renderer.setSize(width, height);
                renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
                container.appendChild(renderer.domElement);

                // Lighting
                const ambient = new THREE.AmbientLight(0xffffff, 0.72);
                const keyLight = new THREE.DirectionalLight(0xffffff, 1.05);
                keyLight.position.set(4, 6, 5);
                const rimLight = new THREE.DirectionalLight(0x2dd4bf, 0.65);
                rimLight.position.set(-4, -2, -4);
                scene.add(ambient, keyLight, rimLight);

                // Subtle reference grid
                const grid = new THREE.GridHelper(4.4, 12, 0x1e3a5f, 0x132540);
                grid.position.y = -1.45;
                scene.add(grid);

                modelGroup = buildSceneForModel(modelId);
                scene.add(modelGroup);

                rotX = 0.22;
                rotY = -0.45;
                zoomDist = 5.4;
                autoRotate = true;

                const onPointerDown = (e) => {
                    isDragging = true;
                    autoRotate = false;
                    prevX = e.clientX;
                    prevY = e.clientY;
                };
                const onPointerMove = (e) => {
                    if (!isDragging) return;
                    const dx = e.clientX - prevX;
                    const dy = e.clientY - prevY;
                    prevX = e.clientX;
                    prevY = e.clientY;
                    rotY += dx * 0.012;
                    rotX = Math.max(-1.1, Math.min(1.1, rotX + dy * 0.01));
                };
                const onPointerUp = () => {
                    isDragging = false;
                };

                container.addEventListener("pointerdown", onPointerDown);
                window.addEventListener("pointermove", onPointerMove);
                window.addEventListener("pointerup", onPointerUp);

                container.addEventListener("wheel", (e) => {
                    e.preventDefault();
                    zoomDist = Math.max(3.3, Math.min(8.2, zoomDist + e.deltaY * 0.004));
                    if (camera) camera.position.z = zoomDist;
                }, { passive: false });

                const resetBtn = container.querySelector('[data-action="reset"]');
                resetBtn?.addEventListener("click", (e) => {
                    e.stopPropagation();
                    rotX = 0.22;
                    rotY = -0.45;
                    zoomDist = 5.4;
                    autoRotate = true;
                    if (camera) camera.position.z = zoomDist;
                });

                resizeObserver = new ResizeObserver(() => {
                    if (!renderer || !camera || !container) return;
                    const w = container.clientWidth;
                    const h = container.clientHeight;
                    if (w > 0 && h > 0) {
                        camera.aspect = w / h;
                        camera.updateProjectionMatrix();
                        renderer.setSize(w, h);
                    }
                });
                resizeObserver.observe(container);

                const animate = () => {
                    animId = requestAnimationFrame(animate);
                    if (autoRotate && !isDragging) {
                        rotY += 0.006;
                    }
                    if (modelGroup) {
                        modelGroup.rotation.x = rotX;
                        modelGroup.rotation.y = rotY;
                    }
                    if (renderer && scene && camera) {
                        renderer.render(scene, camera);
                    }
                };
                animate();
            } catch (err) {
                console.warn("3D Viewer fallback:", err);
            }
        }

        return { mount, cleanup };
    })();

    // --------------------------------------------------------
    // --- KULLANICI PROFİLİ & YEREL DEPOLAMA ---
    // --------------------------------------------------------
    if (!localStorage.getItem("active_user")) {
        localStorage.setItem("active_user", JSON.stringify({
            name: "Kurucu (Geliştirici)",
            email: "kurucu@sistem.com",
            password: "dev",
            role: "Sistem Yöneticisi",
            avatar: "",
            age: "",
            missingTeeth: "Belirtilmedi",
            chronicDisease: "Belirtilmedi",
            smoking: "Belirtilmedi"
        }));
    }

    function syncUserHeaderAndHealth() {
        const activeUser = JSON.parse(localStorage.getItem("active_user"));
        if (!activeUser) return;

        const dropName = document.getElementById("dropdownUserName");
        const dropEmail = document.getElementById("dropdownUserEmail");
        if (dropName && activeUser.name) dropName.textContent = activeUser.name;
        if (dropEmail && activeUser.email) dropEmail.textContent = activeUser.email;

        const headerAvatar = document.getElementById("headerUserAvatar");
        const headerIcon = document.getElementById("headerUserIcon");
        if (headerAvatar && headerIcon) {
            if (activeUser.avatar) {
                headerAvatar.src = activeUser.avatar;
                headerAvatar.style.display = "block";
                headerIcon.style.display = "none";
            } else {
                headerAvatar.style.display = "none";
                headerIcon.style.display = "inline-block";
            }
        }

        const inlineAge = document.getElementById("inlineAge");
        const inlineMissing = document.getElementById("inlineMissingTeeth");
        const inlineChronicSel = document.getElementById("inlineChronicSelect");
        const inlineChronicWrap = document.getElementById("inlineChronicDetailWrap");
        const inlineChronicDet = document.getElementById("inlineChronicDetail");
        const inlineSmoking = document.getElementById("inlineSmoking");

        if (inlineAge) inlineAge.value = activeUser.age || "";
        if (inlineMissing) inlineMissing.value = activeUser.missingTeeth || "Belirtilmedi";
        if (inlineSmoking) inlineSmoking.value = activeUser.smoking || "Belirtilmedi";

        const savedDisease = activeUser.chronicDisease || "Belirtilmedi";
        if (inlineChronicSel && inlineChronicWrap && inlineChronicDet) {
            if (savedDisease === "Yok" || savedDisease === "Belirtilmedi") {
                inlineChronicSel.value = savedDisease;
                inlineChronicWrap.style.display = "none";
                inlineChronicDet.value = "";
            } else {
                inlineChronicSel.value = "Var";
                inlineChronicWrap.style.display = "flex";
                inlineChronicDet.value = savedDisease;
            }
        }
    }

    // --- Tema & Profil Açılır Menüsü ---
    const themeToggleBtn = document.getElementById("themeToggleBtn");
    const themeIcon = document.getElementById("themeIcon");
    if (localStorage.getItem("siteTheme") === "dark") {
        document.body.classList.add("dark-mode");
        if (themeIcon) themeIcon.className = "fa-regular fa-sun";
    }
    if (themeToggleBtn) {
        themeToggleBtn.addEventListener("click", () => {
            const isDark = document.body.classList.toggle("dark-mode");
            localStorage.setItem("siteTheme", isDark ? "dark" : "light");
            if (themeIcon) themeIcon.className = isDark ? "fa-regular fa-sun" : "fa-regular fa-moon";
        });
    }

    const profileBtn = document.getElementById("profileBtn");
    const profileDropdown = document.getElementById("profileDropdown");
    if (profileBtn && profileDropdown) {
        profileBtn.addEventListener("click", () => profileDropdown.classList.toggle("active"));
        document.addEventListener("click", (e) => {
            if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
                profileDropdown.classList.remove("active");
            }
        });
    }

    // --- Sayfa İçi Sağlık Formu Kaydı ---
    const inlineChronicSelect = document.getElementById("inlineChronicSelect");
    const inlineChronicDetailWrap = document.getElementById("inlineChronicDetailWrap");
    if (inlineChronicSelect && inlineChronicDetailWrap) {
        inlineChronicSelect.addEventListener("change", function () {
            inlineChronicDetailWrap.style.display = this.value === "Var" ? "flex" : "none";
        });
    }

    const inlineHealthForm = document.getElementById("inlineHealthForm");
    if (inlineHealthForm) {
        inlineHealthForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const activeUser = JSON.parse(localStorage.getItem("active_user")) || {};
            let users = JSON.parse(localStorage.getItem("app_users")) || [];

            activeUser.age = document.getElementById("inlineAge").value;
            activeUser.missingTeeth = document.getElementById("inlineMissingTeeth").value;
            activeUser.smoking = document.getElementById("inlineSmoking").value;
            const cSel = document.getElementById("inlineChronicSelect").value;
            activeUser.chronicDisease = cSel === "Var"
                ? document.getElementById("inlineChronicDetail").value
                : cSel;

            localStorage.setItem("active_user", JSON.stringify(activeUser));
            const idx = users.findIndex((u) => u.email === activeUser.email);
            if (idx !== -1) {
                users[idx] = activeUser;
                localStorage.setItem("app_users", JSON.stringify(users));
            }
            const isEn = (localStorage.getItem("siteLang") || "tr") === "en";
            alert(isEn ? "Your health & dental status has been saved!" : "Sağlık ve diş durumunuz başarıyla kaydedildi!");
        });
    }

    // --- Tam Profil Modalı ---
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
        if (!activeUser) return;

        document.getElementById("updateName").value = activeUser.name || "";
        document.getElementById("updateEmail").value = activeUser.email || "";
        document.getElementById("updateRole").value = activeUser.role || "";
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
            chronicGrp.style.display = "flex";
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

        if (profileModal) profileModal.classList.add("active");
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

    const chronicSelect = document.getElementById("updateChronicDiseaseSelect");
    const chronicDetailGroup = document.getElementById("chronicDiseaseDetailGroup");
    if (chronicSelect && chronicDetailGroup) {
        chronicSelect.addEventListener("change", function () {
            chronicDetailGroup.style.display = this.value === "Var" ? "flex" : "none";
        });
    }

    if (avatarUpload) {
        avatarUpload.addEventListener("change", function (e) {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function (event) {
                uploadedAvatarBase64 = event.target.result;
                profileAvatarImg.src = uploadedAvatarBase64;
                profileAvatarImg.style.display = "block";
                defaultAvatarIcon.style.display = "none";
            };
            reader.readAsDataURL(file);
        });
    }

    if (profileUpdateForm) {
        profileUpdateForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const activeUser = JSON.parse(localStorage.getItem("active_user"));
            let users = JSON.parse(localStorage.getItem("app_users")) || [];

            activeUser.name = document.getElementById("updateName").value;
            activeUser.email = document.getElementById("updateEmail").value;
            const newPassword = document.getElementById("updatePassword").value;
            if (newPassword.trim() !== "") activeUser.password = newPassword;
            if (uploadedAvatarBase64 !== "") activeUser.avatar = uploadedAvatarBase64;
            activeUser.age = document.getElementById("updateAge").value;
            activeUser.missingTeeth = document.getElementById("updateMissingTeeth").value;
            activeUser.smoking = document.getElementById("updateSmoking").value;

            const selectedDisease = document.getElementById("updateChronicDiseaseSelect").value;
            activeUser.chronicDisease = selectedDisease === "Var"
                ? document.getElementById("updateChronicDiseaseDetail").value
                : selectedDisease;

            localStorage.setItem("active_user", JSON.stringify(activeUser));
            const userIndex = users.findIndex((u) => u.email === activeUser.email);
            if (userIndex !== -1) {
                users[userIndex] = activeUser;
                localStorage.setItem("app_users", JSON.stringify(users));
            }

            syncUserHeaderAndHealth();
            if (profileModal) profileModal.classList.remove("active");
            const isEn = (localStorage.getItem("siteLang") || "tr") === "en";
            alert(isEn ? "Profile updated successfully!" : "Profil bilgileriniz başarıyla güncellendi!");
        });
    }

    // --- Gizlilik & Çıkış ---
    const privacyModal = document.getElementById("privacyModal");
    const openPrivacyBtn = document.getElementById("openPrivacyBtn");
    const openPrivacyFromDropdown = document.getElementById("openPrivacyFromDropdown");
    const closePrivacyModal = document.getElementById("closePrivacyModal");
    const chatHistory = document.getElementById("chatHistory");

    function openPrivacy() {
        if (privacyModal) privacyModal.classList.add("active");
        if (profileDropdown) profileDropdown.classList.remove("active");
    }
    if (openPrivacyBtn) openPrivacyBtn.addEventListener("click", openPrivacy);
    if (openPrivacyFromDropdown) openPrivacyFromDropdown.addEventListener("click", openPrivacy);
    if (closePrivacyModal && privacyModal) {
        closePrivacyModal.addEventListener("click", () => privacyModal.classList.remove("active"));
    }

    window.addEventListener("click", (e) => {
        if (profileModal && e.target === profileModal) profileModal.classList.remove("active");
        if (privacyModal && e.target === privacyModal) privacyModal.classList.remove("active");
    });

    function clearChatAction() {
        const isEn = (localStorage.getItem("siteLang") || "tr") === "en";
        const msg = isEn
            ? "All AI chat history will be cleared. Are you sure?"
            : "Yapay zeka ile olan tüm sohbet geçmişiniz silinecek. Emin misiniz?";
        if (confirm(msg)) {
            if (chatHistory) {
                chatHistory.innerHTML = `<div class="message ai-message">${isEn ? "Chat history cleared. How can I help you?" : "Sohbet geçmişiniz güvenle temizlendi. Size nasıl yardımcı olabilirim?"}</div>`;
            }
        }
    }

    function deleteAccountAction() {
        const isEn = (localStorage.getItem("siteLang") || "tr") === "en";
        const msg = isEn
            ? "Your profile and local data will be permanently deleted. Are you sure?"
            : "Hesabınız ve tüm yerel verileriniz kalıcı olarak silinecek. Emin misiniz?";
        if (confirm(msg)) {
            localStorage.removeItem("active_user");
            localStorage.removeItem("app_users");
            window.location.href = "login.html";
        }
    }

    document.getElementById("clearChatHistoryBtn")?.addEventListener("click", clearChatAction);
    document.getElementById("footerClearChatBtn")?.addEventListener("click", clearChatAction);
    document.getElementById("deleteAccountBtn")?.addEventListener("click", deleteAccountAction);

    function handleLogout() {
        localStorage.removeItem("active_user");
        window.location.href = "login.html";
    }
    document.getElementById("logoutBtn")?.addEventListener("click", handleLogout);
    document.getElementById("dropdownLogoutBtn")?.addEventListener("click", handleLogout);

    // --------------------------------------------------------
    // --- YÜZEN YAPAY ZEKA ASİSTANI & GEMINI API (SİTE KISITLI) ---
    // --------------------------------------------------------
    const API_KEY = "AQ.Ab8RN6IpmCH712Z50o3noeEO2LYHidRqzjAcYl-7IvYqomGz1g";
    const API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent";
    const FALLBACK_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-lite:generateContent";

    const aiFabBtn = document.getElementById("aiFabBtn");
    const aiChatWindow = document.getElementById("aiChatWindow");
    const closeAiWindowBtn = document.getElementById("closeAiWindowBtn");
    const heroOpenAiBtn = document.getElementById("heroOpenAiBtn");
    const aiInput = document.getElementById("aiInput");
    const aiSendBtn = document.getElementById("aiSendBtn");

    function toggleAiChat(forceOpen) {
        if (!aiChatWindow) return;
        const nextState = typeof forceOpen === "boolean" ? forceOpen : !aiChatWindow.classList.contains("open");
        aiChatWindow.classList.toggle("open", nextState);
        aiChatWindow.setAttribute("aria-hidden", String(!nextState));
        if (nextState && aiInput) aiInput.focus();
    }

    aiFabBtn?.addEventListener("click", () => toggleAiChat());
    closeAiWindowBtn?.addEventListener("click", () => toggleAiChat(false));
    heroOpenAiBtn?.addEventListener("click", () => toggleAiChat(true));

    function renderQuickAiChips(lang) {
        const activeLang = lang === "en" ? "en" : "tr";
        const footer = document.querySelector(".ai-window-footer");
        const wrapper = document.querySelector(".ai-search-wrapper");
        if (!footer || !wrapper || !aiInput) return;

        let drawer = document.getElementById("aiQuickDrawer");
        if (!drawer) {
            drawer = document.createElement("div");
            drawer.id = "aiQuickDrawer";
            drawer.style.cssText = "margin-bottom: 8px; display: flex; flex-direction: column; gap: 6px;";

            const trigger = document.createElement("button");
            trigger.type = "button";
            trigger.style.cssText = "align-self: flex-start; border: 1px solid var(--border-color); background: var(--bg-subtle); color: var(--text-primary); border-radius: 999px; padding: 4px 10px; font-size: 11.5px; font-weight: 600; cursor: pointer;";
            trigger.innerHTML = `<span>✨ Hızlı Sorular</span> ▾`;

            const chipsBox = document.createElement("div");
            chipsBox.className = "ai-quick-chips";
            chipsBox.style.cssText = "display: none; flex-wrap: wrap; gap: 5px;";

            trigger.addEventListener("click", () => {
                chipsBox.style.display = chipsBox.style.display === "flex" ? "none" : "flex";
            });

            drawer.append(trigger, chipsBox);
            footer.insertBefore(drawer, wrapper);
        }

        const labelSpan = drawer.querySelector("span");
        if (labelSpan) labelSpan.textContent = activeLang === "en" ? "✨ Quick Questions" : "✨ Hızlı Sorular";

        const chipsBox = drawer.querySelector(".ai-quick-chips");
        chipsBox.innerHTML = "";
        (QUICK_QUESTIONS[activeLang] || QUICK_QUESTIONS.tr).forEach((q) => {
            const chip = document.createElement("button");
            chip.type = "button";
            chip.textContent = q;
            chip.style.cssText = "border: 1px solid var(--border-color); background: var(--primary-soft); color: var(--text-primary); border-radius: 999px; padding: 4px 9px; font-size: 11px; cursor: pointer;";
            chip.addEventListener("click", () => {
                aiInput.value = q;
                aiInput.focus();
            });
            chipsBox.appendChild(chip);
        });
    }

    function collectSiteKnowledge() {
        const lang = localStorage.getItem("siteLang") || "tr";
        const dict = LANG_TEXT[lang] || LANG_TEXT.tr;
        const cardKeys = Object.keys(dict).filter((k) => /^(eduCat|b_|c0_|c1_|c2_)/.test(k));
        const cardsKnowledge = cardKeys.map((k) => `- ${dict[k]}`).join("\n");

        return `
=== PLATFORM BİLGİ TABANI (DİL: ${lang.toUpperCase()}) ===
Platform Adı: ${dict.pageTitle}
Özellikler: 3D Diş & İmplant İnceleme Alanı, İmplant Eğitim Kartları (15 Kart), Sağlık & Diş Durumu Profili, KVKK Gizlilik ve Veri Kontrolü.

[İMPLANT EĞİTİM KARTLARI İÇERİĞİ]
${cardsKnowledge}

[KVKK VE GİZLİLİK POLİTİKASI]
Veriler cihazın yerel hafızasında (Local Storage) saklanır ve dış sunuculara satılmaz. Kullanıcılar sohbet geçmişini ve hesap verilerini istedikleri zaman silebilir.
`;
    }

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

        const siteKnowledge = collectSiteKnowledge();
        const systemPrompt = lang === "en"
            ? `You are the official AI assistant of the Dental Implant Information Platform.
STRICT RULES:
1. Answer ONLY using the facts provided in the PLATFORM KNOWLEDGE BASE below.
2. Do NOT use outside knowledge, general internet facts, or assumptions.
3. If the answer is NOT explicitly in the PLATFORM KNOWLEDGE BASE below, you MUST reply: "I don't know. This information is not available on our platform."
4. Keep answers clear, concise, and in English.

${siteKnowledge}`
            : `Sen İmplant Bilgi Platformu'nun resmi yapay zeka asistanısın.
KESİN KURALLAR:
1. SADECE aşağıda verilen PLATFORM BİLGİ TABANI içindeki bilgilere dayanarak cevap ver.
2. Kendi genel bilgini, dış kaynakları veya tahminlerini KESİNLİKLE kullanma.
3. Kullanıcının sorduğu sorunun cevabı aşağıdaki PLATFORM BİLGİ TABANI içinde açıkça yer almıyorsa KESİNLİKLE uydurma ve şu cevabı ver: "Bilmiyorum. Bu bilgi platformumda yer almıyor."
4. Cevapları net, anlaşılır ve Türkçe ver.

${siteKnowledge}`;

        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 15000);

        const requestPayload = {
            method: "POST",
            signal: controller.signal,
            headers: {
                "Content-Type": "application/json",
                "X-goog-api-key": API_KEY
            },
            body: JSON.stringify({
                systemInstruction: { parts: [{ text: systemPrompt }] },
                contents: [{ role: "user", parts: [{ text: text }] }],
                generationConfig: {
                    temperature: 0.1,
                    thinkingConfig: { thinkingBudget: 0 }
                }
            })
        };

        try {
            let response = await fetch(API_URL, requestPayload);
            if (response.status === 503 || response.status === 429) {
                response = await fetch(FALLBACK_URL, requestPayload);
            }
            clearTimeout(timeoutId);

            const data = await response.json();
            if (!response.ok) {
                aiMsgDiv.textContent = data?.error?.message || t.aiNoReply;
                return;
            }
            if (data.candidates && data.candidates.length > 0) {
                aiMsgDiv.innerHTML = data.candidates[0].content.parts[0].text.replace(/\n/g, "<br>");
            } else {
                aiMsgDiv.textContent = t.aiNoReply;
            }
        } catch (error) {
            clearTimeout(timeoutId);
            console.error("Yapay Zeka Hatası:", error);
            aiMsgDiv.textContent = error.name === "AbortError"
                ? (lang === "en" ? "Request timed out. Please try again." : "İstek zaman aşımına uğradı. Lütfen tekrar deneyin.")
                : t.aiConnError;
        }
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }

    aiInput?.addEventListener("keypress", (e) => { if (e.key === "Enter") sendMessage(); });
    aiSendBtn?.addEventListener("click", sendMessage);

    // --------------------------------------------------------
    // --- SAYFA İÇİ EĞİTİM KARTLARI (3D SAHNELİ OKUYUCU) ---
    // --------------------------------------------------------
    function renderInspectorForCard(panel, card) {
        if (!panel || !card) return;
        const lang = localStorage.getItem("siteLang") || "tr";
        const dict = LANG_TEXT[lang] || LANG_TEXT.tr;

        panel.querySelectorAll(".edu-card").forEach((c) => c.classList.remove("is-selected-card"));
        card.classList.add("is-selected-card");

        const inspector = panel.querySelector(".edu-detail-inspector");
        if (!inspector) return;

        const badge = card.querySelector(".edu-badge")?.textContent?.trim() || "";
        const title = card.querySelector("h4")?.textContent?.trim() || "";
        const desc = card.querySelector("p")?.textContent?.trim() || "";
        const usageSpan = card.querySelector("small span")?.textContent?.trim() || "";
        const modelId = card.getAttribute("data-model-id") || "c0_t1";

        inspector.innerHTML = `
            <div class="inspector-header">
                ${badge ? `<span class="inspector-badge">${badge}</span>` : ""}
                <h3 class="inspector-title">${title}</h3>
            </div>
            <div class="inspector-3d-stage" id="inspector3dStage"></div>
            <p class="inspector-desc">${desc}</p>
            ${usageSpan ? `
                <div class="inspector-indication-box">
                    <strong>${dict.indicationLabel}</strong>
                    ${usageSpan}
                </div>
            ` : ""}
        `;

        const stage = inspector.querySelector(".inspector-3d-stage");
        Card3DViewer.mount(stage, modelId, lang);
    }

    function buildSplitReaderLayout() {
        document.querySelectorAll(".edu-tab-panel").forEach((panel) => {
            if (!panel.classList.contains("reader-split-ready")) {
                const cards = Array.from(panel.querySelectorAll(".edu-card"));
                if (!cards.length) return;

                const masterList = document.createElement("div");
                masterList.className = "edu-master-list";
                cards.forEach((card) => {
                    const badgeEl = card.querySelector(".edu-badge");
                    if (badgeEl && !card.querySelector(".edu-card-top-meta")) {
                        const metaRow = document.createElement("div");
                        metaRow.className = "edu-card-top-meta";
                        badgeEl.parentNode.insertBefore(metaRow, badgeEl);
                        metaRow.appendChild(badgeEl);

                        const chip = document.createElement("span");
                        chip.className = "edu-3d-chip";
                        chip.innerHTML = `<i class="fa-solid fa-cube"></i> 3D`;
                        metaRow.appendChild(chip);
                    }

                    masterList.appendChild(card);
                    card.addEventListener("click", () => renderInspectorForCard(panel, card));
                });

                const inspector = document.createElement("div");
                inspector.className = "edu-detail-inspector";

                panel.appendChild(masterList);
                panel.appendChild(inspector);
                panel.classList.add("reader-split-ready");
            }

            if (panel.classList.contains("active")) {
                const selected = panel.querySelector(".is-selected-card") || panel.querySelector(".edu-card");
                if (selected) renderInspectorForCard(panel, selected);
            }
        });
    }

    document.querySelectorAll(".edu-tab-btn").forEach((tabBtn) => {
        tabBtn.addEventListener("click", () => {
            const targetId = tabBtn.getAttribute("data-tab");
            document.querySelectorAll(".edu-tab-btn").forEach((b) => b.classList.remove("active"));
            document.querySelectorAll(".edu-tab-panel").forEach((p) => p.classList.remove("active"));
            tabBtn.classList.add("active");
            const panel = document.getElementById(targetId);
            if (panel) panel.classList.add("active");
            buildSplitReaderLayout();
        });
    });

    function jumpToCard(card) {
        if (!card) return;
        const atlasSection = document.getElementById("atlas-section");
        if (atlasSection) atlasSection.scrollIntoView({ behavior: "smooth", block: "start" });

        const panel = card.closest(".edu-tab-panel");
        if (panel && !panel.classList.contains("active")) {
            const tabBtn = document.querySelector(`.edu-tab-btn[data-tab="${panel.id}"]`);
            if (tabBtn) tabBtn.click();
        }
        if (panel) renderInspectorForCard(panel, card);
    }

    function setupSearchBindings(inputEl, resultsEl) {
        if (!inputEl || !resultsEl) return;
        const filterCards = () => {
            const q = inputEl.value.trim().toLocaleLowerCase("tr");
            if (!q) {
                resultsEl.classList.remove("open");
                resultsEl.innerHTML = "";
                return;
            }
            const isEn = (localStorage.getItem("siteLang") || "tr") === "en";
            const cards = Array.from(document.querySelectorAll(".edu-card"));
            const matched = cards.filter((c) => c.textContent.toLocaleLowerCase("tr").includes(q));

            resultsEl.innerHTML = "";
            if (!matched.length) {
                resultsEl.innerHTML = `<div class="live-search-item"><span>${isEn ? "No matching card found." : "Eşleşen kart bulunamadı."}</span></div>`;
                resultsEl.classList.add("open");
                return;
            }
            matched.slice(0, 8).forEach((card) => {
                const title = card.querySelector("h4")?.textContent?.trim() || "";
                const badge = card.querySelector(".edu-badge")?.textContent?.trim() || "";
                const item = document.createElement("div");
                item.className = "live-search-item";
                item.innerHTML = `<strong>${title}</strong><span>${badge}</span>`;
                item.addEventListener("click", () => {
                    resultsEl.classList.remove("open");
                    jumpToCard(card);
                });
                resultsEl.appendChild(item);
            });
            resultsEl.classList.add("open");
        };

        inputEl.addEventListener("input", filterCards);
        inputEl.addEventListener("focus", filterCards);
        document.addEventListener("click", (e) => {
            if (!inputEl.contains(e.target) && !resultsEl.contains(e.target)) {
                resultsEl.classList.remove("open");
            }
        });
    }

    function initSearchBars() {
        const headerSearchWrapper = document.querySelector(".search-wrapper");
        const headerSearchInput = document.getElementById("headerSearchInput");
        if (headerSearchWrapper && headerSearchInput) {
            const headerResults = document.createElement("div");
            headerResults.className = "live-search-dropdown";
            headerSearchWrapper.appendChild(headerResults);
            setupSearchBindings(headerSearchInput, headerResults);
        }

        const atlasInput = document.getElementById("atlasSearchInput");
        const atlasResults = document.getElementById("atlasSearchResults");
        setupSearchBindings(atlasInput, atlasResults);
    }

    // --------------------------------------------------------
    // --- ÇİFT DİLLİ ÇEVİRİ (TR / EN) ---
    // --------------------------------------------------------
    function paintLanguage(lang, skipIframeReload = false) {
        const activeLang = lang === "en" ? "en" : "tr";
        localStorage.setItem("siteLang", activeLang);
        localStorage.setItem("lang", activeLang);
        const dict = LANG_TEXT[activeLang] || LANG_TEXT.tr;
        document.documentElement.lang = activeLang;

        if (dict.pageTitle) document.title = dict.pageTitle;
        const label = document.getElementById("currentLangLabel");
        if (label) label.textContent = activeLang.toUpperCase();

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) el.textContent = dict[key];
        });

        const headerSearch = document.getElementById("headerSearchInput");
        if (headerSearch) headerSearch.placeholder = dict.searchPlaceholder;
        const atlasSearch = document.getElementById("atlasSearchInput");
        if (atlasSearch) atlasSearch.placeholder = dict.atlasSearchPlaceholder;
        if (aiInput) aiInput.placeholder = dict.aiPlaceholder;

        [document.getElementById("inlineAge"), document.getElementById("updateAge")].forEach((el) => {
            if (el) el.placeholder = dict.agePlaceholder;
        });
        [document.getElementById("inlineChronicDetail"), document.getElementById("updateChronicDiseaseDetail")].forEach((el) => {
            if (el) el.placeholder = dict.chronicDetailPlaceholder;
        });
        const passEl = document.getElementById("updatePassword");
        if (passEl) passEl.placeholder = dict.passwordPlaceholder;

        if (!skipIframeReload) {
            syncSimIframeLanguage(activeLang);
        }

        syncUserHeaderAndHealth();
        buildSplitReaderLayout();
        renderQuickAiChips(activeLang);
    }

    document.getElementById("langToggleBtn")?.addEventListener("click", () => {
        const current = localStorage.getItem("siteLang") || "tr";
        paintLanguage(current === "tr" ? "en" : "tr");
    });

    function bootSite() {
        const savedLang = localStorage.getItem("siteLang") || "tr";
        paintLanguage(savedLang);
        initSearchBars();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", bootSite);
    } else {
        bootSite();
    }
})();
