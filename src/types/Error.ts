export type ApiValidationError = {
  field: string;
  message: string;
};

export type CustomErrorResponse = {
  data: {
    detail: string;
  };
};

// TODO: сделать джинейрик
export type CustomDataResponse = {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  data: any;
};

export type CustomResponse = CustomDataResponse | CustomErrorResponse;
