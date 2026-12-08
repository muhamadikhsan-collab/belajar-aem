export default function decorate(block) {
  const input = document.createElement('input');
  input.type = 'search';
  input.placeholder = 'Cari kebutuhan Anda';
  input.setAttribute('aria-label', 'Cari');
  block.replaceChildren(input);
}