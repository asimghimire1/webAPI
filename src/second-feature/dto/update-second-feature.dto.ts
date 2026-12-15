import { PartialType } from '@nestjs/mapped-types';
import { CreateSecondFeatureDto } from './create-second-feature.dto.js';

// Same fields and rules as the create DTO, but every field may be left out.
// skipNullProperties: false means a field can be omitted, but not set to null.
export class UpdateSecondFeatureDto extends PartialType(CreateSecondFeatureDto, {
  skipNullProperties: false,
}) {}
