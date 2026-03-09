function sendWA() {
    const name = document.getElementById('username').value;
    const waUser = document.getElementById('whatsapp_user').value;
    const layanan = document.getElementById('layanan').value;
    
    // Validasi input
    if (name.trim() === "" || waUser.trim() === "" || layanan === "") {
        alert("Mohon lengkapi Nama, No WA, dan Pilih Layanan!");
        return;
    }

    // NOMOR WA ADMIN (FORMAT INTERNASIONAL)
    const adminWA = "6283179325455"; 
    
    // Format pesan otomatis
    const message = `Halo Admin Joki eFootball,%0A%0A` +
                    `*DATA PESANAN*%0A` +
                    `----------------------------%0A` +
                    `👤 Nama: ${name}%0A` +
                    `📱 No. WA: ${waUser}%0A` +
                    `🎮 Layanan: *${layanan}*%0A` +
                    `----------------------------%0A%0A` +
                    `Saya ingin segera memproses pesanan ini. Mohon instruksi selanjutnya.`;
    
    window.open(`https://wa.me/${adminWA}?text=${message}`, '_blank');
}

function payDana() {
    // NOMOR DANA TERBARU
    const nomorDana = "083179325455"; 
    const layanan = document.getElementById('layanan').value;

    if (layanan === "") {
        alert("Pilih layanan terlebih dahulu untuk melihat harga!");
        return;
    }

    // Notifikasi instruksi pembayaran yang jelas
    alert(`PEMBAYARAN DANA\n\nSilakan transfer ke Nomor DANA:\n👉 ${nomorDana}\nLayanan: ${layanan}\n\nKlik OK untuk membuka aplikasi DANA.`);
    
    // Mencoba membuka aplikasi DANA secara otomatis (Deep Link)
    window.location.href = "dana://"; 
}