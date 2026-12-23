import { NextRequest } from "next/server";
import {
  attachSessionCookie,
  clearSessionCookie,
  createSessionToken,
  isRequestAuthenticated,
  noStoreJson,
  verifyAccessKey,
} from "@/lib/pro-auth";
import { PRO_TOOLKIT } from "@/lib/pro-content";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  if (!isRequestAuthenticated(req)) {
    return noStoreJson({ authenticated: false, error: "Unauthorized" }, 401);
  }
  return noStoreJson({
    authenticated: true,
    toolkit: PRO_TOOLKIT,
  });
}

export async function POST(req: NextRequest) {
  let body: { accessKey?: unknown; key?: unknown } = {};
  try {
    body = await req.json();
  } catch {
    return noStoreJson({ authenticated: false, error: "Invalid request body" }, 400);
  }

  const candidate = body.accessKey ?? body.key;
  if (!verifyAccessKey(candidate)) {
    return noStoreJson(
      { authenticated: false, error: "アクセスキーが一致しません" },
      401
    );
  }

  const token = createSessionToken();
  const res = noStoreJson({
    authenticated: true,
    toolkit: PRO_TOOLKIT,
  });
  attachSessionCookie(res, token);
  return res;
}

export async function DELETE() {
  const res = noStoreJson({ authenticated: false });
  clearSessionCookie(res);
  return res;
}
