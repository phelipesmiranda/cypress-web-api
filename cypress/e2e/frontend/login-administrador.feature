# language: pt
@frontend @login @smoke
Funcionalidade: Login administrador
  Como pessoa administradora da aplicação
  O sistema deve permitir autenticação válida
  Para que a área administrativa seja acessada

  Cenário: Realizar login com usuário administrador válido
    Dado que existe um usuário administrador válido
    Quando o usuário administrador realiza login pelo frontend
    Então a aplicação deve exibir a área administrativa
