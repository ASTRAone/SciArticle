import { waitFor } from '@testing-library/react';

import { RestService } from '@services/RestService';

type InterceptorMock = (value: unknown) => Promise<void>;

jest.mock('axios', () => {
  const handlers: InterceptorMock[] = [];
  const interceptors = {
    response: {
      use: (successHandler: InterceptorMock, errorHandler: InterceptorMock) => {
        successHandler && handlers.push(successHandler);
        errorHandler && handlers.push(errorHandler);
      },
    },
  };

  const axiosInstance = {
    request: (params: unknown) =>
      new Promise((resolve) => resolve({ response: params })).then((result) => {
        handlers.forEach(async (fn) => {
          try {
            await fn(result);
          } catch (error) {}
        });
      }),
    interceptors,
  };

  return {
    create: () => axiosInstance,
  };
});

describe('RestService', () => {
  const restService = RestService.getInstance();

  it('should be singleton', () => {
    const instance1 = RestService.getInstance();
    const instance2 = RestService.getInstance();

    expect(restService).toStrictEqual(instance1);
    expect(restService).toStrictEqual(instance2);
    expect(instance1).toStrictEqual(instance2);
  });

  it('should trigger error interceptor', async () => {
    const interceptor = jest.fn();

    const url = '/test';
    const actualParams = {
      method: 'GET',
      url,
    };

    restService.addInterceptors(interceptor);
    await waitFor(() => restService.GET(url));

    expect(interceptor).toHaveBeenCalledWith(actualParams);
  });
});
