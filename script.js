const kemejaData = {
    'american': {
        name: 'American Drill',
        desc: 'Serat kain bergaris miring tebal, awet, dan kokoh.',
        pendek: 135000,
        panjang: 150000
    },
    'ripstop': {
        name: 'Ripstop',
        desc: 'Tenunan berkotak khusus tahan sobek outdoor.',
        pendek: 140000,
        panjang: 155000
    },
    'taipan': {
        name: 'Taipan Tropical',
        desc: 'Campuran katun halus, sangat adem dan tidak mudah kusut.',
        pendek: 145000,
        panjang: 160000
    },
    'kanvas': {
        name: 'Kanvas',
        desc: 'Tekstur klasik kokoh, gaya rugged & tactical.',
        pendek: 150000,
        panjang: 165000
    },
    'nagata': {
        name: 'Nagata Drill',
        desc: 'Kelas tertinggi katun dominan, dingin & anti-pudar.',
        pendek: 170000,
        panjang: 185000
    }
};

const otherProductsData = {
    'bendera': {
        name: 'Bendera Printing Custom',
        unit: '(100x100cm)',
        options: {
            'standar': { name: 'Standar', price: 65000, desc: 'Bahan ringan berkibar cepat.' },
            'premium': { name: 'Premium', price: 90000, desc: 'Warna tajam tahan cuaca outdoor.' },
            'medium': { name: 'Medium', price: 120000, desc: 'Kain tebal premium 2 sisi pekat.' }
        }
    },
    'stiker': {
        name: 'Sticker Pack Custom',
        unit: '(10x5cm)',
        options: {
            'standar': { name: 'Standar', price: 5000, desc: 'Bahan vinyl daya rekat baik.' },
            'premium': { name: 'Premium', price: 7000, desc: 'Vinyl tebal laminasi waterproof.' },
            'medium': { name: 'Medium', price: 10000, desc: 'Tahan cuaca ekstrem outdoor.' }
        }
    },
    'emblem': {
        name: 'Emblem Bordir Komputer',
        unit: '(Custom)',
        options: {
            'standar': { name: 'Standar', price: 15000, desc: 'Bordir benang rapi & kokoh.' },
            'premium': { name: 'Premium', price: 20000, desc: 'Bordir rapat padat mengkilap.' },
            'medium': { name: 'Medium 3D', price: 30000, desc: 'Bordir timbul tebal presisi tinggi.' }
        }
    },
    'tumbler': {
        name: 'Tumbler Stainless Steel',
        unit: '(500ml)',
        options: {
            'hitam': { name: 'Hitam Matte', price: 85000, desc: 'SUS304 tahan panas/dingin 12 jam.' },
            'putih': { name: 'Putih Bersih', price: 85000, desc: 'SUS304 tahan panas/dingin 12 jam.' },
            'chrome': { name: 'Chrome Metallic', price: 85000, desc: 'SUS304 tahan panas/dingin 12 jam.' }
        }
    }
};

function rizkanSwitchTab(tabId, el) {
    const tabs = document.querySelectorAll('.rizkan_page_tab');
    tabs.forEach(tab => {
        tab.classList.remove('rizkan_page_active');
        tab.style.display = 'none';
    });

    const links = document.querySelectorAll('.rizkan_nav_link');
    links.forEach(link => link.classList.remove('rizkan_nav_active'));

    const activeTab = document.getElementById(tabId);
    if(activeTab) {
        activeTab.classList.add('rizkan_page_active');
        activeTab.style.display = 'block';
    }

    if(el) {
        el.classList.add('rizkan_nav_active');
    }

    window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant'
    });
}

function rizkanSendDirectMessage(e) {
    e.preventDefault();
    const name = document.getElementById('contact_name').value;
    const subject = document.getElementById('contact_subject').value;
    const msg = document.getElementById('contact_msg').value;

    const wa = "6282118307687";
    const waText = `Halo Admin Rizkan Fauzi,%0A%0ASaya ingin berkonsultasi / memesan:%0A- *Nama*: ${encodeURIComponent(name)}%0A- *Kebutuhan*: ${encodeURIComponent(subject)}%0A- *Pesan*: "${encodeURIComponent(msg)}"%0A%0ATerima kasih!`;

    window.open(`https://wa.me/${wa}?text=${waText}`, '_blank');
}

