// ===============================
// DATA PRODUK
// ===============================

const products = {

    super: {

        title: "Citra Paint Super",

        badge: "🟢 Ekonomis",

        image: "images/supers.jpg",

        description: "Cat tembok ekonomis dengan hasil akhir halus dan pilihan warna yang beragam.",

        features:[
    "Cepat Kering",
    "Warna Tahan Lama",
    "Daya Tutup Baik",
    "Mudah Dibersihkan"
],

sizes:[
    "1 Kg",
    "5 Kg",
    "25 Kg"
],

        colors: [

    {
        name: "Putih Bersih",
        code: "#FFFFFF"
    },

    {
        name: "Cream Hangat",
        code: "#F5F5DC"
    },

    {
        name: "Beige",
        code: "#C2B280"
    },

    {
        name: "Sage Green",
        code: "#A9B388"
    },

    {
        name: "Ocean Blue",
        code: "#6FA8DC"
    },

    {
        name: "Mocha Brown",
        code: "#8D6E63"
    }

]
    },

    istimewa: {

        title: "Citra Paint Istimewa",

        badge: "👑 Premium",

        image: "images/istimewas.jpg",

        description: "Cat premium untuk interior maupun eksterior dengan daya tutup lebih baik.",

        features:[
    "Anti Jamur",
    "Warna Lebih Pekat",
    "Mudah Dibersihkan",
    "Premium Quality"
],

sizes:[
    "1 Kg",
    "5 Kg",
    "25 Kg"
],

        colors: [

    {
        name:"Putih Premium",
        code:"#FFFFFF"
    },

    {
        name:"Ivory",
        code:"#E8DDC8"
    },

    {
        name:"Gold Sand",
        code:"#D4AF37"
    },

    {
        name:"Olive Green",
        code:"#7A9E7E"
    },

    {
        name:"Concrete Grey",
        code:"#8A8A8A"
    },

    {
        name:"Deep Ocean",
        code:"#2F5D62"
    }

]

    },

    watershield: {

        title: "Citra Paint Watershield",

        badge: "💧 Waterproof",

        image: "images/watershields.jpg",

        description: "Perlindungan maksimal terhadap air dan cuaca untuk dinding luar bangunan.",

        features:[
    "Waterproof",
    "Anti Lumut",
    "Tahan Cuaca",
    "Cocok Eksterior"
],

sizes:[
    "1 Kg",
    "5 Kg",
    "20 Kg"
],
        colors:[

    {
        name:"Pure White",
        code:"#FFFFFF"
    },

    {
        name:"Silver Grey",
        code:"#BFC9CA"
    },

    {
        name:"Steel Grey",
        code:"#5D6D7E"
    },

    {
        name:"Forest Green",
        code:"#7FB77E"
    },

    {
        name:"Sky Blue",
        code:"#5DADE2"
    },

    {
        name:"Dark Brown",
        code:"#784212"
    }

]

    }

};


// ===============================
// AMBIL ELEMENT
// ===============================

const modal = document.getElementById("productModal");

const modalImage = document.getElementById("modalImage");

const modalTitle = document.getElementById("modalTitle");

const modalDescription = document.getElementById("modalDescription");

const modalColors = document.getElementById("modalColors");

const closeModal = document.querySelector(".close-modal");

const modalBadge = document.getElementById("modalBadge");




// ===============================
// BUKA MODAL
// ===============================

function openModal(productName){

    const product = products[productName];

    // Gambar
    modalImage.src = product.image;
    modalImage.alt = product.title;

    // Judul
    modalTitle.textContent = product.title;

    // Deskripsi
    modalDescription.textContent = product.description;

    // Badge
    modalBadge.textContent = product.badge;

    // Warna
    modalColors.innerHTML = "";

    product.colors.forEach(color => {

        const item = document.createElement("div");

        item.className = "color-item";

        item.innerHTML = `
            <div class="color-dot" style="background:${color.code}"></div>
            <span>${color.name}</span>
        `;

        modalColors.appendChild(item);

    });

    // ===============================
    // WHATSAPP
    // ===============================

    const whatsapp = document.getElementById("modalWhatsapp");

    whatsapp.href =
        `https://wa.me/6285930466688?text=${encodeURIComponent(
            `Halo Citra Paint 👋

Saya tertarik dengan produk *${product.title}*.

Boleh minta informasi lebih lanjut mengenai produk ini? Terima kasih.`
        )}`;

    whatsapp.target = "_blank";
    whatsapp.rel = "noopener noreferrer";

    // Tampilkan Modal
    modal.classList.add("active");

}

// ===============================
// TUTUP MODAL
// ===============================

closeModal.onclick = () => {

    modal.classList.remove("active");

}

window.onclick = function(e){

    if(e.target === modal){

        modal.classList.remove("active");

    }

}
