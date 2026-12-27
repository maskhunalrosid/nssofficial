/* =====================================================
   NEGERI SAYUR SUKOMAKMUR
   Ganti nomor WA admin & harga cukup di bagian ini
===================================================== */
const WA_ADMIN = '6287718676121';

/* ---------- DATA PAKET ---------- */
const PAKET = [
  // Ojek
  {jenis:'ojek', nama:'Ojek Reguler', label:'OJEK WISATA', badge:'Standar', harga:40000,
   desc:'Antar-jemput santai titik utama Sukomakmur.',
   fasilitas:['Sukomakmur PP','Helm Aman Resmi']},
  {jenis:'ojek', nama:'Paket 1', label:'OJEK WISATA', badge:'2 Titik', harga:100000,
   desc:'Jelajah terasering sayur dan desa warna-warni Sumbing.',
   fasilitas:['Sukomakmur','Nepal Van Java']},
  {jenis:'ojek', nama:'Paket 2', label:'OJEK WISATA', badge:'3 Titik', harga:150000,
   desc:'Paket komplit terasering, desa wisata, dan air terjun.',
   fasilitas:['Sukomakmur','Nepal Van Java','Curug Silawe']},
  {jenis:'ojek', nama:'Paket 3', label:'OJEK WISATA', badge:'⭐ FAVORIT', harga:180000, favorit:true,
   desc:'Rute terlaris 4 spot sunrise & panorama terbaik Magelang.',
   fasilitas:['Sukomakmur','Nepal Van Java','Mangli Sky View','Silancur Highland']},
  {jenis:'ojek', nama:'Paket 4', label:'OJEK WISATA', badge:'5 Titik', harga:240000,
   desc:'Jelajah maksimal seluruh spot wisata lereng Gunung Sumbing.',
   fasilitas:['Sukomakmur','Nepal Van Java','Mangli Sky View','Silancur & Silawe']},

  // Jeep
  {jenis:'jeep', nama:'Paket 1', label:'JEEP 4X4', badge:'3 Titik', harga:500000,
   desc:'Jelajah terasering sayur, Nepal Van Java, dan jalur viral.',
   fasilitas:['Sukomakmur','Nepal Van Java','Jalan Viral']},
  {jenis:'jeep', nama:'Paket 2', label:'JEEP 4X4', badge:'2 Titik', harga:500000,
   desc:'Panorama ketinggian Silancur Highland dan Siguede.',
   fasilitas:['Silancur Highland','Wanamukti Siguede']},
  {jenis:'jeep', nama:'Paket 3', label:'JEEP 4X4', badge:'3 Titik', harga:500000,
   desc:'Kesejukan terasering, hutan pinus, dan jalur viral.',
   fasilitas:['Sukomakmur','Hutan Pinus','Jalan Viral']},
  {jenis:'jeep', nama:'Paket 4', label:'JEEP 4X4', badge:'4 Titik', harga:650000,
   desc:'Eksplorasi lengkap terasering, Nepal, viral, & Silancur.',
   fasilitas:['Sukomakmur','Jalan Viral','Silancur Highland','Nepal Van Java']},
  {jenis:'jeep', nama:'Paket 5', label:'JEEP 4X4', badge:'⭐ FAVORIT', harga:950000, favorit:true,
   desc:'Trip terlengkap 6 destinasi favorit lereng Sumbing.',
   fasilitas:['Sukomakmur','Nepal Van Java','Silancur Highland','Wanamukti & Pinus']},
  {jenis:'jeep', nama:'Paket 6', label:'JEEP 4X4', badge:'7 Titik', harga:1000000,
   desc:'Grand adventure 6 titik wisata + air terjun alami.',
   fasilitas:['Sukomakmur & Nepal','Viral & Silancur','Wanamukti & Pinus','+ Air Terjun']},

  // Dokumentasi
  {jenis:'dok', nama:'Foto Kamera DSLR', label:'DOKUMENTASI', badge:'1 Jam', harga:150000,
   desc:'Sesi foto estetik keliling terasering sayur.',
   fasilitas:['1 Jam Sesi Bebas','All File G-Drive','15 Foto Diedit Estetik']},
  {jenis:'dok', nama:'Video Drone 4K', label:'DOKUMENTASI', badge:'⭐ POPULER', harga:350000, favorit:true,
   desc:'Cinematic aerial video terasering geometris dari angkasa.',
   fasilitas:['Pilot Drone Bersertifikat','Video 4K Jernih Stabil','1 Video Reels/TikTok Siap']},
     {jenis:'dok', nama:'Bronze', label:'DOKUMENTASI', badge:'Sukomakmur - Nepal', harga:800000,
   desc:'Drone + foto + video, trip Sukomakmur sampai Nepal Van Java.',
   fasilitas:['Unlimited Shoot Sesuai Durasi','Semua Softfile','Include Video Pendek']},
  {jenis:'dok', nama:'Silver', label:'DOKUMENTASI', badge:'⭐ POPULER', harga:900000, favorit:true,
   desc:'Drone + foto + video, trip Nepal Van Java sampai Silancur.',
   fasilitas:['Unlimited Shoot Sesuai Durasi','Semua Softfile','Include Video Pendek']},
  {jenis:'dok', nama:'Gold', label:'DOKUMENTASI', badge:'3 Destinasi', harga:1200000,
   desc:'Drone + foto + video, trip Silancur, Nepal Van Java, dan Sukomakmur.',
   fasilitas:['Unlimited Shoot Sesuai Durasi','Semua Softfile','Include Video Pendek']},
];

