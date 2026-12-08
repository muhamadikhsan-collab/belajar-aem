export default function decorate(block) {
    const [gambar, teks] = block.firstElementChild.children;
    gambar.classList.add('sorotan-gambar');
    teks.classList.add('sorotan-teks');
}