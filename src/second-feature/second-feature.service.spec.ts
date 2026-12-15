import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { SecondFeatureService } from './second-feature.service.js';

describe('SecondFeatureService', () => {
  let service: SecondFeatureService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [SecondFeatureService],
    }).compile();

    service = module.get<SecondFeatureService>(SecondFeatureService);
  });

  it('creates an item and finds it by id', () => {
    const item = service.create({ name: 'Alice', email: 'alice@example.com' });

    expect(item).toEqual({ id: 1, name: 'Alice', email: 'alice@example.com' });
    expect(service.findOne(1)).toEqual(item);
    expect(service.findAll()).toEqual([item]);
  });

  it('updates only the fields that were sent', () => {
    service.create({ name: 'Alice', email: 'alice@example.com' });

    expect(service.update(1, { name: 'Bob' })).toEqual({
      id: 1,
      name: 'Bob',
      email: 'alice@example.com',
    });
  });

  it('removes an item and does not reuse its id', () => {
    service.create({ name: 'Alice', email: 'alice@example.com' });
    service.remove(1);

    expect(service.findAll()).toEqual([]);
    expect(service.create({ name: 'Bob', email: 'bob@example.com' }).id).toBe(2);
  });

  it('throws NotFoundException for an unknown id', () => {
    expect(() => service.findOne(99)).toThrow(NotFoundException);
    expect(() => service.update(99, { name: 'Bob' })).toThrow(NotFoundException);
    expect(() => service.remove(99)).toThrow(NotFoundException);
  });
});
