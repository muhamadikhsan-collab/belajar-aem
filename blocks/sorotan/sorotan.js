export default function decorate(block) {
    [...block.children].forEach((baris) => {
        [...baris.children].forEach((kolom) => {
            if (kolom.querySelector('picture')){
                kolom.classList.add('sorotan-gambar');
                baris.prepend(kolom);
            } else if (kolom.textContent.trim()) {
                kolom.classList.add('sorotan-text');
            } else {
                kolom.remove();
            }
        });

        if(baris.children.length) baris.remove();
    });
}