const wisataData = [
  {
    nama: "Pantai Kuta",
    lokasi: "Badung",
    kategori: "Pantai",
    deskripsi: "Pantai paling populer di Bali dengan pasir putih dan ombak cocok untuk berselancar.",
    gambar: "https://upload.wikimedia.org/wikipedia/commons/b/bf/Pantai_Kuta_sejuta_cinta.jpg"
  },
  {
    nama: "Tanah Lot",
    lokasi: "Tabanan",
    kategori: "Budaya",
    deskripsi: "Pura di atas batu karang yang menjadi ikon wisata budaya dan spiritual di Bali.",
    gambar: "https://upload.wikimedia.org/wikipedia/commons/8/8d/TanahLot_2014.JPG"
  },
  {
    nama: "Gunung Batur",
    lokasi: "Kintamani, Bangli",
    kategori: "Gunung",
    deskripsi: "Gunung berapi aktif dengan panorama sunrise yang memukau di puncaknya.",
    gambar: "https://asset.kompas.com/crops/yE3wdwKbmcDyPCooW9FR6r-Zc_U=/41x0:995x636/750x500/data/photo/2022/01/27/61f28887118bc.png"
  },
  {
    nama: "Ubud Monkey Forest",
    lokasi: "Gianyar",
    kategori: "Budaya",
    deskripsi: "Hutan lindung dengan ratusan monyet dan suasana alam yang asri.",
    gambar: "https://divetip.com/wp-content/uploads/2020/05/monkey_cover.jpg"
  },
  {
    nama: "Pantai Pandawa",
    lokasi: "Kuta Selatan",
    kategori: "Pantai",
    deskripsi: "Pantai tersembunyi dengan tebing tinggi dan air laut yang jernih.",
    gambar: "https://img.okezone.com/content/2024/10/03/408/3070656/pantai_pandawa_dari_pantai_rahasia_hingga_destinasi_favorit_di_bali-Rqvn_large.jpg"
  },
  {
    nama: "Pura Besakih",
    lokasi: "Karangasem",
    kategori: "Sejarah",
    deskripsi: "Pura terbesar di Bali yang dikenal sebagai 'Ibu' dari semua pura'.",
    gambar: "https://blue.kumparan.com/image/upload/fl_progressive,fl_lossy,c_fill,f_auto,q_auto:best,w_640/v1634025439/01hf5z90qkhyqm48e77r7j9ttf.jpg"
  },
  {
    nama: "Desa Panglipuran",
    lokasi: "Bangli",
    kategori: "Sejarah",
    deskripsi: "Desa yang terkenal karena kelestarian budaya dan kebersihannya.",
    gambar: "https://instiki.ac.id/wp-content/uploads/2022/05/Penglipuran1-1-2048x1285.jpg"
  },
  {
    nama: "Gunung Agung",
    lokasi: "Karangasem",
    kategori: "Gunung",
    deskripsi: "Gunung ini memiliki kawah yang sangat besar dan sangat dalam yang kadang-kadang mengeluarkan asap dan uap air.",
    gambar: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS48x5xLAHjG0TWJE75shmXU9o_gUp-YUlDm62jhEZkG8qzEmKH"
  }
];

//elemen dari html
const wisataContainer = document.getElementById("wisataContainer");
const favoriteContainer = document.getElementById("favoriteContainer");
const searchInput = document.getElementById("searchInput");
const categoryButtons = document.querySelectorAll(".category-btn");

//menampilkan card wisata di halaman web
function renderWisata(data) {
  wisataContainer.innerHTML = "";
  
  //jika kata kunci tidak ditemukan, muncul pesan
  if (data.length === 0) {
    wisataContainer.innerHTML = "<p>Wisata tidak ditemukan.</p>";
    return;
  }

//setiap wisata jadi punya card satu"
  data.forEach((w) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${w.gambar}" alt="${w.nama}">
      <div class="card-content">
        <h3>${w.nama}</h3>
        <p>${w.lokasi}</p>
        <button class="detail-btn">Detail</button>
        <button class="fav-btn">Favorite</button>
      </div>
    `;

    //tombol click detail dan favorite
    card.querySelector(".detail-btn").addEventListener("click", () => showDetail(w));
    card.querySelector(".fav-btn").addEventListener("click", () => addFavorite(w));

    wisataContainer.appendChild(card);
  });
}

//menampilkan detail
function showDetail(w) {
  const modal = document.getElementById("detailModal");
  document.getElementById("modalImage").src = w.gambar;
  document.getElementById("modalName").textContent = w.nama;
  document.getElementById("modalLocation").textContent = w.lokasi;
  document.getElementById("modalDesc").textContent = w.deskripsi;
  modal.classList.remove("hidden");
}

document.querySelector(".close-btn").addEventListener("click", () => {
  document.getElementById("detailModal").classList.add("hidden");
});


//menambahkan wisata ke favorite
function addFavorite(w) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  
  if (!favorites.find(f => f.nama === w.nama)) {
    favorites.push(w);
    localStorage.setItem("favorites", JSON.stringify(favorites));
    renderFavorite();
  }
}

//menghapus wisata dari favorite
function removeFavorite(nama) {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites = favorites.filter(f => f.nama !== nama);
  localStorage.setItem("favorites", JSON.stringify(favorites));
  renderFavorite();
}

//menampilkan wisata favorite
function renderFavorite() {
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favoriteContainer.innerHTML = "";

  favorites.forEach((f) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${f.gambar}" alt="${f.nama}">
      <div class="card-content">
        <h3>${f.nama}</h3>
        <p>${f.lokasi}</p>
        <button class="remove-fav-btn">Hapus Favorite</button>
      </div>
    `;

    card.querySelector(".remove-fav-btn").addEventListener("click", () => {
      removeFavorite(f.nama);
    });

    favoriteContainer.appendChild(card);
  });
}

//untuk search
searchInput.addEventListener("input", (e) => {
  const keyword = e.target.value.toLowerCase();
  const filtered = wisataData.filter(w => w.nama.toLowerCase().includes(keyword));
  renderWisata(filtered);
});

//tombol kategori
categoryButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    categoryButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const category = btn.dataset.category;
    const filtered = category === "all"
      ? wisataData
      : wisataData.filter(w => w.kategori === category);

    renderWisata(filtered);
  });
});

renderWisata(wisataData);
renderFavorite();
