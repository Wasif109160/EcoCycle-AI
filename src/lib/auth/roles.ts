export type UserRole = "customer" | "recycler" | "admin";

export function isProtectedPath(pathname: string): boolean {
  return (
    pathname.startsWith("/customer") ||
    pathname.startsWith("/recycler") ||
    pathname.startsWith("/admin")
  );
}

export function isRoleAllowedForPath(role: UserRole | null | undefined, pathname: string): boolean {
  if (!isProtectedPath(pathname)) return true;
  if (!role) return false;
  if (role === "admin") return true;
  if (pathname.startsWith("/customer")) return role === "customer";
  if (pathname.startsWith("/recycler")) return role === "recycler";
  if (pathname.startsWith("/admin")) return false;
  return false;
}
