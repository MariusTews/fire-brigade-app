import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository, UpdateResult } from 'typeorm';
import User from './user.entity';
import License from 'src/license/license.entity';
import LoginUserDto from './loginUserDto';
import CreateUserDto from './createUserDto';
import EditUserDto from './editUserDto';
import setUserFireBrigadeDto from './setUserFireBrigadeDto';
import FireBrigade from 'src/fire-brigade/fireBrigade.entity';
import * as bcrypt from 'bcrypt';
import UserCredentials from './userCredentials.entity';
import Constants from 'src/util/constants';
import CertifiedCourseDto from './certifiedCourseDto';
import CertifiedCourse from './certifiedCourse.entity';

/**
 * @author Jannis Umbach
 * @description Service class for the user entity to handle all database operations.
 */
@Injectable()
export class UserService {
  /**
   *
   * @param dataSource Datasource to connect to the database
   * @param userRepository Repository to handle user database operations
   * @param userCredentialsRepository Repository to handle user credentials database operations
   * @param certfiedCourseRepository Repository to handle certified course database operations
   */
  constructor(
    private dataSource: DataSource,
    @InjectRepository(User)
    private userRepository: Repository<User>,
    @InjectRepository(UserCredentials)
    private userCredentialsRepository: Repository<UserCredentials>,
    @InjectRepository(CertifiedCourse)
    private certfiedCourseRepository: Repository<CertifiedCourse>,
  ) {}

  /**
   *
   * @param user LoginUserDto with all required information to login
   * @returns new created user
   * @description
   * Try to login a user with the given credentials. If the user is found and the password matches, the user and a boolean which indicates if its terms
   * of rights version is actual will be returned.
   * To compare the passwords bcrypt is used.
   */
  async loginUser(user: LoginUserDto): Promise<{ foundUser: User; termsOfRightsActual: boolean }> {
    const foundUser: User = await this.updateUser(
      await this.userRepository.findOne({ where: { username: user.userName }, relations: ['fireBrigade'] }),
    );

    if (foundUser != null) {
      const foundCredentials: UserCredentials = await this.userCredentialsRepository.findOne({
        where: { username: user.userName },
      });
      if (foundCredentials != null) {
        const match = await bcrypt.compare(user.userPassword, foundCredentials.hashedPassword);
        if (match) {
          const termsOfRightsActual = foundUser.termsOfRightsVersion == Constants.TERMS_OF_RIGHTS_VERSION;
          return { foundUser, termsOfRightsActual };
        } else {
          return null;
        }
      } else {
        return null;
      }
    } else {
      return null;
    }
  }

  /**
   *
   * @param user User to update
   * @returns the updated user
   * @description
   * Updates the last login date and the amount of logins of the given user.
   * This method is called when a user logs in.
   */
  async updateUser(user: User) {
    if (user != null) {
      user.lastLogin = new Date().toISOString();
      user.amountOfLogins++;
      await this.userRepository.save(user);
    }
    return user;
  }

  /**
   *
   * @returns all users of the database
   */
  async findAll(): Promise<User[]> {
    return await this.userRepository.find({ loadRelationIds: true });
  }

  /**
   *
   * @param userId Id of the user to find
   * @returns the user with the given id and a boolean which indicates if its terms of rights version is actual
   */
  async findOne(userId: string): Promise<{ user: User; termsOfRightsActual: boolean }> {
    const user: User = await this.userRepository.findOne({
      where: { userId: userId },
      relations: ['certifiedCourse', 'fireBrigade', 'license'],
    });
    return { user: user, termsOfRightsActual: user.termsOfRightsVersion == Constants.TERMS_OF_RIGHTS_VERSION };
  }

  /**
   *
   * @param user CreateUserDto with all required information to create the credentials
   * @description
   * Hashes the password of the given user and creates the credentials for the user.
   * To hash the password bcrypt is used. This makes it safe to store the password in the database.
   * Documentation: https://docs.nestjs.com/security/encryption-and-hashing
   */
  async createCredentials(user: CreateUserDto) {
    await bcrypt.genSalt(10, (err: any, salt: any) => {
      bcrypt.hash(user.userPassword, salt, (err: any, hash: any) => {
        const userCredentials: UserCredentials = new UserCredentials();
        userCredentials.username = user.username;
        userCredentials.hashedPassword = hash;
        this.userCredentialsRepository.save(userCredentials);
      });
    });
  }

