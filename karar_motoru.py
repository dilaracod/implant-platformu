# ============================
# IMPLANTWISE
# KARAR DESTEK MOTORU (KDM) v3
# ============================

import implant_boyut_modulu
import protetik_modulu


def hasta_risk_hesapla(
    yas,
    cinsiyet,
    kemik_tipi,
    sigara_durumu,
    diyabet_durumu,
    agiz_hijyeni,
    keyif_verici=False,
    alkol=False,
    hipertansiyon=False,
    kanser_gecmisi=False,
    kemoterapi=False,
    kemoterapi_yil_once=None,
    kemoterapi_bolge="",
    radyoterapi=False,
    radyoterapi_yil_once=None,
    radyoterapi_bolge="",
    osteoporoz=False,
    osteoporoz_ilac_yil=None,
    ilaclar=None
):
    risk_puani = 0
    uyarilar = []
    kritik_engel = False
    ilaclar = [i.strip() for i in (ilaclar or []) if i and i.strip()]

    # 1. Kemik tipi kontrolü (ITI-01 .. ITI-04)
    if kemik_tipi == "D1":
        risk_puani += 1
        uyarilar.append("D1 kemik: Aşırı ısınma riski, bol serum (irrigasyon) ile çalışılmalı.")
    elif kemik_tipi == "D2":
        risk_puani += 0
    elif kemik_tipi == "D3":
        risk_puani += 2
        uyarilar.append("D3 kemik: Primer stabilite için kondansasyon veya geniş çap düşünülmeli.")
    elif kemik_tipi == "D4":
        risk_puani += 3
        uyarilar.append("D4 kemik: Düşük primer stabilite riski, iyileşme süresi uzatılmalı.")

    # 2. Sigara kontrolü
    if sigara_durumu == "AZ":
        risk_puani += 2
        uyarilar.append("Sigara (<10/gün): Marjinal kemik kaybı riskinde orta düzey artış.")
    elif sigara_durumu == "YOGUN":
        risk_puani += 4
        uyarilar.append("Yoğun sigara (>=10/gün): Yüksek osseointegrasyon başarısızlığı riski.")

    # 3. Alkol & Keyif Vericiler
    if alkol:
        risk_puani += 1
        uyarilar.append("Alkol kullanımı: Yara iyileşmesinde hafif gecikme ve kanama riski.")
    if keyif_verici:
        risk_puani += 3
        uyarilar.append("Keyif verici madde kullanımı: Mukozal iyileşme bozukluğu ve enfeksiyon riski.")

    # 4. Diyabet / Şeker kontrolü
    if diyabet_durumu == "KONTROLLU":
        risk_puani += 1
        uyarilar.append("Kontrollü diyabet: Antibiyotik profilaksisi ve kan şekeri takibi önerilir.")
    elif diyabet_durumu == "KONTROLSUZ":
        risk_puani += 4
        uyarilar.append("Kontrolsüz diyabet (HbA1c >= %8): Yara iyileşmesinde ciddi gecikme ve enfeksiyon riski.")

    # 5. Tansiyon / Hipertansiyon
    if hipertansiyon:
        risk_puani += 1
        uyarilar.append("Hipertansiyon: Cerrahi öncesi tansiyon ölçümü ve düşük adrenalinli/vazokonstriktörsüz anestezi önerilir.")

    # 6. Osteoporoz (Kemik Erimesi) ve İlaç Kullanım Süresi Kontrolü
    if osteoporoz:
        yil = float(osteoporoz_ilac_yil or 0)
        if yil >= 3:
            risk_puani += 5
            kritik_engel = True
            uyarilar.append(
                f"KRİTİK UYARI (Osteoporoz - {yil:g} yıl ilaç kullanımı): Uzun süreli antirezorptif/bifosfonat kullanımına bağlı "
                f"çene osteonekrozu (MRONJ) riski yüksektir. CTX testi ve hekim konsültasyonu olmadan cerrahi ertelenmelidir."
            )
        elif yil > 0:
            risk_puani += 3
            uyarilar.append(
                f"Osteoporoz ({yil:g} yıl ilaç kullanımı): Kemik trabeküler yoğunluğunda azalma ve MRONJ riski açısından "
                f"kullanılan ilacın etken maddesi (oral/IV) değerlendirilmelidir."
            )
        else:
            risk_puani += 2
            uyarilar.append("Osteoporoz (İlaçsız / 0 yıl): Kemik kalitesi düşük olabileceği için primer stabilite dikkatle ölçülmelidir.")

    # 7. Kanser Geçmişi, Kemoterapi ve Radyoterapi Detaylı Analizi
    if kanser_gecmisi:
        risk_puani += 2
        uyarilar.append("Kanser geçmişi: Onkoloji konsültasyonu ve immün durum değerlendirmesi gereklidir.")

    if kemoterapi:
        k_yil = float(kemoterapi_yil_once or 0)
        k_bolge_metin = kemoterapi_bolge.strip() if kemoterapi_bolge else "Belirtilmedi"
        if k_yil < 1:
            risk_puani += 5
            kritik_engel = True
            uyarilar.append(
                f"KRİTİK UYARI (Kemoterapi - {k_yil:g} yıl önce, Bölge: {k_bolge_metin}): Yakın dönem kemoterapi kemik iliği ve "
                f"yara iyileşmesini baskılar; implant cerrahisi ertelenmelidir."
            )
        else:
            risk_puani += 2
            uyarilar.append(
                f"Kemoterapi geçmişi ({k_yil:g} yıl önce, Bölge: {k_bolge_metin}): Tam kan sayımı (hemogram) ve onkoloji onayı ile ilerlenmelidir."
            )

    if radyoterapi:
        r_yil = float(radyoterapi_yil_once or 0)
        r_bolge_metin = radyoterapi_bolge.strip() if radyoterapi_bolge else "Belirtilmedi"
        r_bolge_kucuk = r_bolge_metin.lower()
        bas_boyun_anahtarlar = ["baş", "boyun", "çene", "yüz", "ağız", "maksilla", "mandibula", "boğaz", "nazofarenks", "tiroid"]
        bas_boyun_mu = any(k in r_bolge_kucuk for k in bas_boyun_anahtarlar)

        if bas_boyun_mu:
            risk_puani += 6
            kritik_engel = True
            uyarilar.append(
                f"KRİTİK UYARI (Baş-Boyun Radyoterapisi - {r_yil:g} yıl önce, Bölge: {r_bolge_metin}): Çene kemiğinde "
                f"osteoradyonekroz (ORN) riski çok yüksektir. Hiperbarik oksijen ve ileri merkez değerlendirmesi gerekir."
            )
        elif r_yil < 2:
            risk_puani += 4
            kritik_engel = True
            uyarilar.append(
                f"KRİTİK UYARI (Radyoterapi - {r_yil:g} yıl önce, Bölge: {r_bolge_metin}): Yakın dönem radyoterapi nedeniyle "
                f"onkoloji konsültasyonu alınana kadar cerrahi ertelenmelidir."
            )
        else:
            risk_puani += 2
            uyarilar.append(
                f"Radyoterapi geçmişi ({r_yil:g} yıl önce, Bölge: {r_bolge_metin}): Baş-boyun dışı bölge olsa da doz ve genel durum doğrulanmalıdır."
            )

    # 8. Yaş ve Cinsiyet
    if yas >= 65:
        risk_puani += 1
        uyarilar.append("Yaş >= 65: Kemik rejenerasyon hızında hafif azalma olabilir.")
    if cinsiyet == "KADIN" and yas >= 50 and not osteoporoz:
        risk_puani += 1
        uyarilar.append("Postmenopozal dönem olasılığı: Osteoporoz ve kemik yoğunluğu açısından değerlendirilmelidir.")

    # 9. Ağız hijyeni skoru
    if agiz_hijyeni == "ORTA":
        risk_puani += 1
        uyarilar.append("Orta düzey ağız hijyeni: Cerrahi öncesi profesyonel diş taşı temizliği önerilir.")
    elif agiz_hijyeni == "YETERSIZ":
        risk_puani += 3
        uyarilar.append("Yetersiz ağız hijyeni: Peri-implantitis ve plak birikimi riski yüksek.")

    # 10. Kullanılan İlaçlar Analizi (10 kutucuktan gelen veriler)
    if ilaclar:
        uyarilar.append(f"Bildirilen aktif ilaçlar ({len(ilaclar)} adet): {', '.join(ilaclar)}")
        bifosfonat_anahtarlari = ["bifosfonat", "zometa", "fosamax", "bonviva", "aclasta", "prolia", "denosumab", "alendronat", "zoledronik"]
        kan_sulandirici_anahtarlari = ["aspirin", "coraspin", "ecopirin", "plavix", "coumadin", "xarelto", "eliquis", "heparin"]

        for ilac in ilaclar:
            ilac_kucuk = ilac.lower()
            if any(k in ilac_kucuk for k in bifosfonat_anahtarlari):
                risk_puani += 6
                kritik_engel = True
                uyarilar.append(f"KRİTİK İLAÇ UYARISI ({ilac}): İlaca bağlı çene osteonekrozu (MRONJ) riski nedeniyle cerrahi ertelenmelidir.")
            elif any(k in ilac_kucuk for k in kan_sulandirici_anahtarlari):
                risk_puani += 1
                uyarilar.append(f"Kan sulandırıcı ilaç ({ilac}): Cerrahi öncesi hekim konsültasyonu ile kanama kontrolü planlanmalıdır.")

    return risk_puani, uyarilar, kritik_engel


