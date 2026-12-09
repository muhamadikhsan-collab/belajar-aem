import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const diBagianAtas = block.closest('.section') === document.querySelector('main .section');

  [...block.children].forEach((baris, urutan) => {
    [...baris.children].forEach((kolom) => {
      const img = kolom.querySelector('picture img');
      if (img) {
        const pembungkus = img.closest('p'); // BARU: simpan <p> pembungkus gambar
        const utama = diBagianAtas && urutan === 0;
        const gambarBaru = createOptimizedPicture(img.src, img.alt, utama, [{ width: '750' }]);
        const imgBaru = gambarBaru.querySelector('img');

        ['width', 'height'].forEach((nama) => {
          if (img.hasAttribute(nama)) imgBaru.setAttribute(nama, img.getAttribute(nama));
        });
        if (utama) imgBaru.setAttribute('fetchpriority', 'high');

        img.closest('picture').replaceWith(gambarBaru);
        pembungkus?.classList.add('sorotan-foto'); // BARU: <p> berisi gambar
        kolom.classList.add('sorotan-gambar');
        kolom.querySelectorAll('p:not(.sorotan-foto)').forEach((p) => p.classList.add('sorotan-keterangan')); // BARU
        baris.prepend(kolom);
      } else if (kolom.textContent.trim()) {
        kolom.classList.add('sorotan-teks');
      } else {
        kolom.remove();
      }
    });

    if (!baris.children.length) baris.remove();
  });
}