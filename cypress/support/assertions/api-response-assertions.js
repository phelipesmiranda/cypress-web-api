export class ApiResponseAssertions {
  static shouldHaveStatus(response, expectedStatus) {
    expect(response.status, 'status code da resposta').to.eq(expectedStatus);
  }

  static shouldHaveMessage(response, expectedMessage) {
    expect(response.body, 'body da resposta').to.have.property('message', expectedMessage);
  }

  static shouldHaveProperty(response, propertyName) {
    expect(response.body, `propriedade ${propertyName}`).to.have.property(propertyName);
    expect(response.body[propertyName], `valor da propriedade ${propertyName}`).to.not.be.empty;
  }

  static shouldHaveAuthorizationToken(response) {
    expect(response.body, 'body da resposta').to.have.property('authorization');
    expect(response.body.authorization, 'token de autorização').to.be.a('string').and.not.be.empty;
  }
}
