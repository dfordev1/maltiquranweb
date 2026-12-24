import { NextResponse, type NextRequest } from "next/server";
export function middleware(request: NextRequest) {
  if ((request.headers.get("host") ?? "").split(":")[0].toLowerCase() === "hadith.maltiquran.com") {
    return new NextResponse("This site has been retired.", {status: 410, headers: {"Content-Type":"text/plain; charset=utf-8","X-Robots-Tag":"noindex"}});
  }
  return NextResponse.next();
}
export const config = { matcher: [{source:"/:path*",has:[{type:"host",value:"hadith\\.maltiquran\\.com"}]}] };
