import { StringUtils } from '../utils/string-utils';

export class ProductFactory {
  static createProduct() {
    const suffix = StringUtils.buildUniqueSuffix();

    return {
      nome: `Produto Automacao ${suffix}`,
      preco: 129,
      descricao: `Produto cadastrado automaticamente pelo Cypress ${suffix}`,
      quantidade: 15
    };
  }
}