/* Layanan tambahan yang cuma muncul di form booking */
const TAMBAHAN = [
  {nama:'Paket Foto Kamera DSLR / Mirrorless', harga:250000, satuan:'per sesi (1 jam)', grup:'📷 LAYANAN DOKUMENTASI & DRONE'},
  {nama:'Paket Foto & Video Cinematic Drone', harga:450000, satuan:'per sesi (1.5 jam)', grup:'📷 LAYANAN DOKUMENTASI & DRONE'},
  {nama:'Tiket Masuk Reguler Sukomakmur', harga:10000, satuan:'per orang', grup:'🎟 TIKET MASUK'},
];

const INFO_TAB = {
  ojek: {
    badge:'● LAYANAN RESMI PAGUYUBAN OJEK SUKOMAKMUR',
    judul:'Tarif Resmi Ojek Wisata',
    desc:'Pilihan transportasi lincah dan aman menyusuri jalur terasering lereng Gunung Sumbing bersama pengendara ojek lokal berizin resmi. Tarif transparan PP (Pulang-Pergi).',
    tarif:'TARIF PP',
    note:`<b>⚠ Ketentuan Tarif Resmi Ojek Wisata</b><ul>
      <li>Harga ojek belum termasuk Tiket Masuk obyek wisata.</li>
      <li>Daftar harga tersebut sudah termasuk PP (Pulang-Pergi).</li>
      <li>Jika ada oknum meminta lebih dari harga standar di atas, hubungi aduan resmi.</li></ul>
      <a class="aduan" href="https://wa.me/6287718676121" target="_blank">💬 Aduan: 0877-1867-6121</a>`
  },
  jeep: {
    badge:'● NEGERI SAYUR SUKOMAKMUR • ARMADA 4X4 RESMI',
    judul:'PRICE LIST JEEP',
    desc:'Pilihan paket jelajah lereng Gunung Sumbing dengan armada Jeep 4x4 resmi. Mengunjungi spot terasering sayur, Nepal Van Java, Silancur Highland, hingga air terjun alami.',
    tarif:'TARIF ARMADA (4–5 ORG)',
    note:`<b>Informasi & Fasilitas Sewa Jeep 4x4</b><ul>
      <li>Kapasitas armada maksimal 4 hingga 5 penumpang per unit mobil Jeep.</li>
      <li>Tarif sewa sudah termasuk driver berpengalaman, bahan bakar (BBM), dan spot foto terbaik.</li>
      <li>Tarif belum termasuk tiket masuk obyek wisata yang dikunjungi.</li>
      <li>Untuk rombongan / gathering (konvoi 5 - 15 armada), silakan konsultasikan langsung dengan Admin.</li></ul>
      <a class="aduan" style="background:#facc15;color:#111" href="https://wa.me/${WA_ADMIN}" target="_blank">💬 Konsultasi WA Jeep</a>`
  },
  dok: {
    badge:'● ABADIKAN MOMEN TERINDAH',
    judul:'Layanan Dokumentasi & Video Kreator',
    desc:'Jangan biarkan liburan Anda berlalu tanpa kenangan estetik. Fotografer lokal dan pilot drone kami siap mendokumentasikan momen terbaik Anda.',
    tarif:'TARIF SESI',
    note:`<b>Ketentuan Dokumentasi</b><ul>
      <li>File hasil foto & video dikirim melalui Google Drive.</li>
      <li>Disarankan booking H-1 agar jadwal fotografer aman.</li></ul>`
  }
};

