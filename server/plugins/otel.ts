/**
 * Vercel tracing for requests served by the Vercel Function (enable it under the project's
 * Settings → Tracing). Effect spans reach it through `OtelTracer.layerGlobal`
 * (server/utils/effect.ts). Skipped locally and during prerender: there is no Vercel request
 * context there, so nothing would be recorded. By default trace headers only go to this
 * deployment's own URLs, never to third-party APIs.
 *
 * Imported lazily. A static import runs while Nitro prerenders, and a production OTEL
 * environment can throw from that module before the prerender flag is consulted.
 */
export default defineNitroPlugin(() => {
  if (!process.env.VERCEL || import.meta.prerender) return;
  import("@vercel/otel")
    .then(({ registerOTel }) => {
      registerOTel({ serviceName: "joelkuijper.me" });
    })
    .catch((error: unknown) => {
      console.warn("OpenTelemetry registration skipped", error);
    });
});
