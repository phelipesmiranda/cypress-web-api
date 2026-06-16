import { EnvironmentConfig } from '../config/environment';
import { StringUtils } from '../utils/string-utils';

export class UserFactory {
  static createAdminUser() {
    const suffix = StringUtils.buildUniqueSuffix();

    return {
      nome: `Administrador Automacao ${suffix}`,
      email: `admin.automacao.${suffix}@teste.com`,
      password: EnvironmentConfig.getDefaultPassword(),
      administrador: 'true'
    };
  }

  static createCustomerUser() {
    const suffix = StringUtils.buildUniqueSuffix();

    return {
      nome: `Cliente Automacao ${suffix}`,
      email: `cliente.automacao.${suffix}@teste.com`,
      password: EnvironmentConfig.getDefaultPassword(),
      administrador: 'false'
    };
  }
}
