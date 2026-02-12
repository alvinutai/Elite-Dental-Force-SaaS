import type { Role } from "@prisma/client";

export interface SessionUser {
  id: string;
  name: string | null;
  email: string;
  image: string | null;
  organizationId: string;
  role: Role;
}

export interface NavItem {
  title: string;
  href: string;
  icon?: string;
  disabled?: boolean;
}
