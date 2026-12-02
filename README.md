# O multiverso IDEAL

Site estático com o dossiê completo das conversas. Layout responsivo, navegação por capítulos, perfis, ranking com filtros por grupo e indicador de progresso da leitura.

## Abrir no computador

Extraia o ZIP e abra `index.html` no navegador. Não precisa instalar nada, executar build ou configurar variáveis. Funciona sem internet; somente o link do relatório de referência precisa de conexão.

## Subir no GitHub

Envie estes arquivos, mantendo todos na mesma pasta:

- index.html
- styles.css
- script.js
- favicon.svg
- .nojekyll
- README.md (opcional para o site)

Envie os arquivos extraídos, não apenas o ZIP. O `index.html` deve ficar na raiz escolhida para o site. Todos os caminhos de assets são relativos, compatíveis com repositórios publicados em subpastas.

Para exibir como site, configure o GitHub Pages para publicar a branch e a pasta em que você colocou o `index.html` (em geral, a pasta raiz). Não há etapa de compilação. Consulte a ajuda do próprio GitHub caso os nomes das opções de publicação mudem.

## Editar

- Conteúdo e capítulos: `index.html`.
- Cores, fontes e layout: `styles.css`; as principais cores ficam em `:root`.
- Valores e filtros do ranking: `script.js`.
- Ícone da aba: `favicon.svg`.

## Sobre o conteúdo

Análise das duas exportações fornecidas, feita em 2 de dezembro de 2026. As contagens usam somente os TXT para evitar duplicar as mesmas mensagens presentes nos Markdown. Mensagens de sistema foram excluídas. Áudios e mídias omitidos não foram interpretados. “Você” é um rótulo da exportação. Os perfis são interpretações da participação no chat, não diagnósticos.

O pacote contém apenas o relatório e trechos selecionados; não contém as conversas brutas, contatos, coordenadas, ferramentas de rastreamento ou serviços externos. Os nomes e os episódios do relatório fazem parte do conteúdo que ficará visível a quem acessar o site depois que você o publicar. Não há autenticação ou controle de acesso neste site estático.

As fontes são do sistema, e toda a ilustração é feita com HTML/CSS. Os balões na capa são uma composição ilustrativa, não capturas das conversas. Sem dependências, analytics, cookies ou fontes externas.

Site independente, sem afiliação ao cursinho ou ao relatório de referência. Nada foi publicado automaticamente.
