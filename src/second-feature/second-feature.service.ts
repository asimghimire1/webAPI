import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateSecondFeatureDto } from './dto/create-second-feature.dto.js';
import { UpdateSecondFeatureDto } from './dto/update-second-feature.dto.js';
import { SecondFeature } from './entities/second-feature.entity.js';

@Injectable()
export class SecondFeatureService {
  // Kept in memory: the data resets every time the app restarts.
  private readonly items: SecondFeature[] = [];
  private nextId = 1;

  create(createSecondFeatureDto: CreateSecondFeatureDto): SecondFeature {
    const item: SecondFeature = {
      id: this.nextId++,
      name: createSecondFeatureDto.name,
      email: createSecondFeatureDto.email,
    };
    this.items.push(item);
    return item;
  }

  findAll(): SecondFeature[] {
    return this.items;
  }

  findOne(id: number): SecondFeature {
    const item = this.items.find((current) => current.id === id);
    if (!item) {
      throw new NotFoundException(`Second feature #${id} not found`);
    }
    return item;
  }

  update(id: number, updateSecondFeatureDto: UpdateSecondFeatureDto): SecondFeature {
    const item = this.findOne(id);
    item.name = updateSecondFeatureDto.name ?? item.name;
    item.email = updateSecondFeatureDto.email ?? item.email;
    return item;
  }

  remove(id: number): SecondFeature {
    const item = this.findOne(id);
    this.items.splice(this.items.indexOf(item), 1);
    return item;
  }
}