/* ---------- BANTUAN ---------- */
const $ = id => document.getElementById(id);
const rp = n => 'Rp ' + n.toLocaleString('id-ID');
const namaLengkap = p =>
  p.jenis === 'ojek' ? (p.nama === 'Ojek Reguler' ? 'Ojek Reguler Sukomakmur' : 'Paket Ojek ' + p.nama.replace('Paket ','') + ' (' + p.fasilitas.join(', ') + ')')
  : p.jenis === 'jeep' ? 'Paket Jeep ' + p.nama.replace('Paket ','') + ' (' + p.fasilitas.join(', ') + ')'
  : p.nama;
const satuan = p => p.jenis === 'ojek' ? 'per motor (PP)' : p.jenis === 'jeep' ? 'per armada (maks 4-5 orang)' : 'per sesi';

/* ---------- MENU HAMBURGER ---------- */
$('btnMenu').onclick = () => {
  const menu = $('menu');
  menu.classList.toggle('hidden');
  $('btnMenu').textContent = menu.classList.contains('hidden') ? '☰' : '✕';
};
document.querySelectorAll('#menu a').forEach(a =>
  a.addEventListener('click', () => {
    $('menu').classList.add('hidden');
    $('btnMenu').textContent = '☰';
  }));

/* ---------- TAB PAKET ---------- */
function gantiTab(jenis) {
  const info = INFO_TAB[jenis];
  $('paket').dataset.aktif = jenis;
  $('paketBadge').textContent = info.badge;
  $('paketJudul').textContent = info.judul;
  $('paketJudul').style.color = jenis === 'jeep' ? '#facc15' : '#fff';
  $('paketDesc').textContent = info.desc;
  $('paketNote').innerHTML = info.note;
  document.querySelectorAll('.tab[data-tab]').forEach(t =>
    t.classList.toggle('active', t.dataset.tab === jenis));

  $('listPaket').innerHTML = PAKET
    .filter(p => p.jenis === jenis)
    .map(p => {
      const i = PAKET.indexOf(p);
      const kelasFav = p.favorit ? (jenis === 'jeep' ? 'favorit-jeep' : 'favorit') : '';
      return `<article class="card ${kelasFav}">
        <div class="card-top"><small>${p.label}</small>
          <span class="pill ${p.favorit ? 'fav' : ''}">${p.badge}</span></div>
        <h3>${p.nama}</h3>
        <p class="desc">${p.desc}</p>
        <ul>${p.fasilitas.map(f => `<li>${f}</li>`).join('')}</ul>
        <div class="tarif">${info.tarif}</div>
        <div class="harga">${rp(p.harga)}</div>
        <button class="pesan ${jenis === 'jeep' ? 'jeep' : ''} ${p.favorit && jenis === 'jeep' ? 'fav' : ''}"
          onclick="pilihPaket(${i})">Pesan</button>
      </article>`;
    }).join('');
}

/* ---------- FORM BOOKING ---------- */
const SEMUA = [
  ...PAKET.map(p => ({nama: namaLengkap(p), harga: p.harga, satuan: satuan(p),
    grup: p.jenis === 'ojek' ? '🛵 PAKET OJEK WISATA RESMI (PP)'
         : p.jenis === 'jeep' ? '🚙 SEWA JEEP ADVENTURE 4X4' : '📷 LAYANAN DOKUMENTASI & DRONE'})),
  ...TAMBAHAN
];

