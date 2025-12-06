import { Test, TestingModule } from '@nestjs/testing';
import { EntitiesController } from './entities.controller';
import { EntitiesService } from './entities.service';

describe('EntitiesController', () => {
  let controller: EntitiesController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [EntitiesController],
      providers: [EntitiesService],
    }).compile();

    controller = module.get<EntitiesController>(EntitiesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should create an entity', () => {
    const createEntityDto = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '123-456-7890',
      address: '123 Main St',
    };

    const result = controller.create(createEntityDto);
    expect(result).toHaveProperty('id');
    expect(result.firstName).toBe(createEntityDto.firstName);
    expect(result.lastName).toBe(createEntityDto.lastName);
    expect(result.email).toBe(createEntityDto.email);
  });

  it('should return all entities', () => {
    const createEntityDto = {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
    };

    controller.create(createEntityDto);
    const result = controller.findAll();
    expect(Array.isArray(result)).toBe(true);
    expect(result.length).toBeGreaterThan(0);
  });
});
