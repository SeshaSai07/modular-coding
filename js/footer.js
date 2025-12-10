// exports a function that returns a Footer DOM element
export default function createFooter() {
  const footer = document.createElement('footer');
  footer.innerHTML = `<div style="text-align:center">© ${new Date().getFullYear()} My App</div>`;
  return footer;
}