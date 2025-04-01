import { UsersService } from './users.service';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getUser(): {
        id: number;
        name: string;
        email: string;
        role: string;
    }[];
    getUserById(id: string): {
        id: number;
        name: string;
        email: string;
        role: string;
    };
    createUser(user: {}): {};
    updateUserById(id: string, userUpdate: {}): {
        id: string;
    };
}
