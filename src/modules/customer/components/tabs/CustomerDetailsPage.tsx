import type { CustomerDetailsTypes } from "@/modules/user/types/user.types";

export default function CustomerDetailsPage({ data }: CustomerDetailsTypes) {
  return (
    <div>
      <h1>{data?.email}</h1>
    </div>
  );
}
