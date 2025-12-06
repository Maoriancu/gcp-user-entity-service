import { Injectable } from '@nestjs/common';
import { CreateEntityDto } from './dto/create-entity.dto';
import { Entity } from './dto/entity.dto';

@Injectable()
export class EntitiesService {
  private entities: Entity[] = [];

  create(createEntityDto: CreateEntityDto): Entity {
    const entity: Entity = {
      id: this.generateId(),
      ...createEntityDto,
      createdAt: new Date(),
    };
    this.entities.push(entity);
    return entity;
  }

  findAll(): Entity[] {
    return this.entities;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }
}
