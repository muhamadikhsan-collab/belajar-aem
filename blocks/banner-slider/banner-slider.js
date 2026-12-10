const gerak = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

function buatTombol(kelas, teks, label) {
  const tombol = document.createElement('button');
  tombol.type = 'button';
  tombol.className = kelas;
  tombol.setAttribute('aria-label', label);
  tombol.textContent = teks;
  return tombol;
}

export default function decorate(block) {
  // varian "bingkai": teks sudah ada di dalam gambar, tombol ditaruh di pita bawah bingkai
  const bingkai = block.classList.contains('bingkai');
  const trek = document.createElement('ul');
  trek.className = 'banner-trek';
  const tautanSlide = [];

  [...block.children].forEach((baris) => {
    const gambar = baris.querySelector('picture');
    if (!gambar) return; // baris tanpa gambar dilewati

    const kolomTeks = [...baris.children].find((kolom) => !kolom.querySelector('picture'));
    const slide = document.createElement('li');
    slide.className = 'banner-slide';
    slide.append(gambar);

    if (bingkai) {
      const tautan = kolomTeks?.querySelector('a') || null;
      if (tautan) tautan.classList.add('banner-tombol');
      tautanSlide.push(tautan);
    } else {
      const isi = document.createElement('div');
      isi.className = 'banner-isi';
      if (kolomTeks) isi.append(...kolomTeks.children);
      isi.querySelectorAll('a').forEach((a) => a.classList.add('banner-tombol'));
      slide.append(isi);
    }
    trek.append(slide);
  });

  const jumlah = trek.children.length;
  if (!jumlah) return;

  let aksi;
  if (bingkai) {
    aksi = document.createElement('div');
    aksi.className = 'banner-aksi';
    tautanSlide.forEach((tautan) => {
      const item = document.createElement('div');
      item.className = 'banner-aksi-item';
      if (tautan) item.append(tautan);
      aksi.append(item);
    });
  }

  const aktif = () => Math.round(trek.scrollLeft / (trek.clientWidth || 1));

  const keSlide = (i) => {
    const tujuan = (i + jumlah) % jumlah; // melingkar: setelah terakhir kembali ke pertama
    trek.scrollTo({ left: tujuan * trek.clientWidth, behavior: gerak() });
  };

  const daftarTitik = [...trek.children].map((_, i) => {
    const titik = buatTombol('', '', `Ke slide ${i + 1}`);
    titik.addEventListener('click', () => keSlide(i));
    return titik;
  });
  const penanda = document.createElement('div');
  penanda.className = 'banner-titik';
  penanda.append(...daftarTitik);

  const perbaruiTitik = () => {
    const sekarang = aktif();
    daftarTitik.forEach((titik, i) => {
      if (i === sekarang) titik.setAttribute('aria-current', 'true');
      else titik.removeAttribute('aria-current');
    });
    if (aksi) [...aksi.children].forEach((item, i) => { item.hidden = i !== sekarang; });
  };

  const sebelumnya = buatTombol('banner-panah banner-sebelumnya', '‹', 'Slide sebelumnya');
  const berikutnya = buatTombol('banner-panah banner-berikutnya', '›', 'Slide berikutnya');
  sebelumnya.addEventListener('click', () => keSlide(aktif() - 1));
  berikutnya.addEventListener('click', () => keSlide(aktif() + 1));

  trek.addEventListener('scroll', perbaruiTitik, { passive: true });
  new ResizeObserver(perbaruiTitik).observe(trek);

  // geser otomatis: berhenti saat disentuh/difokus, di luar layar, atau jika animasi dimatikan
  let timer;
  let dijeda = false;
  let terlihat = false;
  const aturGeserOtomatis = () => {
    clearInterval(timer);
    const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!terlihat || dijeda || jumlah < 2 || kurangiGerak) return;
    timer = setInterval(() => {
      if (!document.hidden) keSlide(aktif() + 1);
    }, 6000);
  };
  block.addEventListener('pointerenter', () => { dijeda = true; aturGeserOtomatis(); });
  block.addEventListener('pointerleave', () => { dijeda = false; aturGeserOtomatis(); });
  block.addEventListener('focusin', () => { dijeda = true; aturGeserOtomatis(); });
  block.addEventListener('focusout', () => { dijeda = false; aturGeserOtomatis(); });
  new IntersectionObserver(([entri]) => {
    terlihat = entri.isIntersecting;
    aturGeserOtomatis();
  }).observe(block);

  block.replaceChildren(trek, ...(aksi ? [aksi] : []), ...(jumlah > 1 ? [sebelumnya, berikutnya, penanda] : []));
  perbaruiTitik();
}
