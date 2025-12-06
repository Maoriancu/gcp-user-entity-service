import {
  IsString,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  Matches,
  MinLength,
  MaxLength,
} from 'class-validator';
import { IsValidPhone } from './validators/phone.validator';

export class CreateEntityDto {
  @IsString()
  @IsNotEmpty({ message: 'First name is required' })
  @MinLength(2, { message: 'First name must be at least 2 characters' })
  @MaxLength(50, { message: 'First name must be less than 50 characters' })
  @Matches(/^[a-zA-ZÀ-ÿ\s'-]+$/, {
    message:
      'First name can only contain letters, spaces, hyphens, and apostrophes',
  })
  @Matches(/^(?!['-])[a-zA-ZÀ-ÿ\s'-]+(?<!['-])$/, {
    message: 'First name cannot start or end with special characters',
  })
  @Matches(/.*[a-zA-ZÀ-ÿ].*/, {
    message: 'First name must contain at least one letter',
  })
  firstName: string;

  @IsString()
  @IsNotEmpty({ message: 'Last name is required' })
  @MinLength(2, { message: 'Last name must be at least 2 characters' })
  @MaxLength(50, { message: 'Last name must be less than 50 characters' })
  @Matches(/^[a-zA-ZÀ-ÿ\s'-]+$/, {
    message:
      'Last name can only contain letters, spaces, hyphens, and apostrophes',
  })
  @Matches(/^(?!['-])[a-zA-ZÀ-ÿ\s'-]+(?<!['-])$/, {
    message: 'Last name cannot start or end with special characters',
  })
  @Matches(/.*[a-zA-ZÀ-ÿ].*/, {
    message: 'Last name must contain at least one letter',
  })
  lastName: string;

  @IsEmail({}, { message: 'Please enter a valid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  @MaxLength(254, { message: 'Email address is too long' })
  email: string;

  @IsString()
  @IsOptional()
  @IsValidPhone()
  phone?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200, { message: 'Address must be less than 200 characters' })
  address?: string;
}
