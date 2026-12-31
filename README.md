# Montra Interativa — Laboratório de Visual Merchandising

Projeto Web interativo para alunos do 10.º ano. A experiência apresenta uma montra virtual baseada numa fotografia e permite explorar quatro áreas de aprendizagem através de marcadores clicáveis.

## Funcionalidades da primeira versão

- Montra virtual responsiva para telemóveis, tablets e computadores.
- Quatro pontos interativos: iluminação, exposição, cores e composição.
- Fichas de aprendizagem com boas práticas, erros a evitar e uma ideia-chave.
- Desafio rápido com feedback imediato.
- Não necessita de câmara, reconhecimento de imagem, instalação ou conta de aluno.

## Como testar localmente

1. Descarrega ou clona este repositório.
2. Abre `index.html` num navegador. Para melhor compatibilidade, utiliza um servidor local simples ou a extensão Live Server do Visual Studio Code.

## Publicar com GitHub Pages

1. Cria um repositório no GitHub, por exemplo `montra-interativa`.
2. Carrega todos os ficheiros e pastas deste projeto para a raiz do repositório.
3. No GitHub, abre **Settings → Pages**.
4. Em **Build and deployment**, escolhe **Deploy from a branch**.
5. Seleciona a branch `main` e a pasta `/ (root)`, e guarda.
6. Aguarda a publicação. O GitHub apresenta o endereço público do site nessa página.

## Estrutura

```text
montra-interativa/
├── index.html
├── README.md
├── assets/
│   └── montra.webp
├── css/
│   └── style.css
└── js/
    ├── app.js
    └── conteudos.js
```

## Nota pedagógica

Os conteúdos desta versão são uma proposta inicial de exploração didática. Podem ser revistos e alinhados com os objetivos, conceitos e terminologia específicos da disciplina/módulo antes da utilização em contexto de avaliação.

## Nota técnica

A aplicação é uma página web estática e não solicita permissões de câmara. Os marcadores são posicionados sobre a fotografia e os conteúdos são apresentados em janelas acessíveis.