function isiPilihan(select) {
  let grupTerakhir = '';
  select.innerHTML = SEMUA.map((s, i) => {
    let html = '';
    if (s.grup !== grupTerakhir) {
      if (grupTerakhir) html += '</optgroup>';
      html += `<optgroup label="${s.grup}">`;
      grupTerakhir = s.grup;
    }
    return html + `<option value="${i}">${s.nama} - ${rp(s.harga)} (${s.satuan})</option>`;
  }).join('') + '</optgroup>';
}
isiPilihan($('layanan'));

const hariIni = new Date().toISOString().slice(0, 10);
$('tanggal').value = hariIni;

function hitung() {
  const total = SEMUA[$('layanan').value].harga * (+$('jumlah').value || 1);
  $('total').textContent = rp(total);
  return total;
}
$('layanan').onchange = hitung;
$('jumlah').oninput = hitung;
hitung();

function ubahJumlah(n) {
  $('jumlah').value = Math.max(1, (+$('jumlah').value || 1) + n);
  hitung();
}

function pilihPaket(i) {
  $('layanan').value = i;
  hitung();
  $('booking').scrollIntoView({behavior:'smooth'});
}

function kirimWA(baris) {
  window.open('https://wa.me/' + WA_ADMIN + '?text=' +
    encodeURIComponent(baris.join('\n')), '_blank');
}

function bookingCepat(e) {
  e.preventDefault();
  const s = SEMUA[$('qLayanan').value];
  kirimWA(['Halo Admin Negeri Sayur Sukomakmur, saya mau pesan.', '',
    'Layanan: ' + s.nama,
    'Tanggal: ' + $('qTanggal').value,
    'Jumlah: ' + $('qJumlah').value,
    'Estimasi: ' + rp(s.harga)]);
}

function booking() {
  if (!$('nama').value || !$('wa').value)
    return alert('Isi nama dan nomor WhatsApp dulu ya');
  const s = SEMUA[$('layanan').value];
  const kode = 'NSS-' + Date.now().toString().slice(-6);
  kirimWA(['Halo Admin Negeri Sayur Sukomakmur, saya mau booking.', '',
    'Kode: ' + kode,
    'Layanan: ' + s.nama,
    'Tanggal: ' + $('tanggal').value,
    'Jumlah: ' + $('jumlah').value,
    'Nama: ' + $('nama').value,
    'WA: ' + $('wa').value,
    'Catatan: ' + ($('catatan').value || '-'),
    'Estimasi: ' + rp(hitung())]);
}

/* ---------- GALERI ---------- */
const GALERI = [
  {img:'images/foto-landscape-3.jpeg', tag:'Spot Utama', kecil:'KETINGGIAN 1.300 MDPL',
   judul:'Hamparan Terasering Daun Bawang',
   teks:'Pola undakan bertingkat yang diolah rapi oleh petani lokal dengan latar belakang megah puncak Gunung Sumbing.',
   cadangan:'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1000'},
  {img:'images/foto-sunrise.jpg', kecil:'PAGI 05.30 WIB', judul:'Golden Sunrise Sumbing',
   cadangan:'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1000'},
  {img:'images/foto-jeep.jpg', kecil:'OFFROAD TOUR', judul:'Armada Jeep 4x4',
   cadangan:'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1000'},
  {img:'images/foto-landscape-6.jpg', kecil:'INSTAGRAMABLE', judul:'Gardu Pandang Estetik',
   cadangan:'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1000'},
  {img:'images/foto-landscape-2.jpg', kecil:'PANEN SEGAR', judul:'Sayuran Segar Lokal',
   cadangan:'https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=1000'},
];
$('listGaleri').innerHTML = GALERI.map(g => `
  <figure class="galeri">
    ${g.tag ? `<span class="tag">${g.tag}</span>` : ''}
    <img src="${g.img}" onerror="this.src='${g.cadangan}'">
    <figcaption><small>${g.kecil}</small><h3>${g.judul}</h3>
    ${g.teks ? `<p>${g.teks}</p>` : ''}</figcaption>
  </figure>`).join('');

