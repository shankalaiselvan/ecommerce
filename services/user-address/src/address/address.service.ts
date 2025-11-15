import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Address, AddressDocument } from './schemas/address.schema';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(
    @InjectModel(Address.name) private addressModel: Model<AddressDocument>,
  ) {}

  async createAddress(createAddressDto: CreateAddressDto) {
    const address = new this.addressModel({
      ...createAddressDto,
      userId: new Types.ObjectId(createAddressDto.userId),
    });

    const savedAddress = await address.save();

    return {
      message: 'Address created successfully',
      address: savedAddress,
    };
  }

  async getAddressesByUserId(userId: string) {
    const addresses = await this.addressModel.find({ 
      userId: new Types.ObjectId(userId) 
    }).exec();

    return {
      addresses,
      count: addresses.length,
    };
  }

  async getAddressById(id: string) {
    const address = await this.addressModel.findById(id);

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    return {
      address,
    };
  }

  async updateAddress(id: string, updateAddressDto: UpdateAddressDto) {
    const address = await this.addressModel.findByIdAndUpdate(
      id,
      { $set: updateAddressDto },
      { new: true },
    );

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    return {
      message: 'Address updated successfully',
      address,
    };
  }

  async deleteAddress(id: string) {
    const address = await this.addressModel.findByIdAndDelete(id);

    if (!address) {
      throw new NotFoundException('Address not found');
    }

    return {
      message: 'Address deleted successfully',
    };
  }
}

