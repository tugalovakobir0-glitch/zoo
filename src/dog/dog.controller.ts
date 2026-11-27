import { Controller, Get, Param, Query, Req } from '@nestjs/common';
import { DogService } from './dog.service.js';
import express from 'express';

@Controller('dog')
export class DogController {
  constructor(private readonly dogService: DogService) {}

  @Get()
  public getHello(): string {
    return this.dogService.getHello();
  }
  @Get('greet/:id')
  public inroduce(@Param() params: any, @Query() query: any): string {
    console.log('params:', params);
    console.log('quary:', query);
    return this.dogService.inroduce();
  }
}
