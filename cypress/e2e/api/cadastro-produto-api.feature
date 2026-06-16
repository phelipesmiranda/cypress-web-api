# language: pt
@api @produtos @smoke
Funcionalidade: Cadastro de produtos via API
  Como consumidor autenticado da API ServeRest
  O sistema deve permitir o cadastro de produto
  Para que o produto seja registrado para consulta posterior

  Cenário: Cadastrar produto com token de administrador
    Dado que existe um usuário administrador autenticado pela API
    Quando é realizada a requisição de cadastro de produto pela API
    Então a API deve retornar produto cadastrado com sucesso
