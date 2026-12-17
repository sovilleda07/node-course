import { describe, expect, jest, test } from '@jest/globals';
import { envs } from '../src/config/envs';
import { Server } from '../src/presentation/server';

jest.mock('../src/presentation/server');
jest.mock('../src/presentation/routes', () => ({
  AppRoutes: { routes: {} },
}));
// jest.mock('../src/config/envs', () => ({
//   envs: { PORT: envs.PORT, PUBLIC_PATH: envs.PUBLIC_PATH },
// }));

describe('should call server with arguments and start', () => {
  test('should work', () => {
    require('../src/app');

    const ServerMock = jest.mocked(Server);

    expect(ServerMock).toHaveBeenCalledTimes(1);
    expect(Server).toHaveBeenCalledWith({
      port: envs.PORT,
      public_path: envs.PUBLIC_PATH,
      routes: {},
    });
    expect(
      jest.mocked(ServerMock.mock.instances[0].start),
    ).toHaveBeenCalledTimes(1);
  });
});
