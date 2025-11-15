import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import { Cart, CartDocument } from './schemas/cart.schema';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateCartDto } from './dto/update-cart.dto';
import { RemoveFromCartDto } from './dto/remove-from-cart.dto';

@Injectable()
export class CartService {
  private productsServiceUrl: string;

  constructor(
    @InjectModel(Cart.name) private cartModel: Model<CartDocument>,
    private httpService: HttpService,
    private configService: ConfigService,
  ) {
    this.productsServiceUrl = this.configService.get<string>('PRODUCTS_SERVICE_URL');
  }

  async addToCart(addToCartDto: AddToCartDto) {
    const { userId, productId, quantity } = addToCartDto;

    // Fetch product details from Products service
    const product = await this.getProductDetails(productId);

    if (!product) {
      throw new NotFoundException('Product not found');
    }

    const effectivePrice = product.salePrice || product.price;
    const totalItemPrice = effectivePrice * quantity;

    let cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });

    if (!cart) {
      // Create new cart
      cart = new this.cartModel({
        userId: new Types.ObjectId(userId),
        items: [{
          productId: new Types.ObjectId(productId),
          quantity,
          price: product.price,
          salePrice: product.salePrice,
          totalItemPrice,
          addedAt: new Date(),
        }],
        cartTotal: totalItemPrice,
        cartItemCount: quantity,
      });
    } else {
      // Update existing cart
      const existingItemIndex = cart.items.findIndex(
        item => item.productId.toString() === productId
      );

      if (existingItemIndex > -1) {
        // Update existing item
        cart.items[existingItemIndex].quantity += quantity;
        cart.items[existingItemIndex].totalItemPrice = 
          effectivePrice * cart.items[existingItemIndex].quantity;
      } else {
        // Add new item
        cart.items.push({
          productId: new Types.ObjectId(productId),
          quantity,
          price: product.price,
          salePrice: product.salePrice,
          totalItemPrice,
          addedAt: new Date(),
        } as any);
      }

      // Recalculate cart totals
      cart.cartTotal = cart.items.reduce((sum, item) => sum + item.totalItemPrice, 0);
      cart.cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);
    }

    await cart.save();

    return {
      message: 'Item added to cart successfully',
      cart,
    };
  }

  async updateCart(updateCartDto: UpdateCartDto) {
    const { userId, productId, quantity } = updateCartDto;

    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      throw new NotFoundException('Item not found in cart');
    }

    if (quantity === 0) {
      // Remove item if quantity is 0
      cart.items.splice(itemIndex, 1);
    } else {
      // Update quantity
      const effectivePrice = cart.items[itemIndex].salePrice || cart.items[itemIndex].price;
      cart.items[itemIndex].quantity = quantity;
      cart.items[itemIndex].totalItemPrice = effectivePrice * quantity;
    }

    // Recalculate cart totals
    cart.cartTotal = cart.items.reduce((sum, item) => sum + item.totalItemPrice, 0);
    cart.cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    await cart.save();

    return {
      message: 'Cart updated successfully',
      cart,
    };
  }

  async removeFromCart(removeFromCartDto: RemoveFromCartDto) {
    const { userId, productId } = removeFromCartDto;

    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    const itemIndex = cart.items.findIndex(
      item => item.productId.toString() === productId
    );

    if (itemIndex === -1) {
      throw new NotFoundException('Item not found in cart');
    }

    cart.items.splice(itemIndex, 1);

    // Recalculate cart totals
    cart.cartTotal = cart.items.reduce((sum, item) => sum + item.totalItemPrice, 0);
    cart.cartItemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    await cart.save();

    return {
      message: 'Item removed from cart successfully',
      cart,
    };
  }

  async getUserCart(userId: string) {
    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });

    if (!cart) {
      return {
        cart: {
          userId,
          items: [],
          cartTotal: 0,
          cartItemCount: 0,
        },
      };
    }

    return {
      cart,
    };
  }

  async clearCart(userId: string) {
    const cart = await this.cartModel.findOne({ userId: new Types.ObjectId(userId) });

    if (!cart) {
      throw new NotFoundException('Cart not found');
    }

    cart.items = [];
    cart.cartTotal = 0;
    cart.cartItemCount = 0;

    await cart.save();

    return {
      message: 'Cart cleared successfully',
      cart,
    };
  }

  private async getProductDetails(productId: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(`${this.productsServiceUrl}/products/${productId}`)
      );
      return response.data.product;
    } catch (error) {
      if (error.response?.status === 404) {
        return null;
      }
      throw new BadRequestException('Failed to fetch product details');
    }
  }
}
