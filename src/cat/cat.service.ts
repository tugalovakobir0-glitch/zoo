import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
  getHello(): string {
    return 'MEYOW!';
  }

  inroduce(): string {
    return 'My name is TOM!';
  }
}
