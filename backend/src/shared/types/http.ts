import { FastifyRequest } from "fastify";

export type BodyRequest<T> = FastifyRequest<{
  Body: T;
}>;

export type ParamsRequest<T> = FastifyRequest<{
  Params: T;
}>;

export type QueryRequest<T> = FastifyRequest<{
  Querystring: T;
}>;

export type BodyParamsRequest<TBody, TParams> = FastifyRequest<{
  Body: TBody;
  Params: TParams;
}>;

export type BodyQueryRequest<TBody, TQuery> = FastifyRequest<{
  Body: TBody;
  Querystring: TQuery;
}>;