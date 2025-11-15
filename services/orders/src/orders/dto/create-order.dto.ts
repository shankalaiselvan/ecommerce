import { IsNotEmpty, IsString, IsEnum } from 'class-validator';
import { PaymentMethod } from '../schemas/order.schema';

export class CreateOrderDto {
  @IsNotEmpty()
  @IsString()
  userId: string;

  @IsNotEmpty()
  @IsString()
  addressId: string;

  @IsNotEmpty()
  @IsEnum(PaymentMethod)
  paymentMethod: PaymentMethod;
}

