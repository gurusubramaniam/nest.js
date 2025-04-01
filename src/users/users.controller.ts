import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
   constructor(private readonly usersService: UsersService){}
   @Get()
   getUser(): { id: number; name: string; email: string; role: string; }[] {  
    return this.usersService.findAll();
   }
   @Get(':id')
   getUserById(@Param('id') id: string): { id: number; name: string; email: string; role: string; } {
      return this.usersService.findOne(+id); 
   }
   @Post()
   createUser(@Body() user:{}) {
      return user;
   }
   @Patch(':id')
   updateUserById(@Param('id') id: string, @Body() userUpdate: {}) {
      return {id, ...userUpdate};
   }
}