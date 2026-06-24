export interface FakeStoreCartProductDto {
  productId: number;
  quantity: number;
}

export interface FakeStoreCartPayloadDto {
  userId: number;
  date: string;
  products: FakeStoreCartProductDto[];
}

export interface FakeStoreCartResponseDto extends FakeStoreCartPayloadDto {
  id: number;
}