const tabLogin = document.getElementById('tabLogin');
const tabRegister = document.getElementById('tabRegister');
const formLogin = document.getElementById('formLogin');
const formRegister = document.getElementById('formRegister');

tabLogin.addEventListener('click', () => {
    tabLogin.classList.add('active');
    tabRegister.classList.remove('active');
    formLogin.classList.add('active');
    formRegister.classList.remove('active');
});

tabRegister.addEventListener('click', () => {
    tabRegister.classList.add('active');
    tabLogin.classList.remove('active');
    formRegister.classList.add('active');
    formLogin.classList.remove('active');
});

function normalizeRole(rawRole) {
    const r = (rawRole || '').toLowerCase();
    if (r.includes('admin') || r.includes('yönetici')) return 'Admin';
    if (r.includes('hekim') || r.includes('doktor')) return 'Hekim';
    if (r.includes('öğrenci') || r.includes('ogrenci')) return 'Öğrenci';
    return 'Hasta';
}

// KAYIT OLMA İŞLEMİ (FastAPI -> PostgreSQL)
formRegister.addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('regName').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value;
    const role = normalizeRole(document.getElementById('regRole').value);
    const adminCodeInput = document.getElementById('regAdminCode');
    const admin_code = adminCodeInput ? adminCodeInput.value.trim() : '';

    try {
        const res = await fetch('/register', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password, role, admin_code })
        });
        const data = await res.json();

        if (!res.ok) {
            alert(data.detail || 'Kayıt sırasında bir hata oluştu!');
            return;
        }

        localStorage.setItem('registered_name_' + email, name);
        alert(`Kayıt başarılı (${data.rol})! Şimdi giriş yapabilirsiniz.`);
        tabLogin.click();
        document.getElementById('loginEmail').value = email;
    } catch (err) {
        alert('Sunucuya bağlanılamadı! FastAPI sunucusunun çalıştığından emin olun.');
    }
});

// GİRİŞ YAPMA İŞLEMİ (FastAPI -> JWT Token)
formLogin.addEventListener('submit', async function (e) {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    try {
        const res = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const data = await res.json();

        if (!res.ok) {
            alert(data.detail || 'E-posta veya şifre hatalı!');
            return;
        }

        const savedName = localStorage.getItem('registered_name_' + email) || email.split('@')[0];
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('active_user', JSON.stringify({
            name: savedName,
            email: email,
            role: data.role
        }));

        alert(`Hoş geldin, ${savedName} (${data.role})!`);
        window.location.href = 'index.html';
    } catch (err) {
        alert('Sunucuya bağlanılamadı! FastAPI sunucusunun çalıştığından emin olun.');
    }
});