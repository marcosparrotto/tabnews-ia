# tabnews-ia

[Português (Brasil)](README.pt-BR.md) | English (em breve)

Implementação do tabnews utilizando agentes de IA

## Verificações antes do commit

Ao instalar as dependências com `npm ci`, o script `prepare` ativa o Husky.
O pré-commit usa o lint-staged para verificar apenas o conteúdo preparado
para o commit. O ESLint verifica JavaScript e JSX, e o Prettier confere a
formatação dos arquivos que reconhece.

Erros bloqueiam o commit. Corrija os arquivos e use `git add` novamente.
Para testar o hook sem criar um commit, execute `git hook run pre-commit`.

## Testes HTTP

Execute `npm test` para gerar o build de produção e rodar o Vitest.
Os testes iniciam o Next.js em uma porta local disponível, verificam
o status 200 e o título “Em construção” na home e esperam 404 para uma
rota inexistente. O servidor é encerrado ao fim da execução, inclusive
quando uma verificação falha.
