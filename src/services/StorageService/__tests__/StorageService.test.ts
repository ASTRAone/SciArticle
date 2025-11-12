import { StorageService } from '@services/StorageService';

type StorageMock = Storage & {
  data: Map<string, string>;
};

const storageMock: StorageMock = {
  data: new Map(),
  get length() {
    return this.data.size;
  },
  clear() {
    this.data.clear();
  },
  key(index: number): string | null {
    return [...this.data.values()][index] ?? null;
  },
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  },
  removeItem(key: string) {
    this.data.delete(key);
  },
  setItem(key: string, value: string) {
    this.data.set(key, value);
  },
};

describe('StorageService', () => {
  const storageService = StorageService.getInstance(storageMock);

  const actualKey = 'key';
  const actualValue = 'value';

  it('should be singleton', () => {
    const instance1 = StorageService.getInstance();
    const instance2 = StorageService.getInstance();

    expect(storageService).toStrictEqual(instance1);
    expect(storageService).toStrictEqual(instance2);
    expect(instance1).toStrictEqual(instance2);
  });

  it('should set&remove item', () => {
    expect(storageService.getItem(actualKey)).toBeNull();

    storageService.setItem(actualKey, actualValue);

    expect(storageService.getItem(actualKey)).toEqual(actualValue);
    expect(storageService.getKey(0)).toEqual(actualValue);

    storageService.removeItem(actualKey);

    expect(storageService.getItem(actualKey)).toBeNull();
  });

  it('should clear storage', () => {
    const actualKey = 'key';
    const actualValue = 'value';

    storageService.setItem(actualKey, actualValue);

    expect(storageService.getLength()).toBeGreaterThan(0);

    storageService.clear();

    expect(storageService.getLength()).toEqual(0);
  });
});
