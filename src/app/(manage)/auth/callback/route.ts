import { type NextRequest, NextResponse } from "next/server";

import { safeRedirectPath } from "@/lib/safe-redirect";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: NextRequest) {
  const requestUrl = new URL(request.url);
  const code = requestUrl.searchParams.get("code");
  const safeNext = safeRedirectPath(
    requestUrl.searchParams.get("next"),
    requestUrl.origin,
  );

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    const destination = new URL(safeNext, requestUrl.origin);

    // 마지막 방어선: 어떤 경우에도 다른 사이트로는 보내지 않는다
    if (!error && destination.origin === requestUrl.origin) {
      return NextResponse.redirect(destination);
    }
  }

  return NextResponse.redirect(
    new URL("/auth/login?error=callback", requestUrl.origin),
  );
}
