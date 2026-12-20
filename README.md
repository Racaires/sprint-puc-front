# BellFit - Front-end

## Sobre o projeto

O BellFit é uma aplicação web desenvolvida para facilitar
o gerenciamento de clientes e planos de academias.

A interface foi planejada para permitir que funcionários
da recepção realizem suas atividades de maneira simples
e centralizada.

O projeto integra o MVP desenvolvido para a disciplina
de Desenvolvimento Full Stack Básico da PUC-Rio.

## Objetivo

Facilitar o atendimento ao cliente através de uma interface
que permita consultar informações cadastrais, atualizar
dados e acompanhar a situação dos planos.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript
- Fetch API
- JSON

## Arquitetura da aplicação

A aplicação foi desenvolvida utilizando o conceito de
Single Page Application (SPA).

A navegação é realizada através de abas controladas
pelo JavaScript, permitindo a atualização do conteúdo
sem recarregar toda a página.

A interface utiliza HTML para estruturação, CSS para
estilização e JavaScript para controle das interações
e comunicação com a API.

## Funcionalidades

### Cadastro de clientes

Permite registrar novos clientes através de um formulário
contendo dados pessoais, informações de contato e endereço.

### Pesquisa de clientes

Permite localizar um cliente através do seu identificador
e consultar suas informações cadastrais.

### Atualização de telefone

Permite alterar o telefone de um cliente já cadastrado.

### Gerenciamento de planos

Permite selecionar entre quatro modalidades de planos.

- Mensal
- Trimestral
- Semestral
- Anual

O sistema apresenta automaticamente o valor calculado,
a data de vencimento e permite informar se o cliente
possui acompanhamento de personal trainer.

### Listagem de clientes

Apresenta os clientes cadastrados em cards individuais,
contendo informações de contato e situação do plano.

Cada card permite acessar diretamente a ficha do cliente.

## Estrutura do projeto

- index.html - Estrutura da aplicação.
- style.css - Estilização da interface.
- app.js - Interações e comunicação com a API.
- imagens/ - Recursos visuais.
- README.md - Documentação do projeto.

## Pré-requisitos

- Navegador web atualizado.
- API BellFit em execução.

## Instalação

Clone o repositório.

```powershell
git clone https://github.com/Racaires/sprint-puc-front.git bellfit-front
```

O projeto utiliza JavaScript puro e não necessita
da instalação de dependências adicionais no front-end.

## Como executar

1. Instale e execute a API BellFit.
2. Acesse a pasta bellfit-front.
3. Localize o arquivo index.html.
4. Abra o arquivo com um duplo clique.

A aplicação será aberta diretamente no navegador.

O front-end pode ser executado sem extensões,
Live Server ou configurações adicionais.

## Comunicação com a API

A comunicação utiliza a função fetch() do JavaScript
para realizar requisições HTTP e trocar dados em JSON.

A URL da API para execução local é:

http://127.0.0.1:5000

| Funcionalidade          | Método | Rota                            |
| ----------------------- | ------ | ------------------------------- |
| Cadastro                | POST   | /clientes                       |
| Listagem                | GET    | /clientes                       |
| Pesquisa                | GET    | /clientes/{cliente_id}          |
| Atualização de telefone | PATCH  | /clientes/{cliente_id}/telefone |
| Gerenciamento de planos | PATCH  | /clientes/{cliente_id}/plano    |

## Identidade visual

A identidade visual do BellFit utiliza tons de verde,
elementos relacionados à atividade física e uma navegação
organizada por abas.

A interface foi desenvolvida com foco na facilidade
de utilização durante o atendimento.

## Repositório do back-end

https://github.com/Racaires/sprint-puc

## Autor

Rafael Lobo Caires

GitHub: https://github.com/Racaires