function updateKemejaPendek() {
    const key = document.getElementById('select_bahan_pendek').value;
    const item = kemejaData[key];
    const size = document.getElementById('size_work_pendek').value;
    let price = item.pendek;
    if(size === 'XXL') price += 10000;
    document.getElementById('price_k_pendek').innerText = 'Rp ' + price.toLocaleString('id-ID');
}

function updateKemejaPanjang() {
    const key = document.getElementById('select_bahan_panjang').value;
    const item = kemejaData[key];
    const size = document.getElementById('size_work_panjang').value;
    let price = item.panjang;
    if(size === 'XXL') price += 10000;
    document.getElementById('price_k_panjang').innerText = 'Rp ' + price.toLocaleString('id-ID');
}

function orderKemejaWA(type) {
    const isPendek = type === 'pendek';
    const selectId = isPendek ? 'select_bahan_pendek' : 'select_bahan_panjang';
    const sizeId = isPendek ? 'size_work_pendek' : 'size_work_panjang';
    const key = document.getElementById(selectId).value;
    const size = document.getElementById(sizeId).value;
    const item = kemejaData[key];
    const modelText = isPendek ? 'Workshirt Tangan Pendek' : 'Workshirt Tangan Panjang';
    let price = isPendek ? item.pendek : item.panjang;
    if(size === 'XXL') price += 10000;

    const wa = "6282118307687";
    const txt = `Halo Admin Rizkan Fauzi,%0A%0ASaya ingin memesan:%0A- *Produk*: ${encodeURIComponent(modelText)}%0A- *Size*: ${size}%0A- *Bahan*: ${encodeURIComponent(item.name)}%0A- *Harga*: Rp ${price.toLocaleString('id-ID')}%0A%0AMohon diproses ya. Terima kasih!`;
    
    window.open(`https://wa.me/${wa}?text=${txt}`, '_blank');
}

function orderKaosSpectraWA() {
    const size = document.getElementById('size_kaos_spectra').value;
    const color = document.getElementById('color_kaos_spectra').value;
    let price = 95000;
    if(size === 'XXL') price += 10000;

    const wa = "6282118307687";
    const txt = `Halo Admin Rizkan Fauzi,%0A%0ASaya ingin memesan:%0A- *Produk*: Kaos Custom Spectra%0A- *Size*: ${size}%0A- *Warna*: ${encodeURIComponent(color)}%0A- *Harga*: Rp ${price.toLocaleString('id-ID')}%0A%0AMohon diproses ya. Terima kasih!`;
    
    window.open(`https://wa.me/${wa}?text=${txt}`, '_blank');
}

function orderSportJacketWA() {
    const size = document.getElementById('size_sport_jacket').value;
    const color = document.getElementById('color_sport_jacket').value;
    let price = 195000;
    if(size === 'XXL') price += 15000;

    const wa = "6282118307687";
    const txt = `Halo Admin Rizkan Fauzi,%0A%0ASaya ingin memesan:%0A- *Produk*: Custom Sport Jacket (Perbas Jr)%0A- *Size*: ${size}%0A- *Warna/Model*: ${encodeURIComponent(color)}%0A- *Harga*: Rp ${price.toLocaleString('id-ID')}%0A%0AMohon diproses ya. Terima kasih!`;
    
    window.open(`https://wa.me/${wa}?text=${txt}`, '_blank');
}

function updateOtherProduct(productKey) {
    const optKey = document.getElementById(`select_${productKey}`).value;
    const data = otherProductsData[productKey].options[optKey];
    document.getElementById(`price_${productKey}`).innerText = 'Rp ' + data.price.toLocaleString('id-ID');
}

function orderOtherWA(productKey) {
    const pData = otherProductsData[productKey];
    const optKey = document.getElementById(`select_${productKey}`).value;
    const optData = pData.options[optKey];

    const wa = "6282118307687";
    const txt = `Halo Admin Rizkan Fauzi,%0A%0ASaya ingin memesan:%0A- *Produk*: ${encodeURIComponent(pData.name)}%0A- *Varian*: ${encodeURIComponent(optData.name)}%0A- *Harga*: Rp ${optData.price.toLocaleString('id-ID')} ${pData.unit}%0A%0AMohon diproses ya. Terima kasih!`;
    
    window.open(`https://wa.me/${wa}?text=${txt}`, '_blank');
}

let currentRating = 5;

