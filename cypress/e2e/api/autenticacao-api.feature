# language: pt
@api @login @smoke
Funcionalidade: Autenticação via API
  Como consumidor da API ServeRest
  O sistema deve permitir autenticação com credenciais válidas
  Para que um token de autorização seja retornado

  Cenário: Autenticar usuário administrador pela API
    Dado que existe um usuário administrador cadastrado pela API
    Quando é realizada a autenticação pela API
    Então a API deve retornar token de autenticação
