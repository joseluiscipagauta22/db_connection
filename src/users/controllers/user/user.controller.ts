import { Controller, Get } from '@nestjs/common';
import { UserService } from 'src/users/services/user/user.service';

@Controller('user')
export class UserController {

    constructor(private usersService: UserService){

    }

    @Get()
    getUsers() {
        return this.usersService.findAll();
    }
}
