import { Body, Controller, Delete, Get, Param, Post, Put } from "@nestjs/common";
import { MyFeatureService } from "./my-feature.service.js";
import { CreateUserDTO } from "./dto/create-user.dto.js";
import { UpdateUserDTO } from "./dto/update-user.dto.js";

@Controller('first-feature') // prefix localhost:8080/first-feature
export class MyFeatureController{ 
  constructor(private readonly myFeatureService: MyFeatureService) {}
    @Get("/show") // localhost:8080/first-feature/show
    getFirstFeature(){
        return "My First Feature"
    }
    @Get("/") // localhost:8080/first-feature/
    getUser(){
      return this.myFeatureService.getUserData();
    }
    @Post("/")
    createUser( 
        @Body() userInput: CreateUserDTO 
        
    ){
        return this.myFeatureService.createUserData(userInput);
    }
    @Get("/id/:id")
    getUserById(@Param("id") id: string){
        return this.myFeatureService.getUserById(id);
    }
    @Put("/id/:id")
    updateUser(
        @Param("id") id: string,
        @Body() userInput: UpdateUserDTO
    ){
        return this.myFeatureService.updateUserData(id, userInput);
    }
    @Delete("/id/:id")
    deleteUser(@Param("id") id: string){
        return id === "123" ? "Deleted" : "Not Deleted";
    }
}