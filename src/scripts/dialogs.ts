// showModal() traps focus and returns it on close. Esc is built in.
const lightbox = document.getElementById('lightbox') as HTMLDialogElement;
const big = lightbox.querySelector('img')!;
const resume = document.getElementById('resume') as HTMLDialogElement;

document.querySelectorAll<HTMLButtonElement>('.zoom').forEach((button) => {
  button.addEventListener('click', () => {
    big.src = button.dataset.full!;
    big.alt = button.querySelector('img')!.alt;
    lightbox.showModal();
  });
});
document.getElementById('resume-link')!.addEventListener('click', (e) => {
  e.preventDefault();
  resume.showModal();
  resume.scrollTop = 0;
});
// A click on the backdrop lands on the dialog itself.
lightbox.addEventListener('click', (e) => { if (e.target === lightbox || e.target === big) lightbox.close(); });
resume.addEventListener('click', (e) => { if (e.target === resume) resume.close(); });

export {};
