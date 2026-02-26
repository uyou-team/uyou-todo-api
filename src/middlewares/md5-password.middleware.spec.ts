import { Md5PasswordMiddleware } from './md5-password.middleware';

describe('Md5PasswordMiddleware', () => {
  it('should be defined', () => {
    expect(new Md5PasswordMiddleware()).toBeDefined();
  });
});
