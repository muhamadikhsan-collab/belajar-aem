export default function decorate(block) {
    const daftar = document.createElement('ul');

    [...block.children].forEach((baris) => {
        const gambar = baris.querySelector('picture');
        const link = baris.querySelector('a');
        if (!link) return;
        
        const item = document.createElement('li');
        const kartu = document.createElement('a');
        const label = document.createElement('span');
        kartu.href = link.href;
        label.textContent = link.textContent;
        if (gambar) kartu.append(gambar);
        kartu.append(label);
        item.append(kartu);
        daftar.append(item);
    });

    block.replaceChildren(daftar);
}