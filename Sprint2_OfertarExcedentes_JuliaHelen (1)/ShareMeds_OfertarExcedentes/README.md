# ShareMeds - Ofertar excedente (CRUD)

1. Instale o Node.js e depois: `npm install -g json-server@0.17.4`
2. Na raiz do ShareMeds: `json-server --watch db.json` (API em http://localhost:3000)
3. Abra o `ofertar-excedentes.html` pelo servidor local do ShareMeds e entre com um usuário associado a um hospital.

Operações implementadas (API REST do JSONServer):
- CREATE: formulário "Ofertar excedente" -> POST
- READ: tabela "Ofertas cadastradas" -> GET
- UPDATE: botão "Editar" na tabela, depois "Salvar alterações" -> PUT
- DELETE: botão "Excluir" na tabela -> DELETE

Cada oferta salva `hospitalId` e aparece para edição/exclusão somente no hospital autenticado. Ofertas antigas sem vínculo não são atribuídas automaticamente.
