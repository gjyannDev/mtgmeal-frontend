import { useAuthUser } from "@/modules/user/hooks/user.hooks";

export default function UserProfilePage() {
  const { data: user } = useAuthUser();

  return (
    <div>
      <h1 className="tex-red-500">{user?.email}</h1>
    </div>
  );
}
