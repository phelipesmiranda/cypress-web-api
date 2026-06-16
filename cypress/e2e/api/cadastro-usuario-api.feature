# language: pt
@api @usuarios @smoke
Funcionalidade: Cadastro de usuários via API
  Como consumidor da API ServeRest
  O sistema deve permitir o cadastro de usuário administrador
  Para que o usuário possa ser usado em fluxos autenticados

  Cenário: Cadastrar usuário administrador com payload válido
    Dado que existe uma massa válida para usuário administrador
    Quando é realizada a requisição de cadastro de usuário pela API
    Então a API deve retornar usuário cadastrado com sucesso
