import { IsNotEmpty, IsString, IsEnum, IsOptional } from 'class-validator';
import { PaymentStatus } from '../schemas/order.schema';

export class UpdatePaymentStatusDto {
  @IsNotEmpty()
  @IsString()
  orderId: string;

  @IsNotEmpty()
  @IsEnum(PaymentStatus)
  paymentStatus: PaymentStatus;

  @IsOptional()
  @IsString()
  transactionId?: string;
}

