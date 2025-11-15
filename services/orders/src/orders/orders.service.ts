import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { Order, OrderDocument, OrderStatus, PaymentStatus } from './schemas/order.schema';
import { CreateOrderDto } from './dto/create-order.dto';
import { UpdateOrderStatusDto } from './dto/update-order-status.dto';
import { UpdatePaymentStatusDto } from './dto/update-payment-status.dto';

@Injectable()
export class OrdersService {
  private cartServiceUrl: string;
  private addressServiceUrl: string;

  constructor(
    @InjectModel(Order.name) private orderModel: Model<OrderDocument>,
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    this.cartServiceUrl = this.configService.get<string>('CART_SERVICE_URL');
    this.addressServiceUrl = this.configService.get<string>('ADDRESS_SERVICE_URL');
  }

  async createOrder(createOrderDto: CreateOrderDto) {
    const { userId, addressId, paymentMethod } = createOrderDto;

    // Verify address exists
    const address = await this.getAddressDetails(addressId);
    if (!address) {
      throw new NotFoundException('Address not found');
    }

    // Get cart items from Cart service
    const cart = await this.getCartDetails(userId);
    
    if (!cart || !cart.items || cart.items.length === 0) {
      throw new BadRequestException('Cart is empty');
    }

    // Create order
    const order = new this.orderModel({
      userId: new Types.ObjectId(userId),
      addressId: new Types.ObjectId(addressId),
      items: cart.items.map(item => ({
        productId: item.productId,
        quantity: item.quantity,
        price: item.price,
        salePrice: item.salePrice,
        totalItemPrice: item.totalItemPrice,
      })),
      orderTotal: cart.cartTotal,
      paymentMethod,
      paymentStatus: PaymentStatus.PENDING,
      orderStatus: OrderStatus.PENDING,
      orderedAt: new Date(),
    });

    const savedOrder = await order.save();

    // Clear cart after order creation
    await this.clearCart(userId);

    return {
      message: 'Order created successfully',
      order: savedOrder,
    };
  }

  async listOrdersByUser(userId: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      this.orderModel
        .find({ userId: new Types.ObjectId(userId) })
        .sort({ orderedAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.orderModel.countDocuments({ userId: new Types.ObjectId(userId) }),
    ]);

    return {
      orders,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async getOrderById(orderId: string) {
    const order = await this.orderModel.findById(orderId);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return {
      order,
    };
  }

  async updateOrderStatus(updateOrderStatusDto: UpdateOrderStatusDto) {
    const { orderId, orderStatus } = updateOrderStatusDto;

    const order = await this.orderModel.findByIdAndUpdate(
      orderId,
      { $set: { orderStatus } },
      { new: true },
    );

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return {
      message: 'Order status updated successfully',
      order,
    };
  }

  async updatePaymentStatus(updatePaymentStatusDto: UpdatePaymentStatusDto) {
    const { orderId, paymentStatus, transactionId } = updatePaymentStatusDto;

    const updateData: any = { paymentStatus };
    if (transactionId) {
      updateData.transactionId = transactionId;
    }

    const order = await this.orderModel.findByIdAndUpdate(
      orderId,
      { $set: updateData },
      { new: true },
    );

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    return {
      message: 'Payment status updated successfully',
      order,
    };
  }

  async cancelOrder(orderId: string) {
    const order = await this.orderModel.findById(orderId);

    if (!order) {
      throw new NotFoundException('Order not found');
    }

    if (order.orderStatus === OrderStatus.DELIVERED) {
      throw new BadRequestException('Cannot cancel delivered order');
    }

    if (order.orderStatus === OrderStatus.CANCELLED) {
      throw new BadRequestException('Order is already cancelled');
    }

    order.orderStatus = OrderStatus.CANCELLED;
    await order.save();

    return {
      message: 'Order cancelled successfully',
      order,
    };
  }

  async listAllOrders(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [orders, total] = await Promise.all([
      this.orderModel
        .find()
        .sort({ orderedAt: -1 })
        .skip(skip)
        .limit(limit)
        .exec(),
      this.orderModel.countDocuments(),
    ]);

    return {
      orders,
      pagination: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  private async getCartDetails(userId: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.cartServiceUrl}/cart/${userId}`)
      );
      return response.data.cart;
    } catch (error) {
      throw new BadRequestException('Failed to fetch cart details');
    }
  }

  private async getAddressDetails(addressId: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.addressServiceUrl}/address/${addressId}`)
      );
      return response.data.address;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }
      throw new BadRequestException('Failed to fetch address details');
    }
  }

  private async clearCart(userId: string): Promise<void> {
    try {
      await firstValueFrom(
        this.httpService.delete(`${this.cartServiceUrl}/cart/clear/${userId}`)
      );
    } catch (error) {
      // Log error but don't fail the order creation
      console.error('Failed to clear cart:', error.message);
    }
  }
}