function rizkanSetRating(starCount) {
    currentRating = starCount;
    document.getElementById('review_rating_val').value = starCount;

    const stars = document.querySelectorAll('.rizkan_star_rating span');
    stars.forEach((star, idx) => {
        if (idx < starCount) {
            star.classList.add('active');
        } else {
            star.classList.remove('active');
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    rizkanSetRating(5);
});

function rizkanAddReview(e) {
    e.preventDefault();
    const name = document.getElementById('review_name').value;
    const text = document.getElementById('review_text').value;
    const rating = currentRating;
    const starsText = '★'.repeat(rating) + '☆'.repeat(5 - rating);

    const container = document.getElementById('rizkan_review_container');
    const newCard = document.createElement('div');
    newCard.className = 'rizkan_review_card';
    newCard.innerHTML = `
        <div style="color: #ffc107; font-size: 16px; margin-bottom: 8px;">${'★'.repeat(rating)}</div>
        <p>"${encodeHTML(text)}"</p>
        <div class="rizkan_review_user">- ${encodeHTML(name)}</div>
    `;
    container.prepend(newCard);

    const wa = "6282118307687";
    const waText = `Halo Admin Rizkan Fauzi,%0A%0AUlasan Website:%0A- *Nama*: ${encodeURIComponent(name)}%0A- *Rating*: ${rating}/5 (${encodeURIComponent(starsText)})%0A- *Ulasan*: "${encodeURIComponent(text)}"`;
    
    window.open(`https://wa.me/${wa}?text=${waText}`, '_blank');
    document.getElementById('rizkan_review_form').reset();
    rizkanSetRating(5);
}

function encodeHTML(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function rizkanCalculateFlagPrice() {
    const basePrice = parseFloat(document.getElementById('flag_type').value);
    const p = parseFloat(document.getElementById('flag_p').value);
    const l = parseFloat(document.getElementById('flag_l').value);
    const res = document.getElementById('flag_calc_result');

    if (!p || !l || p < 100 || l < 100) {
        res.style.display = 'block';
        res.style.backgroundColor = '#ff3e3e';
        res.style.color = '#ffffff';
        res.innerHTML = 'Minimal ukuran 100cm x 100cm!';
        return;
    }

    const extraP = Math.max(0, Math.ceil((p - 100) / 50));
    const extraL = Math.max(0, Math.ceil((l - 100) / 50));
    const totalPrice = basePrice + ((extraP + extraL) * (basePrice * 0.5));

    res.style.display = 'block';
    res.style.backgroundColor = '#25d366';
    res.style.color = '#ffffff';
    res.innerHTML = `Estimasi Harga Bendera (${p}x${l}cm): <br><span style="font-size:22px;">Rp ${totalPrice.toLocaleString('id-ID')}</span>`;
}

function rizkanCalculateStickerPrice() {
    const basePrice = parseFloat(document.getElementById('sticker_type').value);
    const p = parseFloat(document.getElementById('sticker_p').value);
    const l = parseFloat(document.getElementById('sticker_l').value);
    const res = document.getElementById('sticker_calc_result');

    if (!p || !l || p < 10 || l < 5) {
        res.style.display = 'block';
        res.style.backgroundColor = '#ff3e3e';
        res.style.color = '#ffffff';
        res.innerHTML = 'Minimal ukuran 10cm x 5cm!';
        return;
    }

    const extraP = Math.max(0, Math.ceil((p - 10) / 5));
    const extraL = Math.max(0, Math.ceil((l - 5) / 5));
    const totalPrice = basePrice + ((extraP + extraL) * (basePrice * 0.5));

    res.style.display = 'block';
    res.style.backgroundColor = '#25d366';
    res.style.color = '#ffffff';
    res.innerHTML = `Estimasi Harga Stiker (${p}x${l}cm): <br><span style="font-size:22px;">Rp ${totalPrice.toLocaleString('id-ID')}</span>`;
}

function rizkanToggleTheme() {
    const body = document.body;
    const btn = document.getElementById('rizkan_theme_toggle');
    if (body.classList.contains('dark-theme')) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
        btn.innerText = '🌙 Dark Mode';
    } else {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
        btn.innerText = '☀️ Light Mode';
    }
}

function rizkanFilterCategory(cat, el) {
    const items = document.querySelectorAll('.rizkan_card_item');
    const btns = document.querySelectorAll('.rizkan_filter_btn');

    btns.forEach(btn => btn.classList.remove('rizkan_active'));
    if(el) el.classList.add('rizkan_active');

    items.forEach(item => {
        if (cat === 'all' || item.classList.contains(cat)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}