  /**
   *
   * @param file profile picture of the user
   * @param user CreateUserDto with all required information to create the user
   * @returns the new created user
   * @description
   * Creates a new user with the given information and the given profile picture.
   */
  async createOne(file: Express.Multer.File, user: CreateUserDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const license: License = new License();
      const date = new Date();
      date.setMonth(date.getMonth() + 6);
      license.validUntil = date.toISOString();
      await queryRunner.manager.save(license);

      const newUser: User = new User();
      newUser.username = user.username;
      newUser.name = user.name;
      newUser.address = user.address;
      newUser.telephoneNumber = user.telephoneNumber;
      newUser.rank = user.rank;
      newUser.position = user.position;
      if (file !== undefined && file !== null && file.mimetype !== undefined) {
        if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
          newUser.profilePicture = file !== undefined ? file.buffer : null;
        }
      }
      // newUser.certifiedCourses = user.certifiedCourses;
      newUser.lastLogin = '';
      newUser.amountOfLogins = 0;
      newUser.license = license;
      newUser.termsOfRightsVersion = Constants.TERMS_OF_RIGHTS_VERSION;

      await queryRunner.manager.save(newUser);
      await queryRunner.commitTransaction();
      return newUser;
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  /**
   *
   * @param file PDF file of the certified course
   * @param certifiedCurse CertifiedCourseDto with all required information to create the certified course
   * @param userId id of the user who owns the certified course
   * @returns the new created certified course
   * @description
   * Creates a new certified course with the given information and the given PDF file for a specific user.
   */
  async addCertifiedCourse(file: Express.Multer.File, certifiedCurse: CertifiedCourseDto, userId: string) {
    const newCertifiedCourse = new CertifiedCourse();
    newCertifiedCourse.name = certifiedCurse.name;
    newCertifiedCourse.acquiredAt = certifiedCurse.acquiredAt;
    newCertifiedCourse.file = file.buffer;
    newCertifiedCourse.owner = await this.userRepository.findOne({ where: { userId: userId } });
    await this.certfiedCourseRepository.save(newCertifiedCourse);
    return newCertifiedCourse;
  }

  /**
   *
   * @param dto setUserFireBrigadeDto with all required information to set the fire brigade of the user
   * @description
   * Sets the fire brigade of the user with the given information. After that the user is a member of the given fire brigade.
   */
  async setFireBrigade(dto: setUserFireBrigadeDto) {
    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const userId: string = dto.userId;

      const fireBrigade = new FireBrigade();
      fireBrigade.fireBrigadeId = dto.fireBrigadeId;
      await queryRunner.manager.update(User, { userId }, { fireBrigade: fireBrigade });
      await queryRunner.commitTransaction();
    } catch (err) {
      console.log(err);
      await queryRunner.rollbackTransaction();
    } finally {
      await queryRunner.release();
    }
  }

  /**
   *
   * @param id id of the user which should be edited
   * @description
   * Changes specific attributes of the user with the given id based on the editMode.
   */
  async editOne(id: string, file: Express.Multer.File, user: EditUserDto): Promise<any> {
    switch (user.editMode) {
      case 'name':
        return await this.userRepository.update({ userId: id }, { name: user.payload.name });
      case 'password':
        const foundCredentials: UserCredentials = await this.userCredentialsRepository.findOne({
          where: { username: user.payload.username },
        });
        await bcrypt.genSalt(10, (err: any, salt: any) => {
          bcrypt.hash(user.payload.password, salt, async (err: any, hash: any) => {
            if (foundCredentials != null) {
              await this.userCredentialsRepository.update(
                { username: user.payload.username },
                { hashedPassword: hash },
              );
            } else {
              return null;
            }
          });
        });
        break;
      case 'position':
        return await this.userRepository.update({ userId: id }, { position: user.payload.position });
      case 'username':
        const foundUser: User = await this.userRepository.findOne({ where: { username: user.payload.username } });
        if (foundUser != null) {
          return null;
        } else {
          return await this.userRepository.update({ userId: id }, { username: user.payload.username });
        }
      case 'profilePicture':
        if (file != undefined && (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png')) {
          return await this.userRepository.update(
            { userId: id },
            { profilePicture: file != undefined ? file.buffer : null },
          );
        } else if (file == undefined) {
          return await this.userRepository.update({ userId: id }, { profilePicture: null });
        }
        return;
      case 'phone':
        return await this.userRepository.update({ userId: id }, { telephoneNumber: user.payload.phone });
      case 'address':
        return await this.userRepository.update({ userId: id }, { address: user.payload.address });
      case 'certifiedCourses':
        return await this.certfiedCourseRepository.delete({ courseId: user.payload.certifiedCourseId });
      default:
        throw new Error(`Invalid edit mode: ${user.editMode}`);
    }
  }

  /**
   *
   * @param id id of the user which should get an updated terms of rights version
   * @returns an update result which indicates if the update was successful
   * @description
   * Updates the terms of rights version to the latest of the user with the given id.
   */
  async refreshTermsOfRights(id: string): Promise<UpdateResult> {
    const updateResult: UpdateResult = await this.userRepository.update(
      { userId: id },
      { termsOfRightsVersion: Constants.TERMS_OF_RIGHTS_VERSION },
    );
    return updateResult;
  }
}
