export type UserRole = "customer" | "admin" | "rider" | "kitchen";

export interface SignInPageProps {
  role?: UserRole;
}
