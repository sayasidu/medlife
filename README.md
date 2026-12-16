# MedLife

Blog pessoal da Estudante Sara — histórias, diário de bordo, a jornada na Medicina capítulo por capítulo e as ferramentas de estudo feitas pelo caminho.

No ar em: https://sayasidu.github.io/medlife/

## Como atualizar o blog

Tudo o que é texto mora em **um arquivo só: `conteudo.js`**. Não precisa mexer em HTML nem em CSS — é copiar um bloco, colar e trocar o texto. As instruções estão no topo do próprio arquivo.

| Quero…                         | Onde                                                        |
| ------------------------------ | ----------------------------------------------------------- |
| publicar um post               | `conteudo.js` → lista `posts` (cole o novo no topo)         |
| registrar um dia no diário     | `conteudo.js` → lista `diario`                              |
| virar o semestre               | `conteudo.js` → `perfil.semestreAtual`                      |
| escrever um capítulo da jornada | `conteudo.js` → lista `capitulos` (um capítulo por semestre) |
| montar a grade de um semestre  | `conteudo.js` → `capitulos` → `grade` (tutorias, PIC, habilidades, extensionista) |
| publicar um recado aprovado    | `conteudo.js` → lista `recados`                             |
| colocar fotos                  | salve em `fotos/` e siga o `fotos/LEIA-ME.md`               |
| incluir uma ferramenta nova    | `conteudo.js` → lista `ferramentas` + lista em `medlife-nav.js` |

## O que é cada arquivo

- `index.html`, `styles.css`, `script.js` — a casa: estrutura, visual e comportamento do blog.
- `conteudo.js` — o recheio: posts, diário, capítulos, ferramentas, álbum e recados.
- `medlife-nav.js` — a faixa do topo das ferramentas, com o caminho de volta para o blog.
- `plannerstudy.html`, `tarefas.html`, `boletim.html`, `faltas.html`, `leitura.html`, `instrumentação.html`, `mindtimeline.html` — as ferramentas (cada uma é uma página independente e guarda os dados no próprio navegador).
- `midia/` — retrato da capa. `fotos/` — fotos do álbum e dos posts.

Para ver o site no computador antes de publicar, basta abrir o `index.html` no navegador.
