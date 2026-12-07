# ShareMeds - Meus pedidos (Sprint 1)

Tela "Meus pedidos" (Wireframe 10), com cabeçalho azul, botão "← Início" e cartões com medicamento, hospital e status.

1. Instale o Node.js e depois: `npm install -g json-server@0.17.4`
2. Na raiz do ShareMeds: `json-server --watch db.json` (API em http://localhost:3000)
3. Abra o `meus-pedidos.html` pelo servidor local do ShareMeds e entre com um usuário associado a um hospital.

Cada solicitação referencia o hospital solicitante pelo campo `hospitalId`, que corresponde ao `id` da coleção `hospitais`.
Esta tela exibe somente os pedidos do hospital autenticado.

O botão "← Início" ainda não tem funcionalidade; será integrado à tela inicial na Sprint 3.
