import { useAuthUser } from "@/modules/user/hooks/user.hooks"

export default function UserProfilePage() {
  const { data: user } = useAuthUser()

  const email = user?.email;

  return (
    <div>
      <h1 className="tex-red-500">{email}</h1>
    </div>
  )
}
