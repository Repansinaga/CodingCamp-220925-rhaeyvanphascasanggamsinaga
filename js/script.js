// Menjalankan script setelah seluruh konten halaman dimuat
document.addEventListener('DOMContentLoaded', function() {

    // --- Tugas 4: Welcoming speech di Home Page ---
    // Cek apakah elemen #welcome-message ada di halaman ini (hanya di index.html)
    const welcomeElement = document.getElementById('welcome-message');
    if (welcomeElement) {
        // Minta nama pengguna menggunakan prompt
        const userName = prompt("Silakan masukkan nama Anda:", "Pengunjung");
        
        // Jika pengguna memasukkan nama (tidak membatalkan atau mengosongkan), ubah pesannya
        if (userName) {
            welcomeElement.textContent = `Hi ${userName}, selamat datang di website kami!`;
        }
    }

    // --- Tugas 5: Validasi Form "Message Us" & tampilkan nilai ---
    // Cek apakah form #contact-form ada di halaman ini
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            // Mencegah form dari perilaku default (reload halaman)
            event.preventDefault();

            // Ambil nilai dari setiap input
            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const message = document.getElementById('message').value.trim();

            // Validasi sederhana: pastikan tidak ada yang kosong
            if (name === '' || email === '' || phone === '' || message === '') {
                alert('Semua kolom wajib diisi!');
                return; // Hentikan eksekusi jika validasi gagal
            }

            // Ambil elemen untuk menampilkan hasil
            const resultDiv = document.getElementById('form-result');
            
            // Tampilkan data yang disubmit di dalam div #form-result
            resultDiv.innerHTML = `
                <h3>Terima Kasih! Data Anda Telah Diterima:</h3>
                <p><strong>Nama:</strong> ${name}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Nomor Telepon:</strong> ${phone}</p>
                <p><strong>Pesan:</strong> ${message}</p>
            `;
            // Tampilkan div hasil
            resultDiv.style.display = 'block';

            // Kosongkan form setelah berhasil submit
            contactForm.reset();
        });
    }

});