import { createOptimizedPicture } from '../../scripts/aem.js';

export default function decorate(block) {
  [...block.children].forEach((baris) => {
    [...baris.children].forEach((kolom) => {
      const img = kolom.querySelector('picture img');
      if (img) {
        const gambarBaru = createOptimizedPicture(img.src, img.alt, false, [{ width: '750' }]);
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