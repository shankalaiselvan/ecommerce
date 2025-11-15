import { Controller, Get, Post, Put, Delete, Body, Param } from '@nestjs/common';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Controller('address')
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post()
  createAddress(@Body() createAddressDto: CreateAddressDto) {
    return this.addressService.createAddress(createAddressDto);
  }

  @Get('user/:userId')
  getAddressesByUserId(@Param('userId') userId: string) {
    return this.addressService.getAddressesByUserId(userId);
  }

  @Get(':id')
  getAddressById(@Param('id') id: string) {
    return this.addressService.getAddressById(id);
  }

  @Put(':id')
  updateAddress(@Param('id') id: string, @Body() updateAddressDto: UpdateAddressDto) {
    return this.addressService.updateAddress(id, updateAddressDto);
  }

  @Delete(':id')
  deleteAddress(@Param('id') id: string) {
    return this.addressService.deleteAddress(id);
  }
}

