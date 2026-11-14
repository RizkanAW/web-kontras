// 1. Filter Kategori Produk
function rizkanFilterCategory(category, btnElement) {
    const items = document.querySelectorAll('.rizkan_card_item');
    const buttons = document.querySelectorAll('.rizkan_filter_btn');

    // Set active class pada tombol filter
    buttons.forEach(btn => btn.classList.remove('rizkan_active'));
    if (btnElement) {
        btnElement.classList.add('rizkan_active');
    }

    // Tampilkan/sembunyikan item
    items.forEach(item => {
        if (category === 'all') {
            item.style.display = 'block';
        } else {
            if (item.classList.contains(category)) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        }
    });
}

// 2. Kirim Pesan Form Langsung ke WhatsApp Admin Rizkan (082118307687)
function rizkanSendToWhatsApp(e) {
    e.preventDefault();
    
    const nama = document.getElementById('rizkan_nama').value;
    const produk = document.getElementById('rizkan_produk').value;
    const pesan = document.getElementById('rizkan_pesan').value;
    
    const nomorWA = "6282118307687";
    
    const textFormat = `Halo Admin Rizkan Fauzi,%0A%0ASaya ingin memesan/bertanya:%0A- *Nama*: ${encodeURIComponent(nama)}%0A- *Produk*: ${encodeURIComponent(produk)}%0A- *Detail Pesanan*: ${encodeURIComponent(pesan)}%0A%0ATerima kasih!`;
    
    const urlWA = `https://wa.me/${nomorWA}?text=${textFormat}`;
    
    window.open(urlWA, '_blank');
}