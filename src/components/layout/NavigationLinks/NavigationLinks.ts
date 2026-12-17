export function normalizePath(path: string): string {
  return path.replace(/\/+$/, '') || '/';
}

export function isCurrentPage(path: string, href: string): boolean {
  return normalizePath(path) === normalizePath(href);
}

export function isActiveSection(path: string, href: string): boolean {
  const target = normalizePath(href);
  const current = normalizePath(path);

  if (target === '/') {
    return current === target;
  }

  return current === target || current.startsWith(`${target}/`);
}
