

export interface IResponse<T = any, z = any> {
    message?: boolean;
     data?: T;
     extra?: z;
      status?: number
}