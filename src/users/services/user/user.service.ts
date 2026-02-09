import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';

@Injectable()
export class UserService {


    users: User[] = [];

    constructor(@InjectRepository(User) private userRepo: Repository<User>){}


    async findAll(){
        this.users = await this.userRepo.find();
        return this.users;
    }
}