/* ---------- GRAFIK PENGUNJUNG ---------- */
const DATA_GRAFIK = {
  harian:  [['Senin',320],['Selasa',280],['Rabu',350],['Kamis',420],['Jumat',560],['Sabtu',1250],['Minggu',1950]],
  bulanan: [['Jan',12000],['Feb',14000],['Mar',16500],['Apr',19000],['Mei',22000],['Jun',28000],
            ['Jul',34000],['Agt',31000],['Sep',26000],['Okt',24000],['Nov',32000],['Des',38500]]
};
function grafik(jenis) {
  $('tabHarian').classList.toggle('active', jenis === 'harian');
  $('tabBulanan').classList.toggle('active', jenis === 'bulanan');
  const data = DATA_GRAFIK[jenis];
  const maks = Math.max(...data.map(d => d[1]));
  $('chart').innerHTML = data.map(([label, nilai]) => `
    <div class="col ${nilai === maks ? 'puncak' : ''}" title="${label}: ${nilai.toLocaleString('id-ID')} Wisatawan">
      <i style="height:${Math.round(nilai / maks * 100)}%"></i><small>${label}</small>
    </div>`).join('');
}
grafik('harian');

/* ---------- TESTIMONI ---------- */
let ulasan = [
  {nama:'Farhan Maulana', kota:'Surakarta', bintang:5, tanggal:'21/11/2026',
   teks:'Akses jalan sudah bagus untuk motor dan mobil. Tips: pakai jaket karena angin pagi cukup dingin menusuk.'},
  {nama:'Maya Anggraini', kota:'Semarang', bintang:5, tanggal:'20/11/2026',
   teks:'Tiket masuk sangat terjangkau, warga desanya ramah, hasil foto dokumentasinya keren banget. Anak-anak juga betah diajak jalan-jalan di sini.'},
  {nama:'Rizky Ramadhan', kota:'Jakarta Selatan', bintang:5, tanggal:'19/11/2026',
   teks:'Sewa jeep adventure-nya seru banget! Drivernya ramah dan jago ambil foto di spot-spot terasering yang instagramable. Wajib coba!'},
  {nama:'Dian Kartika', kota:'Yogyakarta', bintang:5, tanggal:'18/11/2026',
   teks:'Pemandangan terasering sayurnya luar biasa hijau dan sejuk! Datang jam 6 pagi udaranya segar banget, serasa di Swiss versi Jawa Tengah.'},
];

function tampilUlasan() {
  $('ratingBars').innerHTML = [[5,94],[4,5],[3,1]].map(([b, persen]) => `
    <div class="rbar"><span>Bintang ${b}</span>
      <div class="bar"><i style="width:${persen}%"></i></div><span>${persen}%</span></div>`).join('');

  $('listUlasan').innerHTML = ulasan.map(u => `
    <article class="ulasan">
      <time>${u.tanggal}</time>
      <div class="stars">${'★'.repeat(u.bintang)}${'☆'.repeat(5 - u.bintang)}</div>
      <p>"${u.teks}"</p>
      <div class="orang"><span class="avatar">${u.nama[0]}</span>
        <div><b>${u.nama}</b><small>${u.kota} • Wisatawan Terverifikasi</small></div></div>
    </article>`).join('');
}
tampilUlasan();

/* Modal ulasan */
let bintangDipilih = 5;
function gambarBintang() {
  $('uBintang').innerHTML = [1,2,3,4,5].map(n =>
    `<span class="${n <= bintangDipilih ? 'aktif' : ''}" onclick="bintangDipilih=${n};gambarBintang()">★</span>`).join('');
}
function bukaModal()  { $('modal').classList.remove('hidden'); gambarBintang(); }
function tutupModal() { $('modal').classList.add('hidden'); }
function kirimUlasan() {
  if (!$('uNama').value || !$('uKota').value || !$('uTeks').value)
    return alert('Lengkapi nama, kota, dan ulasannya dulu ya');
  ulasan.unshift({
    nama: $('uNama').value, kota: $('uKota').value, teks: $('uTeks').value,
    bintang: bintangDipilih,
    tanggal: new Date().toLocaleDateString('id-ID')
  });
  tampilUlasan();
  tutupModal();
  $('ulasan').scrollIntoView({behavior:'smooth'});
}

