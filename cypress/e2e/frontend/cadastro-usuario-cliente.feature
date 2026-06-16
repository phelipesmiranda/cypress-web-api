# language: pt
@frontend @usuarios @smoke
Funcionalidade: Cadastro de usuário cliente pelo frontend
  Como pessoa visitante da aplicação
  O sistema deve permitir o cadastro de usuário cliente
  Para que o usuário acesse a área de compras

  Cenário: Cadastrar usuário cliente com dados válidos
    Dado que o visitante acessa a tela de cadastro de usuários
    Quando o visitante cadastra um usuário cliente válido pelo frontend
    Então a aplicação deve exibir a área de cliente
