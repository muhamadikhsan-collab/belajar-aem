// "18.372,00" (format Indonesia) -> 18372
function keAngka(teks) {
  return Number(teks.replace(/\./g, '').replace(',', '.')) || 0;
}

// 18372 -> "18.372,00"
function formatAngka(angka) {
  return angka.toLocaleString('id-ID', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// pembantu kecil supaya tidak mengulang 4 baris tiap membuat elemen
function buat(tag, kelas, teks) {
  const el = document.createElement(tag);
  if (kelas) el.className = kelas;
  if (teks) el.textContent = teks;
  return el;
}

export default function decorate(block) {
  // 1. baca data dari tabel yang ditulis author
  const data = [];
  let catatan = '';
  [...block.children].forEach((baris) => {
    const sel = [...baris.children];
    if (sel.length === 1) { // baris dengan satu sel = catatan kaki
      catatan = sel[0].textContent.trim();
      return;
    }
    const [bendera, kode, beli, jual] = sel;
    data.push({
      bendera: bendera.querySelector('picture'),
      kode: kode.textContent.trim(),
      beli: keAngka(beli?.textContent ?? ''),
      jual: keAngka(jual?.textContent ?? ''),
    });
  });
  if (!data.length) return;

  // 2. kalkulator (panel kiri)
  const MODE = ['beli', 'jual'];
  let mode = MODE[0];

  const tab = buat('div', 'kurs-tab');
  const tombolMode = MODE.map((nama) => {
    const tombol = buat('button', '', nama === 'beli' ? 'Beli' : 'Jual');
    tombol.type = 'button';
    return tombol;
  });
  tab.append(...tombolMode);

  const pilih = buat('select', 'kurs-kotak');
  data.forEach((d) => pilih.append(new Option(d.kode, d.kode)));
  const labelPilih = buat('label', 'kurs-bidang', 'Mata Uang');
  labelPilih.append(pilih);

  const nilai = buat('input', 'kurs-kotak');
  nilai.type = 'text';
  nilai.inputMode = 'decimal';
  nilai.placeholder = 'Contoh: 100';
  const labelNilai = buat('label', 'kurs-bidang', 'Nilai');
  labelNilai.append(nilai);

  const labelIdr = buat('div', 'kurs-bidang', 'Mata Uang');
  labelIdr.append(buat('output', 'kurs-kotak', 'IDR'));
  const hasil = buat('output', 'kurs-kotak', '-');
  const labelHasil = buat('label', 'kurs-bidang', 'Setara dalam Rupiah');
  labelHasil.append(hasil);

  const tombolHitung = buat('button', 'kurs-hitung', 'Hitung Sekarang');
  tombolHitung.type = 'submit';

  const barisAtas = buat('div', 'kurs-baris');
  barisAtas.append(labelPilih, labelNilai);
  const barisBawah = buat('div', 'kurs-baris');
  barisBawah.append(labelIdr, labelHasil);

  const form = buat('form', 'kurs-kalkulator');
  form.noValidate = true;
  form.append(tab, barisAtas, barisBawah, tombolHitung);
  if (catatan) form.append(buat('p', 'kurs-catatan', catatan));

  function segarkanTab() {
    tombolMode.forEach((tombol, i) => {
      tombol.setAttribute('aria-pressed', String(MODE[i] === mode));
    });
  }

  function hitung() {
    const kurs = data.find((d) => d.kode === pilih.value)?.[mode] ?? 0;
    const total = keAngka(nilai.value) * kurs;
    hasil.textContent = total
      ? total.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 2 })
      : '-';
  }

  tombolMode.forEach((tombol, i) => {
    tombol.addEventListener('click', () => {
      mode = MODE[i];
      segarkanTab();
      hitung();
    });
  });
  form.addEventListener('submit', (e) => {
    e.preventDefault(); // cegah halaman reload; Enter di input ikut memicu hitung
    hitung();
  });
  pilih.addEventListener('change', hitung);

  // 3. tabel kurs (panel kanan)
  const tabel = buat('table');
  tabel.innerHTML = '<thead><tr><th>Mata Uang</th><th>Beli</th><th>Jual</th></tr></thead>';
  const isi = buat('tbody');
  data.forEach((d) => {
    const kolomKode = buat('td', 'kurs-kode');
    if (d.bendera) kolomKode.append(d.bendera);
    kolomKode.append(buat('span', '', d.kode));
    const tr = buat('tr');
    tr.append(kolomKode, buat('td', '', formatAngka(d.beli)), buat('td', '', formatAngka(d.jual)));
    isi.append(tr);
  });
  tabel.append(isi);
  const gulir = buat('div', 'kurs-gulir');
  gulir.append(tabel);
  const panelTabel = buat('div', 'kurs-tabel');
  panelTabel.append(gulir);

  segarkanTab();
  block.replaceChildren(form, panelTabel);
}