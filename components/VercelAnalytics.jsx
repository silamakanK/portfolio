import { Analytics } from "@vercel/analytics/react";
import { useRouter } from "next/router";

export default function VercelAnalytics() {
  const router = useRouter();
  if (!router.isReady) return null;

  return <Analytics framework="next" path={router.asPath} route={router.pathname} />;
}
