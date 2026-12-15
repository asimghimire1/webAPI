import { IsEmail, IsOptional, IsString } from 'class-validator';

// Optional because the service fills in a default when a field is missing
export class CreateUserDTO {
    @IsOptional()
    @IsString()
    name: string;

    @IsOptional()
    @IsEmail()
    email: string;
}
