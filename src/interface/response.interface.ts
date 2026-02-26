export interface iResponse {
  code: 200 | 201 | 500 | 501 | 503
  msg: unknown,
  data?: unknown
}