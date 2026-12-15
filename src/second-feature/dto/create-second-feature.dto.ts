import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class CreateSecondFeatureDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;
}
