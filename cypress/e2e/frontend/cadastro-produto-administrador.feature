# language: pt
@frontend @produtos @smoke
Funcionalidade: Cadastro de produto pelo administrador
  Como pessoa administradora da aplicação
  O sistema deve permitir cadastro de produto
  Para que o produto seja exibido na listagem administrativa

  Cenário: Cadastrar produto com usuário administrador autenticado
    Dado que existe um usuário administrador autenticado no frontend
    Quando o administrador cadastra um produto válido pelo frontend
    Então o produto deve ser apresentado na listagem administrativa
