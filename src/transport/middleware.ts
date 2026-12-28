import type { TransportMiddleware, TransportNext } from "../core/ports";

export function composeMiddleware(
  middlewares: readonly TransportMiddleware[],
  terminal: TransportNext,
): TransportNext {
  return middlewares.reduceRight<TransportNext>(
    (next, middleware) => (options) => middleware(options, next),
    terminal,
  );
}
