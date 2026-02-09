export type ApiError = {
  status: number;
  message: string;
};

export type ApiResponse<T> = {
  data: T;
};

export type ApiOptions = {
  token?: string | null;
};

export type HomeResponse = {
  continueLearning?: { title?: string };
  nextLive?: { title?: string; startTime?: string };
  testOfDay?: { title?: string };
};

export type Product = {
  _id: string;
  title: string;
  pricing?: { sale?: number };
};
