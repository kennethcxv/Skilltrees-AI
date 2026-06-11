import { ZodError } from "zod";

/** Typed application error that maps to an HTTP status. */
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export const unauthorized = () => new ApiError(401, "Not signed in");
export const forbidden = () => new ApiError(403, "You do not have access to this resource");
export const notFound = (what = "Resource") => new ApiError(404, `${what} not found`);
export const badRequest = (msg: string) => new ApiError(400, msg);
export const tooManyRequests = (msg = "Too many requests — slow down a little") =>
  new ApiError(429, msg);

export function json(data: unknown, init?: ResponseInit): Response {
  return new Response(JSON.stringify(data), {
    ...init,
    headers: { "content-type": "application/json", ...init?.headers },
  });
}

type Handler<Ctx> = (req: Request, ctx: Ctx) => Promise<Response>;

/**
 * Wraps a route handler with uniform error handling:
 * Zod issues -> 400 with field details, ApiError -> its status, rest -> 500.
 */
export function apiHandler<Ctx>(fn: Handler<Ctx>): Handler<Ctx> {
  return async (req, ctx) => {
    try {
      return await fn(req, ctx);
    } catch (err) {
      if (err instanceof ZodError) {
        return json(
          {
            error: "Invalid input",
            details: err.issues.map((i) => ({
              path: i.path.join("."),
              message: i.message,
            })),
          },
          { status: 400 },
        );
      }
      if (err instanceof ApiError) {
        return json({ error: err.message }, { status: err.status });
      }
      console.error("[api] unhandled error:", err);
      return json({ error: "Something went wrong on our side" }, { status: 500 });
    }
  };
}

export async function readJsonBody(req: Request): Promise<unknown> {
  try {
    return await req.json();
  } catch {
    throw badRequest("Request body must be valid JSON");
  }
}
