"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const testing_1 = require("@nestjs/testing");
const jwt_1 = require("@nestjs/jwt");
const common_1 = require("@nestjs/common");
const bcrypt = require("bcryptjs");
const auth_service_1 = require("./auth.service");
const users_service_1 = require("../users/users.service");
describe('AuthService', () => {
    let authService;
    let usersService;
    let jwtService;
    beforeEach(async () => {
        const mockUsersService = {
            findByEmail: jest.fn(),
            create: jest.fn(),
            findById: jest.fn(),
        };
        const mockJwtService = {
            sign: jest.fn().mockReturnValue('mock-jwt-token'),
        };
        const module = await testing_1.Test.createTestingModule({
            providers: [
                auth_service_1.AuthService,
                { provide: users_service_1.UsersService, useValue: mockUsersService },
                { provide: jwt_1.JwtService, useValue: mockJwtService },
            ],
        }).compile();
        authService = module.get(auth_service_1.AuthService);
        usersService = module.get(users_service_1.UsersService);
        jwtService = module.get(jwt_1.JwtService);
    });
    describe('register', () => {
        it('should successfully register a new user', async () => {
            usersService.findByEmail.mockResolvedValue(null);
            usersService.create.mockResolvedValue({
                id: 'uuid-1',
                name: 'John Doe',
                email: 'john@example.com',
                password: 'hashedpassword',
                createdAt: new Date(),
                updatedAt: new Date(),
                investments: [],
            });
            const result = await authService.register({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
            });
            expect(result).toHaveProperty('access_token', 'mock-jwt-token');
            expect(result.user.email).toBe('john@example.com');
        });
        it('should throw ConflictException if email exists', async () => {
            usersService.findByEmail.mockResolvedValue({
                id: 'uuid-1',
                name: 'John Doe',
                email: 'john@example.com',
                password: 'hashedpassword',
                createdAt: new Date(),
                updatedAt: new Date(),
                investments: [],
            });
            await expect(authService.register({
                name: 'John Doe',
                email: 'john@example.com',
                password: 'password123',
            })).rejects.toThrow(common_1.ConflictException);
        });
    });
    describe('login', () => {
        it('should successfully authenticate user with correct credentials', async () => {
            const hashedPassword = await bcrypt.hash('password123', 10);
            usersService.findByEmail.mockResolvedValue({
                id: 'uuid-1',
                name: 'John Doe',
                email: 'john@example.com',
                password: hashedPassword,
                createdAt: new Date(),
                updatedAt: new Date(),
                investments: [],
            });
            const result = await authService.login({
                email: 'john@example.com',
                password: 'password123',
            });
            expect(result).toHaveProperty('access_token', 'mock-jwt-token');
        });
        it('should throw UnauthorizedException on wrong password', async () => {
            const hashedPassword = await bcrypt.hash('password123', 10);
            usersService.findByEmail.mockResolvedValue({
                id: 'uuid-1',
                name: 'John Doe',
                email: 'john@example.com',
                password: hashedPassword,
                createdAt: new Date(),
                updatedAt: new Date(),
                investments: [],
            });
            await expect(authService.login({
                email: 'john@example.com',
                password: 'wrongpassword',
            })).rejects.toThrow(common_1.UnauthorizedException);
        });
    });
});
//# sourceMappingURL=auth.service.spec.js.map