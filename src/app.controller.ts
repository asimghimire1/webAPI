import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { AppService } from './app.service.js';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/greet')
  getGreet(){
    return 'Hello from the greet endpoint!';
  }
  @Get('/get/:name')
  getGreetWithName(@Param('name') myName: string){
    return `Hello, ${myName}!`;
  }
  

  @Post('/create')
  createData(
    @Body() myData: any
  ){
    const { name, age } = myData;
    return "Created: " + name
  }
  @Put('/update/:uuid')
  updateData(
    @Param('uuid') myUuid: string,
    @Body() myData: { name: string, age: number }
  ){
    const { name, age } = myData;
    return { fullName: name, age: age, uid: myUuid };
  }

  @Delete('/delete/:uuid')
  deleteData(@Param('uuid') myUuid: string): string {
    return myUuid === '123' ? 'Deleted successfully' : 'Not Deleted';
  }
}



