# Site de download do LucroLab

Página única, sem servidor e sem dependências externas:

```
site/
├── index.html        ← a página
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

No `index.html`, todos os botões de download têm `class="js-download"` (são 4).
Troque o `href="downloads/LucroLab_Setup_1.1.0.exe"` pelo novo endereço em todos eles.

## Nova versão do programa

1. Gere o novo instalador (veja o README do programa).
2. Coloque o arquivo em `downloads/` (ou no Release) e atualize os links.
3. Atualize no `index.html`: o número da versão (procure por "1.1"), o tamanho ("30 MB")
   e o código SHA-256 (no PowerShell: `Get-FileHash arquivo.exe`).
