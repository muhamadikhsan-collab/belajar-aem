export default function decorate(block) {
  const intro = document.createElement('div');
  intro.className = 'slider-intro';

  const trek = document.createElement('ul');
  trek.className = 'slider-trek';

  [...block.children].forEach((baris) => {
    const gambar = baris.querySelector('picture');

    // baris tanpa gambar = pengantar
    if (!gambar) {
      intro.append(...baris.firstElementChild.children);
      return;
    }

    const kolomTeks = [...baris.children].find((kolom) => !kolom.querySelector('picture'));
    const link = kolomTeks?.querySelector('a');
    const kartu = document.createElement(link ? 'a' : 'div');
    if (link) kartu.href = link.href;

    const judul = document.createElement('p');
    judul.append(...(link ? link.childNodes : (kolomTeks?.querySelector('p')?.childNodes ?? [])));

    kartu.append(gambar, judul);
    const item = document.createElement('li');
    item.append(kartu);
    trek.append(item);
  });

  const sebelumnya = document.createElement('button');
  sebelumnya.type = 'button';
  sebelumnya.className = 'slider-tombol slider-sebelumnya';
  sebelumnya.setAttribute('aria-label', 'Kartu sebelumnya');
  sebelumnya.textContent = '‹';

  const berikutnya = document.createElement('button');
  berikutnya.type = 'button';
  berikutnya.className = 'slider-tombol slider-berikutnya';
  berikutnya.setAttribute('aria-label', 'Kartu berikutnya');
  berikutnya.textContent = '›';

  const area = document.createElement('div');
  area.className = 'slider-area';
  area.append(trek, sebelumnya, berikutnya);

  const gerak = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

  const geser = (arah) => {
    const item = trek.firstElementChild;
    if (!item) return;
    const lebar = item.getBoundingClientRect().width + 16; // 16 = jarak antar kartu
    trek.scrollBy({ left: arah * lebar, behavior: gerak() });
  };

  const perbaruiTombol = () => {
    sebelumnya.disabled = trek.scrollLeft <= 1;
    berikutnya.disabled = trek.scrollLeft + trek.clientWidth >= trek.scrollWidth - 1;
  };

  sebelumnya.addEventListener('click', () => geser(-1));
  berikutnya.addEventListener('click', () => geser(1));
  trek.addEventListener('scroll', perbaruiTombol, { passive: true });
  window.addEventListener('resize', perbaruiTombol);

  // geser dengan menyeret mouse
  let mulaiX = 0;
  let mulaiScroll = 0;
  let diseret = false;
  let bergeser = false;

  trek.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    diseret = true;
    bergeser = false;
    mulaiX = e.clientX;
    mulaiScroll = trek.scrollLeft;
    trek.classList.add('diseret');
  });

  window.addEventListener('pointermove', (e) => {
    if (!diseret) return;
    const selisih = e.clientX - mulaiX;
    if (Math.abs(selisih) > 5) bergeser = true;
    trek.scrollLeft = mulaiScroll - selisih;
  });

  const lepas = () => {
    diseret = false;
    trek.classList.remove('diseret');
  };
  window.addEventListener('pointerup', lepas);
  window.addEventListener('pointercancel', lepas);

  // setelah menyeret, jangan ikut membuka link kartu
  trek.addEventListener('click', (e) => {
    if (bergeser) {
      e.preventDefault();
      bergeser = false;
    }
  }, true);

  // matikan seret bawaan browser untuk gambar dan link
  trek.addEventListener('dragstart', (e) => e.preventDefault());

  block.replaceChildren(intro, area);
  // hitung ulang status tombol setiap ukuran trek berubah (termasuk saat pertama tampil)
  new ResizeObserver(perbaruiTombol).observe(trek);
  perbaruiTombol();
}