import { useEffect, useState } from "react";
import { Outlet, useRouterState } from "@tanstack/react-router";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import SiteNav from "@/components/site/SiteNav";
import SiteFooter from "@/components/site/SiteFooter";
import NativeShell from "@/components/native/NativeShell";
import { useSiteContent } from "@/hooks/useSiteContent";
import { isNativeApp } from "@/lib/nativeApp";

export default function SiteLayout() {
  const content = useSiteContent();
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const [native, setNative] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setNative(isNativeApp());
  }, []);

  return (
    <div className="flex min-h-dvh flex-col bg-paper">
      <NativeShell />
      <SiteNav />
      <main className="flex-1">
        {native ? (
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={{ opacity: 0, x: reduceMotion ? 0 : 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: reduceMotion ? 0 : -18 }}
              transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.22, 1, 0.36, 1] }}
            >
              <Outlet />
            </motion.div>
          </AnimatePresence>
        ) : (
          <div key={pathname} className="page-enter">
            <Outlet />
          </div>
        )}
      </main>
      <SiteFooter content={content} />
    </div>
  );
}