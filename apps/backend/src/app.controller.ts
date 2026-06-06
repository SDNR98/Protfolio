import { Controller, Get, Post, Body } from '@nestjs/common';
import { AppService, Project, ContactDto } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('projects')
  getProjects(): Project[] {
    return this.appService.getProjects();
  }

  @Post('contact')
  handleContact(@Body() contactDto: ContactDto): { success: boolean; transactionId: string } {
    return this.appService.handleContactSubmit(contactDto);
  }
}
