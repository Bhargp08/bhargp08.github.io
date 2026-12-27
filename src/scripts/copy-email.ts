const link = document.querySelector<HTMLAnchorElement>('.mail')!;
const status = document.getElementById('copied')!;
const idle = status.textContent;

link.addEventListener('click', async (e) => {
  e.preventDefault();
  try {
    await navigator.clipboard.writeText(link.textContent!.trim());
    status.textContent = 'Copied to clipboard.';
    setTimeout(() => (status.textContent = idle), 2500);
  } catch {
    location.href = link.href;
  }
});

export {};
