# ShareMeds — Documentação do Projeto

Aplicação para compartilhamento e acompanhamento da disponibilidade de medicamentos entre hospitais.

## Sumário

1. [Contexto do Projeto](#1-contexto-do-projeto)
2. [Product Discovery](#2-product-discovery)
3. [Product Design](#3-product-design)
4. [Metodologia](#4-metodologia)
5. [Solução Implementada](#5-solução-implementada)
6. [Referências Bibliográficas](#6-referências-bibliográficas)

---

## 1. Contexto do Projeto

### 1.1 Problema

O projeto aborda o problema da falta de medicamentos em hospitais, com atenção aos impactos causados pelo desabastecimento na continuidade dos tratamentos e no atendimento aos pacientes.

A falta de medicamentos pode estar relacionada ao aumento da demanda, a problemas de gestão e logística, à dependência de poucos fornecedores e à falta de matéria-prima. Entre os impactos identificados estão atrasos no tratamento e dificuldades para garantir a disponibilidade dos medicamentos necessários.

### 1.2 Objetivo do Projeto

**Objetivo geral:** desenvolver um software, o ShareMeds, para solucionar o problema da falta de medicamentos em hospitais, facilitando o compartilhamento entre hospitais o e consequentemente facilitando o acompanhamento da disponibilidade de medicamentos, previsão de entrega e rapidez no transporte.

**Objetivos específicos:**

- Permitir que os profissionais busquem medicamentos disponíveis em outros hospitais pelo nome ou princípio ativo.
- Facilitar a solicitação de medicamentos entre hospitais e o acompanhamento do andamento dos pedidos.
- Permitir que os hospitais ofereçam medicamentos excedentes próximos da data de vencimento.
- Dar visibilidade ao estoque de cada hospital, permitindo empregados do hospital cadastrar medicamentos e atualizar quantidades.

### 1.3 Justificativa

A falta de medicamentos pode gerar atrasos no atendimento e no tratamento dos pacientes, além de dificultar o trabalho dos profissionais responsáveis pela assistência e pelo controle dos estoques.

Diante desse problema, uma solução que reúna informações sobre disponibilidade, estoque e reposição pode contribuir para tornar o processo mais organizado, transparente e ágil.

Os objetivos específicos foram escolhidos porque o compartilhamento entre hospitais permite que um hospital com excedente próximo do vencimento ajude outro que esteja com falta do mesmo medicamento, reduzindo perdas e atrasos no tratamento.

Dados recentes mostram que o problema é concreto e coexiste com o desperdício. Pesquisa da Abrale, realizada em parceria com o TJCC e a Fiocruz, apontou que a porcentagem de pacientes oncológicos com problemas para retirar medicamentos subiu de 15% em 2020 para 31% em 2021 (MOURA, 2022). Ao mesmo tempo, fiscalização do Tribunal de Contas do Estado de São Paulo em 300 municípios identificou mais de R$ 4,3 milhões em medicamentos descartados, dos quais 63% foram perdidos por vencimento da validade (ESTADÃO CONTEÚDO, 2026). Esse contraste, com pacientes sem acesso ao medicamento e itens vencendo sem uso, reforça a necessidade de uma solução que permita aos hospitais consultar a disponibilidade e compartilhar excedentes antes que percam a validade.

### 1.4 Público-alvo

O ShareMeds é voltado a hospitais que precisam compartilhar medicamentos entre si. Os usuários diretos são profissionais de saúde credenciados, vinculados a um hospital cadastrado, que acessam o sistema com e-mail institucional e senha. Em geral, já utilizam computador, celular e sistemas hospitalares (como prontuário e controle de estoque), sem necessidade de conhecimento técnico avançado.

**Usuários diretos:**

- **Profissionais de enfermagem e médicos:** precisam verificar a disponibilidade dos medicamentos e encontrar alternativas quando o medicamento prescrito estiver indisponível.
- **Farmacêuticos:** precisam controlar o estoque e acompanhar a reposição dos medicamentos.


**Beneficiários indiretos:**

- **Pacientes:** não acessam o sistema, mas se beneficiam da redução de atrasos no tratamento quando o medicamento é encontrado e solicitado mais rápido.

---

## 2. Product Discovery

### 2.1 Matriz CSD

A Matriz CSD (também chamada de Matriz de Alinhamento) foi utilizada para organizar os conhecimentos, suposições e dúvidas da equipe sobre o problema da falta de medicamentos em hospitais.

![Matriz CSD](docs/images/matriz-csd.png)

### 2.2 Mapa de Stakeholders

O mapa de stakeholders foi utilizado para identificar as pessoas e grupos envolvidos direta ou indiretamente com o problema do desabastecimento de medicamentos.

![Mapa de Stakeholders](docs/images/mapa-stakeholders.png)

### 2.3 Pesquisa e entendimento do problema

A equipe realizou o levantamento inicial do problema por meio da Matriz CSD e das fontes utilizadas no projeto.

Entre as fontes consideradas estão documentos do Ministério da Saúde, um levantamento nacional da Abrale sobre o desabastecimento de medicamentos, a fiscalização do Tribunal de Contas do Estado de São Paulo, que identificou medicamentos descartados, sendo masi da metade por vencimento.

A pesquisa ajudou a equipe a compreender que o problema envolve fatores relacionados à demanda, gestão, logística, fornecedores e disponibilidade de medicamentos.

### 2.4 Entrevistas qualitativas

As entrevistas qualitativas têm o objetivo de validar as suposições e esclarecer as dúvidas levantadas na Matriz CSD junto às pessoas envolvidas no problema.

Foi realizada uma entrevista, com a médica Erica Figueiredo. 

### 2.5 Highlights de pesquisa

A Doutora atua em um posto de saúde de Belo Horizonte, ela apontou como um dos maiores problemas a falta de medicamentos e a demora na reposição no posto de saúde.

### 2.6 Personas

Para compreender melhor os usuários envolvidos no problema, a equipe desenvolveu três personas que representam diferentes participantes do contexto da falta e gestão de medicamentos em hospitais.

- [Lucas Henrique - Paciente](docs/images/lucasHenrique.pdf)
- [Carlos - Farmaceutico](docs/images/carlos.pdf)
- [Mariana Alves - Enfermeira](docs/images/marianaAlves.pdf)

---

## 3. Product Design

### 3.1 Histórias de Usuário

#### História de Usuário 1 — Paciente

Como paciente, quero receber informações claras sobre a disponibilidade do medicamento, para ter segurança sobre o início ou a continuidade do meu tratamento.

#### História de Usuário 2 — Técnica de Enfermagem

Como técnica de enfermagem, quero receber sugestões de medicamentos equivalentes quando o medicamento prescrito estiver indisponível, para evitar a interrupção do atendimento.

#### História de Usuário 3 — Farmacêutico Hospitalar

Como farmacêutico hospitalar, quero receber alertas automáticos quando um medicamento atingir o estoque mínimo, para providenciar a reposição antes que ocorra a falta.

### 3.2 Proposta de Valor

#### Proposta de Valor — Enfermeiro

![Proposta de Valor — Enfermeiro](docs\images\proposta-valor-1.png)

#### Proposta de Valor — Paciente

![Proposta de Valor — Paciente](docs\images\proposta-valor-2.png)

#### Proposta de Valor — Gerente de Logística

![Proposta de Valor — Gerente de Logística](docs\images\proposta-valor-3.png)

A proposta de valor do projeto consiste em oferecer uma solução digital para facilitar a consulta, o acompanhamento e a gestão da disponibilidade de medicamentos nos hospitais.

A solução busca atender às necessidades dos diferentes usuários envolvidos, oferecendo recursos que contribuam para reduzir atrasos nos tratamentos, facilitar o trabalho dos profissionais e melhorar o controle dos medicamentos.

**Principais produtos e serviços da solução:**

- Sistema ou aplicativo para consulta do estoque de medicamentos em tempo real;
- Canal de comunicação direta com a farmácia e a logística;
- Sugestão de medicamentos equivalentes ou genéricos quando necessário;
- Alertas automáticos de disponibilidade e reposição;
- Sistema de acompanhamento do status do medicamento para os pacientes;
- Comunicação clara sobre a disponibilidade e a previsão de reposição;
- Sistema de controle de estoque com visualização e atualização em tempo real;
- Alertas automáticos quando o estoque atingir o nível mínimo;
- Painel para acompanhamento da reposição dos medicamentos.

**Principais benefícios esperados:**

- Maior visibilidade sobre a disponibilidade dos medicamentos;
- Redução de atrasos nos tratamentos;
- Maior segurança para pacientes e profissionais;
- Agilidade na identificação da falta de medicamentos;
- Facilitação da comunicação entre enfermagem, farmácia e logística;
- Melhor organização e controle do estoque;
- Maior agilidade no processo de reposição.

### 3.3 Requisitos do Software

#### Requisitos Funcionais

- **RF01:** O sistema deve permitir o acesso de profissionais credenciados por meio de e-mail institucional e senha.
- **RF02:** O sistema deve permitir a busca de medicamentos pelo nome ou princípio ativo.
- **RF03:** O sistema deve permitir utilizar o filtro de validade mínima na busca de medicamentos.
- **RF04:** O sistema deve apresentar medicamentos disponíveis em outros hospitais.
- **RF05:** O sistema deve permitir realizar solicitações de medicamentos, informando medicamento, quantidade, urgência, modalidade e justificativa.
- **RF06:** O sistema deve permitir acompanhar o andamento dos pedidos realizados.
- **RF07:** O sistema deve apresentar os pedidos recebidos de outros hospitais.
- **RF08:** O sistema deve permitir oferecer medicamentos próximos da data de vencimento, informando medicamento, data de validade e quantidade disponível.
- **RF09:** O sistema deve apresentar informações sobre estoque baixo, medicamentos faltantes e excedentes da rede.
- **RF10:** O sistema deve apresentar notificações relacionadas aos pedidos e aos medicamentos.
- **RF11:** O sistema deve permitir o cadastro de profissionais, que escolhem o hospital em uma lista de hospitais previamente cadastrados e informam o registro profissional (CRM/CRF, UF e número).
- **RF12:** O sistema deve permitir a recuperação de senha.
- **RF13:** O sistema deve permitir que cada hospital cadastre os medicamentos do seu estoque, visualize todos os medicamentos e altere as quantidades.

#### Requisitos Não Funcionais

- **RNF01:** O sistema deve apresentar as informações de forma clara e organizada.
- **RNF02:** O sistema deve permitir uma navegação simples entre as telas.
- **RNF03:** As informações sobre medicamentos e pedidos devem ser apresentadas de forma atualizada.

### 3.4 Projeto de Interface

#### 3.4.1 Fluxo do Usuário

O fluxo começa com o acesso de profissionais credenciados ao ShareMeds por meio do e-mail institucional e senha. Profissionais ainda sem conta podem se cadastrar, e quem esqueceu a senha pode recuperá-la. Após entrar no sistema, o profissional visualiza o painel de medicamentos, onde pode consultar informações sobre estoque, buscar medicamentos, acompanhar pedidos e acessar a área do seu hospital.

A partir do painel, o profissional pode buscar um medicamento pelo nome ou princípio ativo, utilizando o filtro de validade mínima. Ao encontrar um medicamento disponível em outro hospital, é possível realizar uma solicitação.

Também é possível realizar uma nova solicitação, informando o medicamento, a quantidade, a urgência, a modalidade e a justificativa.

Depois da solicitação, o profissional pode acompanhar seus pedidos e verificar o andamento de cada um. O sistema também apresenta os pedidos recebidos, com medicamentos listados por outros hospitais.

[Fluxo do usuário](docs/images/fluxoUsuarios.pdf)

#### 3.4.2 Wireframes

Foram desenvolvidos wireframes para representar as principais telas do sistema ShareMeds. 

[Wireframes](docs/images/WireframesTIAW.pdf)

#### 3.4.3 Protótipo Interativo

O protótipo interativo foi desenvolvido para representar a navegação entre as principais telas da solução ShareMeds.

- **Protótipo interativo:** [Acessar protótipo](https://arturvalente.proto.io/editor/index.cfm?id=0d488b99-b4ba-4249-acc0-6b31c686e499)
- **Wireframes no Figma:** [Acessar wireframes](https://www.figma.com/design/pxiHNXOt7INvoP8J9zhewM/Wireframe?node-id=1-15&t=KY0N89S0Pj6m7AuT-0)

---

## 4. Metodologia

### 4.1 Ferramentas

Durante o desenvolvimento do projeto, foram utilizadas diferentes ferramentas para organizar e desenvolver a solução.

- **Editor de código — Visual Studio Code:** utilizado para edição e organização dos arquivos do projeto.
- **Diagramação e prototipação — [Figma]** utilizado para a criação dos wireframes e representação das telas do ShareMeds.
- **Protótipo interativo** — [Proto.io](https://arturvalente.proto.io/editor/index.cfm?id=0d488b99-b4ba-4249-acc0-6b31c686e499)
- **Versionamento — GitHub e GitHub Desktop:** utilizados para armazenar, versionar e enviar os arquivos do projeto ao repositório. Link do repositório: **[https://github.com/ICEI-PUCMinas-PSG-SI-TI/ShareMeds.git]**.
- **Comunicação:** **[Whatsapp]** (ferramenta usada pelo grupo para conversar e se organizar).
- **Controle de tarefas** (Kanban) - Trello.

### 4.2 Organização da equipe e divisão de papéis

O grupo foi dividido de acordo com as atividades necessárias para o desenvolvimento do projeto.

- **Júlia:** Responsável pela primera entrega da documentação do projeto e pelo README. Telas: Acompanhamento de solicitações (Meus Pedidos) e Ofertar excedente. Criação de uma persona
- **Luiza:** Responsável pela criação dos wireframes e fluxo de telas no figma, documentação final, apresntação final. Telas: Painel inicial, Novas solicitações, Meu Hospital. Criação da proposta de valor. 
- **Artur:** Responsável pela junção das telas. Telas: Cadastrar medicamentos, Buscar medicamento, Estoque de medicamentos (Meu hospital) e Cadastro de medicamentos (Meu Hospital). Criação de uma persona
- **Gabriel:** Responsável pela apresentação na primeira entrega. Telas:Login, Cadastro de usuário, Esqueci minha senha e Pedidos recebidos. Criação de uma persona

(Atividades realizas em conjunto: Matriz CSD, Mapa de Skateholders, Proposta de valores e Histórias de usuários)

### 4.3 Quadro de Controle de Tarefas (Kanban)

O quadro de tarefas foi utilizado para acompanhar o andamento das atividades realizadas pelo grupo durante o desenvolvimento do projeto, permitindo visualizar o que já foi concluído, o que está em andamento e o que ainda precisa ser finalizado.

![Quadro Kanban](docs\images\kanban.png)

---

## 5. Solução Implementada

### 5.1 Funcionalidades

O ShareMeds é utilizado por profissionais de saúde credenciados. Os hospitais são cadastrados previamente na estrutura `hospitais`.

#### Cadastro de usuário

- **Descrição:** permite que o profissional solicite sua conta, informando nome completo, registro profissional (CRM/CRF, UF e número) em um único campo e o hospital em uma lista de hospitais já cadastrados, enviando os dados para análise (prazo de até 2 dias úteis).
- **Estruturas de dados:** `usuarios`, `hospitais`.
- **Uso:** na tela de acesso, escolher a opção de cadastro, preencher os dados, selecionar o hospital, confirmar e aguardar a aprovação por e-mail.

#### Acesso (login)

- **Descrição:** acesso restrito a profissionais credenciados, com e-mail institucional e senha.
- **Estruturas de dados:** `usuarios`.
- **Uso:** informar e-mail institucional e senha na tela inicial.

#### Recuperar senha

- **Descrição:** permite recuperar o acesso quando o usuário esquece a senha, enviando um link de redefinição válido por 30 minutos para o e-mail institucional.
- **Estruturas de dados:** `usuarios`.
- **Uso:** na tela de acesso, escolher a opção de recuperar senha, informar o e-mail institucional e seguir as instruções enviadas.

#### Criar nova senha

- **Descrição:** permite cadastrar e confirmar uma nova senha de acesso a partir do link de recuperação, respeitando os critérios mínimos de segurança.
- **Estruturas de dados:** `usuarios`.
- **Uso:** abrir o link enviado ao e-mail institucional, informar a nova senha, confirmar e salvar.

#### Painel inicial

- **Descrição:** apresenta estoque baixo, medicamentos faltantes, excedentes da rede perto de vencer, notificações, acompanhamento de pedidos e dá acesso à área Meu hospital.
- **Estruturas de dados:** `estoque`, `ofertas`, `solicitacoes`.
- **Uso:** disponível logo após o acesso; os atalhos levam às demais telas.

#### Buscar medicamento

- **Descrição:** busca de medicamentos disponíveis em outros hospitais pelo nome ou princípio ativo, com filtro de validade mínima, e permite solicitar o medicamento encontrado.
- **Estruturas de dados:** `medicamentos`, `estoque`, `hospitais`.
- **Uso:** digitar o nome ou princípio ativo, aplicar o filtro de validade e clicar em solicitar no medicamento desejado.

#### Nova solicitação

- **Descrição:** registra um pedido de medicamento informando medicamento, quantidade, unidades, modalidade, urgência e justificativa.
- **Estruturas de dados:** `solicitacoes`.
- **Uso:** preencher todos os campos e enviar.

#### Meus pedidos

- **Descrição:** permite acompanhar o andamento dos pedidos feitos pelo usuário, com situações como em análise, aceito ou recusado.
- **Estruturas de dados:** `solicitacoes`.
- **Uso:** acessar pelo painel e consultar a situação de cada pedido.

#### Pedidos recebidos

- **Descrição:** apresenta os pedidos recebidos de outros hospitais e os medicamentos listados por eles.
- **Estruturas de dados:** `solicitacoes`, `ofertas`.
- **Uso:** acessar pelo painel e consultar os pedidos recebidos.

#### Ofertar excedente

- **Descrição:** permite oferecer medicamentos próximos da data de vencimento, informando medicamento, data de validade, quantidade disponível e modalidade.
- **Estruturas de dados:** `ofertas`.
- **Uso:** preencher os campos e escolher enviar ou cancelar.

#### Estoque de medicamentos (Meu hospital)

- **Descrição:** área do hospital do usuário para visualizar todos os medicamentos cadastrados no estoque, consultar validades e estoque mínimo, e alterar as quantidades.
- **Estruturas de dados:** `estoque`, `medicamentos`.
- **Uso:** acessar pelo painel inicial, consultar os medicamentos e alterar as quantidades quando necessário.

#### Cadastro de medicamentos no estoque

- **Descrição:** permite cadastrar um novo medicamento no estoque do hospital, informando medicamento, data de validade, unidades, quantidade e estoque mínimo.
- **Estruturas de dados:** `estoque`, `medicamentos`.
- **Uso:** acessar pelo painel inicial ou pela tela Meu hospital, preencher os campos e salvar.

### 5.2 Estruturas de Dados

Os dados da aplicação ficam em um arquivo JSON no formato do JSON Server. 

#### hospitais

Hospitais participantes da rede. São cadastrados previamente; o usuário apenas escolhe o seu na lista durante o cadastro.

#### usuarios

Profissionais credenciados que acessam o sistema, com e-mail institucional, senha, hospital e registro profissional (CRM/CRF, UF e número em um único campo).

#### medicamentos

Catálogo de medicamentos que podem ser buscados, solicitados e ofertados.

#### estoque

Estoque de medicamentos de cada hospital, organizado como uma lista por hospital, com as quantidades de cada medicamento.

#### ofertas

Medicamentos excedentes próximos do vencimento oferecidos pelos hospitais, com data de validade e quantidade disponível.

#### solicitacoes

Pedidos de medicamentos entre hospitais, com medicamento, quantidade, urgência, modalidade, justificativa e situação (em análise, aceito ou recusado).

#### regras

Estrutura de configuração com as regras usadas pelo sistema.

### 5.3 Módulos e APIs

**Frameworks, bibliotecas e módulos:**

- Tecnologias usadas no desenvolvimento: HTML, CSS e JavaScript 
- JSON Server: utilizado para simular uma API REST a partir do arquivo JSON de dados.


## 6. Referências Bibliográficas

MINISTÉRIO DA SAÚDE. Nota Técnica nº 6/2026-COCANI-CGCAN-DECAN-SAES-MS.

MINISTÉRIO DA SAÚDE. Nota Técnica Conjunta nº 110/2026-COCANI/CGCAN/DECAN/SAES/MS.

ABRALE. Levantamento nacional sobre o desabastecimento de medicamentos.

MOURA, Catherine (Abrale). Apresentação à Comissão Especial de Combate ao Câncer no Brasil. Brasília: Câmara dos Deputados, 12 abr. 2022. Disponível em: https://www2.camara.leg.br/atividade-legislativa/comissoes/comissoes-temporarias/especiais/56a-legislatura/comissao-especial-combate-ao-cancer-no-brasil/apresentacoes-em-eventos/DRA.CATHERINEMOURAABRALE120422.pdf. Acesso em: 8 dez. 2026.

ESTADÃO CONTEÚDO. Auditores flagram desperdício de R$ 4,3 milhões em remédios vencidos e estocados no chão em SP. Folha de Pernambuco, Recife, 8 maio 2026. Disponível em: https://www.folhape.com.br/noticias/auditores-flagram-desperdicio-de-r-43-milhoes-em-remedios-vencidos-e/486148/. Acesso em: 8 dez. 2026.