def risk_seviyesi_belirle(puan):
    if puan <= 3:
        return "Düşük"
    elif puan <= 7:
        return "Orta"
    else:
        return "Yüksek"


def karar_destek_analizi(
    yas,
    kemik_tipi,
    sigara_durumu,
    diyabet_durumu,
    agiz_hijyeni,
    kemik_genisligi_mm,
    kemik_yuksekligi_mm,
    cinsiyet="BELIRTILMEDI",
    keyif_verici=False,
    alkol=False,
    hipertansiyon=False,
    kanser_gecmisi=False,
    kemoterapi=False,
    kemoterapi_yil_once=None,
    kemoterapi_bolge="",
    radyoterapi=False,
    radyoterapi_yil_once=None,
    radyoterapi_bolge="",
    osteoporoz=False,
    osteoporoz_ilac_yil=None,
    ilaclar=None
):
    if kemik_genisligi_mm <= 0 or kemik_yuksekligi_mm <= 0 or yas <= 0:
        return {
            "klinik_karar": "HATALI_VERI",
            "risk_puani": None,
            "risk_seviyesi": "Belirsiz",
            "klinik_uyarilar": ["Hata: Yaş ve kemik ölçüleri sıfırdan büyük olmalıdır."],
            "implant_onerisi": {"durum": "HATA", "mesaj": "Geçersiz kemik ölçüsü.", "implant": None},
            "protetik_onerisi": {"durum": "HATA", "mesaj": "Planlama yapılamadı."}
        }

    # Zorunlu alan kontrolleri (Backend güvenliği)
    if osteoporoz and osteoporoz_ilac_yil is None:
        return {
            "klinik_karar": "HATALI_VERI",
            "risk_puani": None,
            "risk_seviyesi": "Belirsiz",
            "klinik_uyarilar": ["Zorunlu Bilgi Eksik: Osteoporoz seçildiğinde kaç yıldır ilaç kullanıldığı girilmelidir."],
            "implant_onerisi": {"durum": "HATA", "mesaj": "Eksik öncül verisi.", "implant": None},
            "protetik_onerisi": {"durum": "HATA", "mesaj": "Planlama yapılamadı."}
        }

    if kemoterapi and (kemoterapi_yil_once is None or not str(kemoterapi_bolge).strip()):
        return {
            "klinik_karar": "HATALI_VERI",
            "risk_puani": None,
            "risk_seviyesi": "Belirsiz",
            "klinik_uyarilar": ["Zorunlu Bilgi Eksik: Kemoterapi seçildiğinde kaç yıl önce ve vücudun neresinde uygulandığı girilmelidir."],
            "implant_onerisi": {"durum": "HATA", "mesaj": "Eksik öncül verisi.", "implant": None},
            "protetik_onerisi": {"durum": "HATA", "mesaj": "Planlama yapılamadı."}
        }

    if radyoterapi and (radyoterapi_yil_once is None or not str(radyoterapi_bolge).strip()):
        return {
            "klinik_karar": "HATALI_VERI",
            "risk_puani": None,
            "risk_seviyesi": "Belirsiz",
            "klinik_uyarilar": ["Zorunlu Bilgi Eksik: Radyoterapi seçildiğinde kaç yıl önce ve vücudun neresinde uygulandığı girilmelidir."],
            "implant_onerisi": {"durum": "HATA", "mesaj": "Eksik öncül verisi.", "implant": None},
            "protetik_onerisi": {"durum": "HATA", "mesaj": "Planlama yapılamadı."}
        }

    puan, uyarilar, kritik_engel = hasta_risk_hesapla(
        yas=yas,
        cinsiyet=cinsiyet,
        kemik_tipi=kemik_tipi,
        sigara_durumu=sigara_durumu,
        diyabet_durumu=diyabet_durumu,
        agiz_hijyeni=agiz_hijyeni,
        keyif_verici=keyif_verici,
        alkol=alkol,
        hipertansiyon=hipertansiyon,
        kanser_gecmisi=kanser_gecmisi,
        kemoterapi=kemoterapi,
        kemoterapi_yil_once=kemoterapi_yil_once,
        kemoterapi_bolge=kemoterapi_bolge,
        radyoterapi=radyoterapi,
        radyoterapi_yil_once=radyoterapi_yil_once,
        radyoterapi_bolge=radyoterapi_bolge,
        osteoporoz=osteoporoz,
        osteoporoz_ilac_yil=osteoporoz_ilac_yil,
        ilaclar=ilaclar
    )
    seviye = risk_seviyesi_belirle(puan)

    if kritik_engel or (diyabet_durumu == "KONTROLSUZ" and sigara_durumu == "YOGUN"):
        uyarilar.insert(0, "KRİTİK KONTRENDİKASYON: Sistemik tedavi/ilaç veya kombine risk faktörleri nedeniyle implant cerrahisi ertelenmelidir.")
        return {
            "klinik_karar": "CERRAHI_ERTELENMELI",
            "risk_puani": puan,
            "risk_seviyesi": "Yüksek",
            "klinik_uyarilar": uyarilar,
            "implant_onerisi": {
                "durum": "ERTELENDI",
                "mesaj": "Sistemik risk ve onkolojik/kemik ilacı durumu kontrol altına alınana kadar implant önerilmez.",
                "implant": None
            },
            "protetik_onerisi": {
                "durum": "ERTELENDI",
                "mesaj": "Cerrahi onay sonrası protetik planlama aktifleşecektir."
            }
        }

    implant_sonuc = implant_boyut_modulu.uygun_implant_oner(kemik_genisligi_mm, kemik_yuksekligi_mm, kemik_tipi)
    protetik_sonuc = protetik_modulu.protetik_parca_eslestir(implant_sonuc["implant"], seviye)

    if implant_sonuc["implant"]:
        if seviye == "Yüksek" or kemik_tipi in ["D3", "D4"]:
            implant_sonuc["mesaj"] += " | Önerilen Çeşit: Konik (Tapered) + Hidrofilik SLActive Yüzey (Yüksek Primer Stabilite)."
        elif seviye == "Orta":
            implant_sonuc["mesaj"] += " | Önerilen Çeşit: Hibrit Gövdeli Titanyum-Zirkonyum (Roxolid) İmplant."
        else:
            implant_sonuc["mesaj"] += " | Önerilen Çeşit: Standart Kemik İçi (Endosteal) Titanyum İmplant."

    if implant_sonuc["durum"] == "UYGUN_DEGIL":
        klinik_karar = "ILERI_CERRAHI_GEREKLI"
    elif seviye == "Yüksek":
        klinik_karar = "MODIFIYE_PROTOKOL_GEREKLI"
    else:
        klinik_karar = "CERRAHI_UYGUN"

    return {
        "klinik_karar": klinik_karar,
        "risk_puani": puan,
        "risk_seviyesi": seviye,
        "klinik_uyarilar": uyarilar,
        "implant_onerisi": implant_sonuc,
        "protetik_onerisi": protetik_sonuc
    }