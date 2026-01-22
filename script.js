function updateTime() {
    // Waktu Malaysia (Kuala Lumpur) - Waktu standar Malaysia
    const malaysiaTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kuala_Lumpur', timeStyle: 'medium', hour12: false });
    document.getElementById('malaysia-time').textContent = malaysiaTime;

    // Waktu Indonesia (Jakarta) - Waktu Indonesia Barat (WIB)
    const jakartaTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Jakarta', timeStyle: 'medium', hour12: false });
    document.getElementById('jakarta-time').textContent = jakartaTime;

    // Waktu Singapore - Waktu standar Singapore
    const singaporeTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Singapore', timeStyle: 'medium', hour12: false });
    document.getElementById('singapore-time').textContent = singaporeTime;

    // Waktu Philippines (Manila) - Waktu standar Filipina
    const philippinesTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Manila', timeStyle: 'medium', hour12: false });
    document.getElementById('philippines-time').textContent = philippinesTime;

    // Waktu Brunei (Bandar Seri Begawan) - Waktu standar Brunei
    const bruneiTime = new Date().toLocaleString('en-US', { timeZone: 'Asia/Brunei', timeStyle: 'medium', hour12: false });
    document.getElementById('brunei-time').textContent = bruneiTime;

    // Waktu Selangor - Mengikuti waktu Malaysia
    document.getElementById('selangor-time').textContent = malaysiaTime;

    // Waktu Sarawak - Mengikuti waktu Malaysia
    document.getElementById('sarawak-time').textContent = malaysiaTime;
}

// Memperbarui waktu setiap detik
setInterval(updateTime, 1000);

// Memanggil updateTime sekali saat halaman dimuat agar waktu langsung ditampilkan
updateTime();