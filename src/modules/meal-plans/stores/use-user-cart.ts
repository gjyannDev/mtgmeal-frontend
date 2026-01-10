import { createUserCartStore } from "@/modules/meal-plans/stores/cart.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useMemo } from "react";

const cartStoreCache: Record<string, ReturnType<typeof createUserCartStore>> = {};

const getOrCreateCartStore = (userId: string) => {
  if (!cartStoreCache[userId]) {
    cartStoreCache[userId] = createUserCartStore(userId);
  }
  return cartStoreCache[userId];
};

export const useUserCart = () => {
  const userId = useAuthUserStore((s) => s.user?._id ?? "guest");
  const store = useMemo(() => getOrCreateCartStore(userId), [userId]);
  return store();
};
