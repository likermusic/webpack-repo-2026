import "./header.css";

export function addHeader() {
  document.body.innerHTML += `
    <header>
      <a class="logo" href=""></a>
      <h1 class="header-h1">Header</h1>
    </header>
  `;
}
