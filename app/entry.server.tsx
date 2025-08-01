import { PassThrough } from "stream";
import type { EntryContext } from "@remix-run/node";
import { RemixServer } from "@remix-run/react";
import { renderToPipeableStream } from "react-dom/server";
import isbot from "isbot";

export default function handleRequest(
  request: Request,
  responseStatusCode: number,
  responseHeaders: Headers,
  remixContext: EntryContext
) {
  return isbot(request.headers.get("user-agent"))
    ? handleBotRequest()
    : handleBrowserRequest();

  function handleBotRequest() {
    return new Promise((resolve, reject) => {
      let didError = false;

      const { pipe, abort } = renderToPipeableStream(
        <RemixServer context={remixContext} url={request.url} />,
        {
          onAllReady() {
            const body = new PassThrough();

            responseHeaders.set("Content-Type", "text/html");

            resolve(
              new Response(body as unknown as BodyInit, {
                status: didError ? 500 : responseStatusCode,
                headers: responseHeaders,
              })
            );

            pipe(body);
          },
          onShellError(error) {
            reject(error);
          },
          onError(error) {
            didError = true;
            console.error(error);
          },
        }
      );

      setTimeout(abort, 5000);
    });
  }

  function handleBrowserRequest() {
    return new Promise((resolve, reject) => {
      let didError = false;

      const { pipe, abort } = renderToPipeableStream(
        <RemixServer context={remixContext} url={request.url} />,
        {
          onShellReady() {
            const body = new PassThrough();

            responseHeaders.set("Content-Type", "text/html");

            resolve(
              new Response(body as unknown as BodyInit, {
                status: didError ? 500 : responseStatusCode,
                headers: responseHeaders,
              })
            );

            pipe(body);
          },
          onShellError(err) {
            reject(err);
          },
          onError(error) {
            didError = true;
            console.error(error);
          },
        }
      );

      setTimeout(abort, 5000);
    });
  }
}
