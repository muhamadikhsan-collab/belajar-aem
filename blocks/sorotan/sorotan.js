import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  const diBagianAtas = block.closest('.section') === document.querySelector('main .section');

  [...block.children].forEach((baris, urutan) => {
    [...baris.children].forEach((kolom) => {
      const img = kolom.querySelector('picture img');
      if (img) {
        const utama = diBagianAtas && urutan === 0;
        const gambarBaru = createOptimizedPicture(img.src, img.alt, utama, [{ width: '750' }]);
        const imgBaru = gambarBaru.querySelector('img');

        // salin ukuran asli supaya browser bisa menyiapkan ruang
        ['width', 'height'].forEach((nama) => {
          if (img.hasAttribute(nama)) imgBaru.setAttribute(nama, img.getAttribute(nama));
        });
        // prioritaskan gambar pertama di bagian atas halaman
        if (utama) imgBaru.setAttribute('fetchpriority', 'high');

        img.closest('picture').replaceWith(gambarBaru);
        kolom.classList.add('sorotan-gambar');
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