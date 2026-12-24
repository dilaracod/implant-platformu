/* Rehber bölümü içeriği (TR/EN). Genel eğitim amaçlıdır; kişisel tedavi önerisi değildir.
   Klinik moddaki "sources" listesi boştur: doğrulanmış kaynakları (kılavuz, makale) buraya siz ekleyin.
   Her kaynak: { title: "...", url: "https://..." } */
window.GUIDE_CONTENT = {
    sources: [],
    tr: {
        ui: {
            title: "Rehber", desc: "Süreci, sorulacak soruları ve mantığı mod seçiminize göre anlatır.",
            patientTitle: "Hastalar için", clinicalTitle: "Öğrenci ve hekimler için",
            timelineTitle: "Süreç nasıl ilerler?", timelineNote: "Süreler kişiye ve vakaya göre değişir; kesin plan hekiminizce yapılır.",
            askTitle: "Hekime sorabileceğiniz 5 soru",
            normalTitle: "İyileşirken normal olanlar", callTitle: "Hekime hemen haber verin",
            faqTitle: "Sık sorulanlar",
            quizTitle: "Mini quiz", quizNote: "Eğitim amaçlı kısa sorular.", quizScore: "Skor", quizAgain: "Yeniden dene", quizNext: "Sonraki soru", quizDone: "Quiz bitti",
            quizCorrect: "Doğru.", quizWrong: "Yanlış.",
            compareTitle: "İki sistemi karşılaştır", compareA: "Birinci kart", compareB: "İkinci kart",
            rowBadge: "Kategori", rowDesc: "Tanım", rowProtocol: "Cerrahi protokol", rowTorque: "Yerleştirme torku", rowHealing: "İyileşme", rowUse: "Endikasyon",
            sourcesTitle: "Kaynaklar", sourcesEmpty: "Bu bölümdeki klinik değerler için kaynak listesi henüz eklenmedi; kullanmadan önce güncel kılavuzlardan doğrulayın.",
            disclaimer: "Bu içerik genel eğitim amaçlıdır. Tanı, tedavi planı ya da ilaç önerisi değildir; karar hekiminizindir."
        },
        timeline: [
            ["Muayene ve görüntüleme", "Hekim ağzınızı muayene eder, röntgen veya tomografi ile kemiğin miktarını ve komşu yapıları değerlendirir."],
            ["Planlama", "Kemik yetersizse greft gibi ek işlemler, hangi implant tipinin uygun olduğu ve toplam süre konuşulur."],
            ["Operasyon", "Genellikle lokal anestezi ile implant kemiğe yerleştirilir. Bazı vakalarda aynı seansta geçici diş de takılabilir."],
            ["İyileşme", "Implant ile kemik zamanla kaynaşır (osseointegrasyon). Bu aşama haftalar ile birkaç ay arasında sürebilir."],
            ["Üst yapı", "Dayanak (abutment) ve kron takılır, kapanış ve estetik kontrol edilir."],
            ["Kontroller", "Düzenli kontrol ve ağız hijyeni, implantın uzun ömrü için belirleyicidir."]
        ],
        ask: [
            "Kemiğim yeterli mi, greft veya ek işlem gerekir mi?",
            "Hangi implant sistemini öneriyorsunuz ve neden?",
            "Toplam süre ne kadar, kaç seans gerekir?",
            "Olası riskler neler, olmazsa ne yapılır?",
            "Kontrol ve bakım nasıl olacak, fiyata neler dahil?"
        ],
        normal: ["İlk günlerde hafif ağrı ve şişlik", "Hafif kanama veya sızıntı", "Yüzde ya da çenede morarma", "Çiğnerken geçici hassasiyet"],
        call: ["Birkaç gün sonra azalmak yerine artan ağrı", "Ateş veya kötü tat, kötü koku, irin", "Durmayan kanama", "Implantta oynama ya da dudak ve çenede uyuşukluk"],
        faq: [
            ["Sigara implantı etkiler mi?", "Sigara iyileşmeyi yavaşlatır ve enfeksiyon riskini artırır. Hekiminiz sigarayı bırakmanızı ya da azaltmanızı isteyebilir."],
            ["Diyabet veya kronik hastalığım varsa implant olur mu?", "Çoğu zaman olur; kontrol altındaki hastalıklar engel olmayabilir. Hastalığınızın durumu hekim ve gerekirse diğer doktorunuzla birlikte değerlendirilir."],
            ["Ağrılı bir işlem mi?", "Operasyon sırasında genellikle uyuşturulur. İşlem sonrası ağrı çoğu zaman ağrı kesicilerle yönetilebilen düzeydedir."],
            ["Implant kaç yıl dayanır?", "Süre kişiye, kemiğe ve bakıma bağlıdır. Düzenli bakım ve kontrol, uzun ömrün en önemli parçasıdır."]
        ],
        quiz: [
            { q: "Osseointegrasyon nedir?", o: ["İmplant yüzeyinin kemikle doğrudan kaynaşması", "Diş etinin kron üzerine uzaması", "Dayanağın vida ile sıkılması", "Kemiğin greftle çoğaltılması"], a: 0, e: "Osseointegrasyon, implantın kemikle fonksiyonel ve yapısal bağlantı kurmasıdır; implantın stabilitesinin temelidir." },
            { q: "D1–D4 sınıflamasında en yumuşak (en az yoğun) kemik hangisidir?", o: ["D1", "D2", "D3", "D4"], a: 3, e: "D1 en yoğun, D4 en az yoğun kemiği ifade eder. Kemik yoğunluğu, planlama ve cerrahi yaklaşımı etkiler." },
            { q: "Morse taper bağlantının ayırt edici özelliği nedir?", o: ["Altıgen kilit yuvası", "Konik yüzeylerin sürtünmeyle kilitlenmesi", "Yalnızca yapıştırıcıyla tutunması", "Kron ile implantın tek parça olması"], a: 1, e: "Morse taper, implant ile dayanağın konik yüzeylerinin sürtünme ile kenetlendiği bir bağlantı tipidir." },
            { q: "Platform switching yaklaşımında dayanak ile ilgili ne söylenir?", o: ["Dayanak, implant omzundan daha geniştir", "Dayanak, implant omzundan daha dardır", "Dayanak kullanılmaz", "Dayanak kemiğin içine gömülür"], a: 1, e: "Platform switching'de dayanak, implant platformundan daha dar seçilir; amaç krestal kemik çevresini korumaya katkı sağlamaktır." },
            { q: "Subperiosteal implant tipik olarak nereye yerleştirilir?", o: ["Kemiğin içine vidalanır", "Kemiğin üzerine, periostun altına", "Sinüs boşluğunun içine", "Yalnızca diş etine"], a: 1, e: "Subperiosteal sistemler kemik yüzeyi üzerinde, periostun altında yer alan bir çerçeve ile tutunur; özel vakalarda gündeme gelir." }
        ]
    },
    en: {
        ui: {
            title: "Guide", desc: "Explains the process, questions to ask and the reasoning, based on your selected mode.",
            patientTitle: "For patients", clinicalTitle: "For students and clinicians",
            timelineTitle: "How does the process go?", timelineNote: "Timing varies by person and case; your dentist makes the actual plan.",
            askTitle: "5 questions to ask your dentist",
            normalTitle: "Normal while healing", callTitle: "Tell your dentist right away",
            faqTitle: "Common questions",
            quizTitle: "Mini quiz", quizNote: "Short questions for learning.", quizScore: "Score", quizAgain: "Try again", quizNext: "Next question", quizDone: "Quiz finished",
            quizCorrect: "Correct.", quizWrong: "Incorrect.",
            compareTitle: "Compare two systems", compareA: "First card", compareB: "Second card",
            rowBadge: "Category", rowDesc: "Definition", rowProtocol: "Surgical protocol", rowTorque: "Insertion torque", rowHealing: "Healing", rowUse: "Indication",
            sourcesTitle: "Sources", sourcesEmpty: "No source list has been added for the clinical values here yet; verify against current guidelines before use.",
            disclaimer: "This content is for general education. It is not a diagnosis, treatment plan or medication advice; the decision is your dentist's."
        },
        timeline: [
            ["Examination and imaging", "Your dentist examines your mouth and uses X-ray or CT to assess bone volume and nearby structures."],
            ["Planning", "If bone is insufficient, add-on procedures such as grafting, the suitable implant type and total duration are discussed."],
            ["Surgery", "The implant is usually placed in the bone under local anesthesia. In some cases a temporary tooth can be placed in the same visit."],
            ["Healing", "The implant and bone join over time (osseointegration). This stage can take from weeks to a few months."],
            ["Restoration", "The abutment and crown are placed, and bite and aesthetics are checked."],
            ["Follow-up", "Regular check-ups and oral hygiene are decisive for long-term implant life."]
        ],
        ask: [
            "Do I have enough bone, or will I need grafting or extra procedures?",
            "Which implant system do you recommend and why?",
            "How long will it take and how many visits are needed?",
            "What are the possible risks and what happens if it fails?",
            "How will follow-up and maintenance work, and what does the price include?"
        ],
        normal: ["Mild pain and swelling in the first days", "Light bleeding or oozing", "Bruising on the face or jaw", "Temporary sensitivity when chewing"],
        call: ["Pain that grows instead of easing after a few days", "Fever, bad taste, bad smell or pus", "Bleeding that does not stop", "A loose implant, or numbness in the lip or chin"],
        faq: [
            ["Does smoking affect implants?", "Smoking slows healing and raises infection risk. Your dentist may ask you to quit or cut down."],
            ["Can I get an implant with diabetes or a chronic condition?", "Often yes; well-controlled conditions may not be a barrier. Your dentist, and your other doctor if needed, will assess your situation."],
            ["Is it painful?", "The area is usually numbed during surgery. Pain afterwards is usually manageable with pain relievers."],
            ["How long does an implant last?", "It depends on the person, the bone and care. Regular maintenance and check-ups matter most."]
        ],
        quiz: [
            { q: "What is osseointegration?", o: ["Direct bonding of the implant surface to bone", "Gum growing over the crown", "Tightening the abutment with a screw", "Growing bone with a graft"], a: 0, e: "Osseointegration is the structural and functional connection between implant and bone, the basis of implant stability." },
            { q: "In the D1–D4 classification, which bone is the softest (least dense)?", o: ["D1", "D2", "D3", "D4"], a: 3, e: "D1 is the densest and D4 the least dense. Bone density influences planning and the surgical approach." },
            { q: "What distinguishes a Morse taper connection?", o: ["A hexagonal locking socket", "Conical surfaces locking by friction", "Holding only with adhesive", "Crown and implant as one piece"], a: 1, e: "A Morse taper connection locks the conical surfaces of implant and abutment together by friction." },
            { q: "In platform switching, how does the abutment compare with the implant shoulder?", o: ["Wider than the shoulder", "Narrower than the shoulder", "No abutment is used", "Buried inside the bone"], a: 1, e: "In platform switching a narrower abutment is chosen; the aim is to help preserve bone around the crest." },
            { q: "Where is a subperiosteal implant typically placed?", o: ["Screwed into the bone", "On top of the bone, under the periosteum", "Inside the sinus cavity", "Only in the gum"], a: 1, e: "Subperiosteal systems rest as a framework on the bone surface under the periosteum; they come up in special cases." }
        ]
    }
};
