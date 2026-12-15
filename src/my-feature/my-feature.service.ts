import { Injectable } from "@nestjs/common";
import { User } from "./entity/user.entity.js";
import { CreateUserDTO } from "./dto/create-user.dto.js";
import { UpdateUserDTO } from "./dto/update-user.dto.js";


@Injectable()
export class MyFeatureService {
  getUserData() {
            return User;
    

  }

  createUserData(userData: CreateUserDTO) {
    const newUser = { 
            id: User.length + 1, 
            name: userData.name ?? "Default Name",
            email: userData.email ?? "Default email", 
        }
        User.push(newUser)
        return newUser

  }

  getUserById(id: string) {
    return User.find((user) => user.id === Number(id));
  }

  updateUserData(id: string, userData: UpdateUserDTO) {
    const user = User.find((item) => item.id === Number(id));

    if (user) {
      if (userData.name) {
        user.name = userData.name;
      }
      if (userData.email) {
        user.email = userData.email;
      }
    }

    return user;
  }
}