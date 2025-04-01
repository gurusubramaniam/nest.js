import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {
   private users = [{
    id : 1,
    name: "Guru",
    email : "Gurutii@gmail.com",
    role: "intern"
   },
   {
    id : 2,
    name: "sample",
    email : "Gurutii@gmail.com",
    role: "admin"
   }]
   findAll(){
    return this.users;
   }
   findOne(id : number) {
    const user = this.users.find((obj) => obj.id === id) || {id:0, name:"", email:"",role: ""};
    return user;
   }
}
