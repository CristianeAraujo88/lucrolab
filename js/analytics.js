// Vercel Web Analytics — sem cookies e sem dados pessoais.
// Só é carregado quando o site é aberto pelo endereço da Vercel
// (no GitHub Pages o endereço /_vercel não existe).
(function () {
  var host = location.hostname;
  if (host.indexOf("github.io") !== -1 || host === "localhost" || host === "" || location.protocol === "file:") return;
  window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
  var s = document.createElement("script");
  s.defer = true;
  s.src = "/_vercel/insights/script.js";
  document.head.appendChild(s);
})();
