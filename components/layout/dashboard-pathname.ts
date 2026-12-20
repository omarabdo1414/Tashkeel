export function normalizeDashboardPathname(pathname: string | null | undefined) {
  const path = (pathname ?? '').split(/[?#]/, 1)[0];
  return path.replace(/^\/(en|ar)(?=\/|$)/, '').replace(/\/+$/, '') || '/';
}

function matchesPath(path: string, target: string) {
  return path === target || (target !== '/' && path.startsWith(`${target}/`));
}

export function isDashboardRouteActive(pathname: string | null | undefined, href: string) {
  return matchesPath(normalizeDashboardPathname(pathname), normalizeDashboardPathname(href));
}

export function getActiveDashboardItem<T extends { href?: string }>(
  pathname: string | null | undefined,
  items: readonly T[],
): T | undefined {
  const path = normalizeDashboardPathname(pathname);
  let active: T | undefined;
  let activeLength = -1;
  for (const item of items) {
    if (!item.href) continue;
    const target = normalizeDashboardPathname(item.href);
    if (target.length > activeLength && matchesPath(path, target)) {
      active = item;
      activeLength = target.length;
    }
  }
  return active;
}