/* ---------- LAIN-LAIN ---------- */
function salinAlamat() {
  navigator.clipboard.writeText(
    'Negeri Sayur Sukomakmur, Dusun Naden, Sukomakmur, Kec. Kajoran, Kabupaten Magelang, Jawa Tengah 56163');
  alert('Alamat berhasil disalin');
}

/* Efek tulisan ngetik */
const KATA = ['Golden Sunrise 1.300 mdpl', 'Jeep Adventure Lereng Sumbing',
  'Terasering Daun Bawang Eksotis', 'Dokumentasi Cinematic Drone 4K',
  'Wisata Keluarga Terbaik Magelang'];
let ki = 0, ci = 0, menghapus = false;
setInterval(() => {
  const teks = KATA[ki];
  $('typing').textContent = teks.slice(0, ci);
  if (!menghapus) { if (++ci > teks.length + 14) menghapus = true; }
  else if (--ci === 0) { menghapus = false; ki = (ki + 1) % KATA.length; }
}, 65);

/* Tampilkan tab ojek pertama kali */
gantiTab('ojek');
/* =====================================================
   CUACA NEGERI SAYUR SUKOMAKMUR
   Titik koordinat: -7.4190119, 110.0621174
   Sumber: Open-Meteo (gratis, tanpa API key)
===================================================== */
const LATITUDE  = -7.4190119;
const LONGITUDE = 110.0621174;

const KONDISI = {
  0:['☀️','Cerah'],
  1:['🌤️','Cerah Berawan'],
  2:['⛅','Berawan Sebagian'],
  3:['☁️','Mendung'],
  45:['🌫️','Berkabut'],
  48:['🌫️','Berkabut'],
  51:['🌦️','Gerimis Ringan'],
  53:['🌦️','Gerimis'],
  55:['🌦️','Gerimis Lebat'],
  61:['🌧️','Hujan Ringan'],
  63:['🌧️','Hujan'],
  65:['🌧️','Hujan Lebat'],
  80:['🌦️','Hujan Lokal'],
  81:['🌧️','Hujan'],
  82:['⛈️','Hujan Sangat Lebat'],
  95:['⛈️','Hujan Petir'],
  96:['⛈️','Hujan Petir'],
  99:['⛈️','Hujan Petir']
};

const kondisiCuaca = kode => KONDISI[kode] || ['🌤️', 'Berawan'];

async function muatCuaca() {
  try {
    const url = 'https://api.open-meteo.com/v1/forecast'
      + '?latitude=' + LATITUDE
      + '&longitude=' + LONGITUDE
      + '&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m'
      + '&daily=weather_code,temperature_2m_max,temperature_2m_min'
      + '&forecast_days=3'
      + '&timezone=Asia%2FJakarta';

    const respon = await fetch(url);
    const data = await respon.json();
    const sekarang = data.current;
    const [ikon, teks] = kondisiCuaca(sekarang.weather_code);

    $('cuacaIkon').textContent    = ikon;
    $('cuacaSuhu').textContent    = Math.round(sekarang.temperature_2m) + '°C';
    $('cuacaKondisi').textContent = teks + ' di Sukomakmur';
    $('cuacaLembab').textContent  = sekarang.relative_humidity_2m + '%';
    $('cuacaAngin').textContent   = Math.round(sekarang.wind_speed_10m) + ' km/j';
    $('cuacaRasa').textContent    = Math.round(sekarang.apparent_temperature) + '°C';

    const namaHari = ['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];

    $('cuacaHari').innerHTML = data.daily.time.map((tanggal, i) => {
      const [ikonHari] = kondisiCuaca(data.daily.weather_code[i]);
      const label = i === 0
        ? 'Hari ini'
        : namaHari[new Date(tanggal + 'T00:00:00').getDay()];

      return `<div>
        <span>${ikonHari}</span>
        <b>${Math.round(data.daily.temperature_2m_min[i])}° - ${Math.round(data.daily.temperature_2m_max[i])}°</b>
        <small>${label}</small>
      </div>`;
    }).join('');

  } catch (error) {
    $('cuacaIkon').textContent = '⚠️';
    $('cuacaKondisi').textContent = 'Cuaca gagal dimuat, cek koneksi internet';
  }
}

muatCuaca();
setInterval(muatCuaca, 30 * 60 * 1000); // perbarui otomatis tiap 30 menit