/**
 * Starbucks Tuvalet Şifresi - JavaScript
 * Animasyonlu versiyon
 */

// ============================================
// ŞİFREYİ BURADAN GÜNCELLE
// ============================================
const CURRENT_PASSWORD = '4380';
const LAST_UPDATED = '2026-02-06T13:27:00+03:00';
// ============================================

// DOM Elements
const passwordDisplay = document.getElementById('passwordDisplay');
const lastUpdatedEl = document.getElementById('lastUpdated');

/**
 * Şifreyi animasyonlu göster (sayı sayı)
 */
function animatePassword() {
    const digits = CURRENT_PASSWORD.split('');
    let currentIndex = 0;

    // Başlangıçta tire göster
    passwordDisplay.textContent = '----'.substring(0, digits.length);

    const interval = setInterval(() => {
        // Mevcut gösterimi oluştur
        let display = '';
        for (let i = 0; i < digits.length; i++) {
            if (i < currentIndex) {
                display += digits[i];
            } else if (i === currentIndex) {
                display += digits[i];
            } else {
                display += '-';
            }
        }

        passwordDisplay.textContent = display;

        // Animasyon efekti için class ekle/kaldır
        passwordDisplay.style.transform = 'scale(1.05)';
        setTimeout(() => {
            passwordDisplay.style.transform = 'scale(1)';
        }, 100);

        currentIndex++;

        if (currentIndex > digits.length) {
            clearInterval(interval);
            // Son parlama efekti
            passwordDisplay.classList.add('revealed');
        }
    }, 200); // Her 200ms'de bir rakam
}

/**
 * Tarihi okunabilir formata çevir
 */
function formatDate(isoString) {
    if (!isoString) return '-';

    const date = new Date(isoString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    // Relatif zaman gösterimi
    if (diffMins < 1) return 'Az önce';
    if (diffMins < 60) return `${diffMins} dakika önce`;
    if (diffHours < 24) return `${diffHours} saat önce`;
    if (diffDays < 7) return `${diffDays} gün önce`;

    // Tam tarih gösterimi
    const options = {
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit'
    };
    return date.toLocaleDateString('tr-TR', options);
}

// Sayfa yüklendiğinde
document.addEventListener('DOMContentLoaded', () => {
    lastUpdatedEl.textContent = formatDate(LAST_UPDATED);

    // Kısa bir gecikme sonra animasyonu başlat
    setTimeout(animatePassword, 300);
});

// Tarih güncellemesi (her dakika)
setInterval(() => {
    lastUpdatedEl.textContent = formatDate(LAST_UPDATED);
}, 60000);
