import { createUserCartStore } from "@/modules/meal-plans/stores/cart.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useMemo } from "react";

export const useUserCart = () => {
  const userId = useAuthUserStore((s) => s.user?._id ?? "guest");

  const store = useMemo(() => createUserCartStore(userId), [userId]);

  return store();
};
