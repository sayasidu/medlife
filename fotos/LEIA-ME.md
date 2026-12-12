# fotos/

Aqui moram as fotos do blog.

1. Salve a imagem nesta pasta (de preferência `.jpg` ou `.webp`, com até ~1600px de largura — o site fica leve).
2. Abra o `conteudo.js` e use o caminho `fotos/nome-do-arquivo.jpg`:
   - **no álbum** — acrescente uma linha em `album`:
     `{ foto: "fotos/jaleco.jpg", legenda: "Primeiro dia de jaleco", data: "2023-08-21" },`
   - **como capa de um post** — acrescente `capa: "fotos/jaleco.jpg",` no bloco do post;
   - **no meio de um post** — dentro de `conteudo`, acrescente
     `{ foto: "fotos/jaleco.jpg", legenda: "Primeiro dia de jaleco" },`

A seção "Álbum" aparece sozinha no site assim que existir pelo menos uma foto na lista `album`.
