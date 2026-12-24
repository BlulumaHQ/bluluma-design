import type { ComponentType } from "react";
import { matchPath } from "react-router-dom";
import { stripVariant } from "@/lib/routeMatch";

/**
 * Code-split pages without a blank flash. Each page is its own chunk; the browser loads the
 * current route's chunk before React mounts (so the pre-rendered HTML stays on screen), and the
 * build-time pre-render loads all of them up front, so renderToString never suspends.
 */
type Loader = () => Promise<ComponentType>;
const pages: { paths: string[]; preload: () => Promise<void> }[] = [];

export function lazyPage(paths: string[], load: Loader): ComponentType {
  let Loaded: ComponentType | undefined;
  let pending: Promise<void> | undefined;
  const preload = () =>
    (pending ??= load().then(
      (C) => { Loaded = C; },
      (e) => { pending = undefined; throw e; },
    ));
  pages.push({ paths, preload });
  return function LazyPage() {
    if (!Loaded) throw preload();
    return <Loaded />;
  };
}

const forPath = (pathname: string) =>
  pages.filter((p) => p.paths.some((path) => matchPath({ path, end: true }, stripVariant(pathname))));

export const preloadRoute = (pathname: string) => Promise.all(forPath(pathname).map((p) => p.preload()));
export const preloadAllPages = () => Promise.all(pages.map((p) => p.preload()));
