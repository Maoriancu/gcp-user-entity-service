import { Test, TestingModule } from '@nestjs/testing';
import { EntitiesService } from './entities.service';

describe('EntitiesService', () => {
  let service: EntitiesService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [EntitiesService],
    }).compile();

    service = module.get<EntitiesService>(EntitiesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('should create an entity', () => {
    const createEntityDto = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
      phone: '123-456-7890',
      address: '123 Main St',
    };

    const result = service.create(createEntityDto);
    expect(result).toHaveProperty('id');
    expect(result).toHaveProperty('createdAt');
    expect(result.firstName).toBe(createEntityDto.firstName);
    expect(result.lastName).toBe(createEntityDto.lastName);
    expect(result.email).toBe(createEntityDto.email);
  });

  it('should return all entities', () => {
    const createEntityDto1 = {
      firstName: 'John',
      lastName: 'Doe',
      email: 'john.doe@example.com',
    };

    const createEntityDto2 = {
      firstName: 'Jane',
      lastName: 'Smith',
      email: 'jane.smith@example.com',
    };

    service.create(createEntityDto1);
    service.create(createEntityDto2);
    const result = service.findAll();
    expect(result.length).toBe(2);
  });
});
