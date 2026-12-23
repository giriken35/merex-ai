import { NextRequest } from "next/server";
import { isRequestAuthenticated, noStoreJson } from "@/lib/pro-auth";
import { generateProListing, ProGenerateInput } from "@/lib/pro-content";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isRequestAuthenticated(req)) {
    return noStoreJson({ error: "プロ版認証が必要です" }, 401);
  }

  let body: ProGenerateInput;
  try {
    body = await req.json();
  } catch {
    return noStoreJson({ error: "リクエスト形式が正しくありません" }, 400);
  }

  if (!body.sourceTitle || !String(body.sourceTitle).trim()) {
    return noStoreJson({ error: "商品名またはURLを入力してください" }, 400);
  }

  const result = generateProListing(body);
  return noStoreJson({ ok: true, result });
}
