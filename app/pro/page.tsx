import { cookies } from "next/headers";
import { SESSION_COOKIE_NAME, verifySessionToken } from "@/lib/pro-auth";
import { PRO_TOOLKIT } from "@/lib/pro-content";
import { ProClient } from "./pro-client";

export const dynamic = "force-dynamic";

export default function ProPage() {
  const token = cookies().get(SESSION_COOKIE_NAME)?.value;
  const isAuthenticated = verifySessionToken(token);

  return (
    <ProClient
      initialAuthenticated={isAuthenticated}
      initialToolkit={isAuthenticated ? PRO_TOOLKIT : null}
    />
  );
}
