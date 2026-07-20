
const grid = document.getElementById("catalogGrid");

function loadCatalog(data){

    grid.innerHTML="";

    data.forEach(item=>{

        grid.innerHTML +=`

<div class="catalog-card">

<div class="catalog-color"
style="background:${item.color};"></div>

<div class="catalog-info">

<span class="series-badge">
    ${item.series.toUpperCase()}
</span>
<h3>${item.code}</h3>

<p>${item.name}</p>

</div>

</div>

`;

    });

}

loadCatalog(catalog);
const search = document.getElementById("searchColor");

search.addEventListener("keyup", () => {

    const keyword = search.value.toLowerCase();

    const activeFilter = document.querySelector(".filter-btn.active").dataset.filter;

    let result = catalog;

    if(activeFilter !== "all"){

        result = result.filter(item => item.series === activeFilter);

    }

    result = result.filter(item =>

        item.code.toLowerCase().includes(keyword) ||

        item.name.toLowerCase().includes(keyword)

    );

    loadCatalog(result);

});
// ===============================
// FILTER KATALOG
// ===============================

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Hapus class active dari semua tombol
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Tambahkan active ke tombol yang diklik
        button.classList.add("active");

        const filter = button.dataset.filter;

        if (filter === "all") {

            loadCatalog(catalog);

        } else {

            const filtered = catalog.filter(item => item.series === filter);

            loadCatalog(filtered);

        }

    });

});