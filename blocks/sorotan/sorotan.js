export default function decorate(block) {
  [...block.children].forEach((baris) => {
    [...baris.children].forEach((kolom) => {
      if (kolom.querySelector('picture')) {
        kolom.classList.add('sorotan-gambar');
        baris.prepend(kolom); // gambar selalu di urutan pertama
      } else if (kolom.textContent.trim()) {
        kolom.classList.add('sorotan-teks');
      } else {
        kolom.remove(); // kolom kosong
      }
    });

    if (!baris.children.length) baris.remove(); // baris kosong
  });
}