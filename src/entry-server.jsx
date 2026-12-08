import { Writable } from "node:stream";
import { renderToPipeableStream } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import AppRoutes from "./AppRoutes";

// Every page except Home is lazy-loaded (see AppRoutes.jsx). renderToString can't wait for a
// lazy page, so it used to write an empty <Suspense> fallback and the browser had to build the
// page from scratch (React error #419). The streaming renderer waits for every lazy page to load
// (onAllReady), so each prerendered file holds the page's full content. In the browser, React
// keeps that HTML on screen while the page's code downloads, then takes it over.
export const render = (url) =>
  new Promise((resolve, reject) => {
    let failed = null;
    const chunks = [];

    const sink = new Writable({
      write(chunk, _encoding, callback) {
        chunks.push(Buffer.from(chunk));
        callback();
      },
      final(callback) {
        callback();
        if (failed) reject(failed);
        else resolve({ appHtml: Buffer.concat(chunks).toString("utf8") });
      },
    });

    const { pipe } = renderToPipeableStream(
      <div className="m-0 p-0">
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </div>,
      {
        onAllReady() {
          pipe(sink);
        },
        onShellError(error) {
          reject(error);
        },
        // An error inside the page would otherwise be written as a client-side fallback
        // and pass silently, so fail the build instead.
        onError(error) {
          failed = new Error(`Prerender of ${url} failed: ${error?.message ?? error}`);
        },
      },
    );
  });
