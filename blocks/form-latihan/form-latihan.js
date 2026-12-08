export default function decorate(block) {
    block.innerHTML = `<form>
      <p><label>Nama <input name="nama" required></label></p>
      <p><label>Pesan <textarea name="pesan" required></textarea></label></p>
      <button type="submit">Kirim</button>
      <p role="status"></p>
    </form>`;

    const form = block.querySelector('form');
    const status = block.querySelector('[role="status"]');

    form.addEventListener('submit', async (event) => {
        event.preventDefault();
        status.textContent = 'Mengirim...';
        try {
            const respons = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {'Content-Type' : 'application/json'},
                body: JSON.stringify(Object.fromEntries(new FormData(form))),
            });
            status.textContent = respons.ok ? 'Terkirim (simulasi).' : 'Gagal Mengirim.';
        } catch {
            status.textContent = 'Gagal mengirim.';
        }
    });
}