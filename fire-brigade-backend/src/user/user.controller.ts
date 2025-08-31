import { Body, Controller, Get, Param, Post, UploadedFile, UseInterceptors } from '@nestjs/common';
import { UserService } from './user.service';
import User from './user.entity';
import LoginUserDto from './loginUserDto';
import CreateUserDto from './createUserDto';
import { FileInterceptor } from '@nestjs/platform-express/multer/interceptors';
import EditUserDto from './editUserDto';
import setUserFireBrigadeDto from './setUserFireBrigadeDto';
import { UpdateResult } from 'typeorm';
import CertifiedCourseDto from './certifiedCourseDto';

@Controller('users')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Post('createUser')
  @UseInterceptors(FileInterceptor('profilePicture'))
  async postUser(@UploadedFile() file: Express.Multer.File, @Body() user: CreateUserDto) {
    let userExists = false;
    const users = await this.userService.findAll();
    for (const u of users) {
      if (u.username == user.username) {
        userExists = true;
      }
    }
    if (!userExists) {
      await this.userService.createCredentials(user);
      return await this.userService.createOne(file, user);
    } else {
      return null;
    }
  }

  @Post('addCertifiedCourse/:id')
  @UseInterceptors(FileInterceptor('file'))
  async addCertifiedCourse(
    @UploadedFile() file: Express.Multer.File,
    @Body() certifiedCourse: CertifiedCourseDto,
    @Param('id') id: string,
  ) {
    return await this.userService.addCertifiedCourse(file, certifiedCourse, id);
  }

  @Post('editUser/:id')
  @UseInterceptors(FileInterceptor('profilePicture'))
  async editUser(
    @Param('id') id: string,
    @UploadedFile() file: Express.Multer.File,
    @Body() user: EditUserDto,
  ): Promise<any> {
    return await this.userService.editOne(id, file, user);
  }

  @Post('setFireBrigade')
  async setFireBrigade(@Body() user: setUserFireBrigadeDto) {
    await this.userService.setFireBrigade(user);
  }

  @Post('login')
  async loginUser(@Body() user: LoginUserDto): Promise<{ foundUser: User; termsOfRightsActual: boolean }> {
    return await this.userService.loginUser(user);
  }

  @Post('refreshTermsOfRights/:id')
  async refreshTermsOfRights(@Param('id') id: string): Promise<UpdateResult> {
    return await this.userService.refreshTermsOfRights(id);
  }

  @Get(':id')
  async getUser(@Param('id') id: string): Promise<{ user: User; termsOfRightsActual: boolean }> {
    return await this.userService.findOne(id);
  }

  @Get()
  async getUsers(): Promise<User[]> {
    return await this.userService.findAll();
  }
}
