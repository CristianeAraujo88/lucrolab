# Site de download do LucroLab

Página única, sem servidor e sem dependências externas:

```
site/
├── index.html        ← a página
├── baixar.html       ← página de download (conta downloads)
├── js/analytics.js   ← estatísticas da Vercel
├── styles.css        ← o visual
├── img/              ← capturas de tela (exemplo fictício "Doceria da Ana") e ícone
└── downloads/
    └── LucroLab_Setup_1.1.0.exe   ← o instalador
```

Para ver no computador: dê dois cliques em `index.html`.

## Publicar (escolha uma opção)

### Opção A — Netlify (mais fácil, grátis)
1. Crie uma conta em netlify.com.
2. Em "Sites", arraste a pasta `site` inteira para a área "Deploy manually".
3. Pronto: o Netlify gera um endereço (dá para trocar o nome em "Site settings").

### Opção B — GitHub Pages (grátis)
1. Crie um repositório no GitHub e envie o conteúdo da pasta `site`.
2. Em Settings → Pages, escolha a branch `main` e a pasta `/ (root)`.
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPOSITORIO/`.
4. (Recomendado) Em vez de deixar o `.exe` no repositório, crie um **Release** e anexe o instalador lá. Depois troque os links de download (veja abaixo).

## Trocar o link de download

Os botões "Baixar" levam para `baixar.html`, que inicia o download e mostra o passo a passo de instalação.
Para trocar o arquivo ou o endereço, altere **só a variável `ARQUIVO`** no final de `baixar.html`.

## Estatísticas (Vercel Web Analytics)

`js/analytics.js` carrega a medição da Vercel (sem cookies) apenas no endereço da Vercel.
No painel da Vercel → projeto → **Analytics**:
- visitas à página `/` = visitas ao site;
- visitas à página `/baixar.html` = downloads iniciados.

## Nova versão do programa

1. Gere o novo instalador (veja o README do programa).
2. Coloque o arquivo em `downloads/` (ou no Release) e atualize `ARQUIVO` em `baixar.html`.
3. Atualize no `index.html`: o número da versão (procure por "1.1"), o tamanho ("30 MB")
   e o código SHA-256 (no PowerShell: `Get-FileHash arquivo.exe`).
