export default async function decorate(block) {
    const respons = await fetch('/query-index.json');
    if (!respons.ok) {
        block.textContent = 'Daftar Artikel belum tersedia.';
        return;
    }

    const { data } = await respons.json();
    const daftar = document.createElement('ul');

    data
        .filter((halaman) => halaman.path.startsWith('/artikel/'))
        .forEach((halaman) => {
            const item = document.createElement('li');
            const link = document.createElement('a');
            link.href = halaman.path;
            link.textContent = halaman.title;
            const ringkasan = document.createElement('p');
            ringkasan.textContent = halaman.description;
            item.append(link, ringkasan);
            daftar.append(item);
        });
    block.replaceChildren(daftar);
}