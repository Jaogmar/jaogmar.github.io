# Portfólio | João Gabriel

Site estático (HTML + CSS + JS puro, sem build), tema escuro.

## Estrutura

```
index.html            página única (header, hero, especialidades, projetos, experiência, stack, sobre, contato, footer)
assets/css/style.css  tokens de cor em :root, layout e responsivo
assets/js/data.js     TODO o conteúdo: perfil, projetos, experiência, stack
assets/js/main.js     renderiza o conteúdo, menu mobile, animações
assets/img/           coloque aqui sua foto (ex.: avatar.webp)
favicon.svg
```

## Editar conteúdo

Tudo fica em `assets/js/data.js`:

- `profile.email`: seu e-mail de contato
- `profile.avatar`: caminho da sua foto, ex. `"assets/img/avatar.webp"` (vazio mostra as iniciais)
- `projects`: cada card tem `title`, `company`, `category`, `description`, `tags`, `icon` (`pos`, `card`, `sync`, `data`, `bot`, `flow`) e `hue` (cor da thumb, 0–360)
- `ui`: textos fixos da página (menu, títulos, contato, footer) em `pt` e `en`, ligados aos elementos do `index.html` por `data-i18n`

## Idiomas (PT/EN)

O site abre no idioma do navegador do visitante: português se for `pt*`, inglês para qualquer outro. O botão PT/EN no header troca manualmente, e a escolha fica salva no `localStorage`.

Para traduzir um texto em `data.js`, use `{ pt: "...", en: "..." }` no lugar da string. Textos iguais nos dois idiomas (nomes, tags técnicas) podem continuar como string simples.

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

## Publicar

- **GitHub Pages**: suba para um repositório e ative Pages em *Settings → Pages* (branch `main`, pasta `/`).
- **Netlify / Vercel**: importe o repositório; não há comando de build, diretório de saída = raiz.
