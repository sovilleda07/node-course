import { Validator } from '../../../config';

export class CreateProductDto {
  // Private porque no quiero se use el constructor fuera de esta clase
  private constructor(
    public readonly name: string,
    public readonly available: boolean,
    public readonly price: number,
    public readonly description: string,
    public readonly user: string, // Id
    public readonly category: string, // Id
  ) {}

  static create(object: { [key: string]: any }): [string?, CreateProductDto?] {
    const { name, available, price, description, user, category } = object;

    if (!name) return ['Missing name'];
    if (!user) return ['Missing user'];
    if (!category) return ['Missing category'];
    if (!Validator.isMongoId(user)) return ['Invalid User Id'];
    if (!Validator.isMongoId(category)) return ['Invalid Category Id'];

    return [
      undefined,
      new CreateProductDto(
        name,
        !!available,
        price,
        description,
        user,
        category,
      ),
    ];
  }
}
