import { ConfigProvider, Effect, Layer } from "effect";
import { HttpClient, HttpClientResponse } from "effect/http";
import { HttpPolicy } from "../../server/services/Http.ts";

export type Reply = { readonly status?: number; readonly body?: unknown };

/**
 * A fake HttpClient answering by URL path. A path with several replies answers them in order
 * (the last one repeats). Every request is recorded in `requests`.
 */
const mockHttp = (routes: Record<string, ReadonlyArray<Reply>>) => {
  const requests: Array<{ path: string; authorization: string | undefined }> = [];
  const queues = new Map(Object.entries(routes).map(([path, replies]) => [path, [...replies]]));
  const layer = Layer.succeed(
    HttpClient.HttpClient,
    HttpClient.make((request, url) => {
      requests.push({ path: url.pathname, authorization: request.headers.authorization });
      const queue = queues.get(url.pathname) ?? [{ status: 404, body: {} }];
      const reply = (queue.length > 1 ? queue.shift() : queue[0]) ?? {};
      return Effect.succeed(
        HttpClientResponse.fromWeb(
          request,
          Response.json(reply.body ?? {}, { status: reply.status ?? 200 }),
        ),
      );
    }),
  );
  return { layer, requests };
};

/** Runs `program` with `service` on the production HTTP policy, a fake client and `config`. */
export const runWithHttp = <A, E, S, LE>(
  program: Effect.Effect<A, E, S>,
  service: Layer.Layer<S, LE, HttpClient.HttpClient>,
  routes: Record<string, ReadonlyArray<Reply>>,
  config: Record<string, string>,
) => {
  const http = mockHttp(routes);
  const layer = service.pipe(
    Layer.provide(HttpPolicy),
    Layer.provide(http.layer),
    Layer.provide(ConfigProvider.layer(ConfigProvider.fromUnknown(config))),
  );
  return program.pipe(
    Effect.provide(layer),
    Effect.map((value) => ({ value, requests: http.requests })),
  );
};
