import { createUserCartStore } from "@/modules/meal-plans/stores/cart.store";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { useMemo } from "react";

const cartStoreCache: Record<
  string,
  ReturnType<typeof createUserCartStore>
> = {};

const getOrCreateCartStore = (userId: string) => {
  if (!cartStoreCache[userId]) {
    cartStoreCache[userId] = createUserCartStore(userId);
  }
  return cartStoreCache[userId];
};

/**
 * Syncs the guest cart into the authenticated user's cart.
 * Merges items (skipping duplicates by mealPlanId + optionLabel + days),
 * then clears the guest cart.
 */
export const syncGuestCartToUser = (userId: string) => {
  const guestStore = getOrCreateCartStore("guest");
  const userStore = getOrCreateCartStore(userId);

  const guestItems = guestStore.getState().cart;
  if (guestItems.length === 0) return;

  const userItems = userStore.getState().cart;

  const isDuplicate = (
    a: { mealPlanId?: string; optionLabel?: string; days: number },
    b: { mealPlanId?: string; optionLabel?: string; days: number },
  ) =>
    a.mealPlanId === b.mealPlanId &&
    a.optionLabel === b.optionLabel &&
    a.days === b.days;

  for (const guestItem of guestItems) {
    const alreadyExists = userItems.some((userItem) =>
      isDuplicate(userItem, guestItem),
    );

    if (!alreadyExists) {
      userStore.getState().setCart(guestItem);
    }
  }

  guestStore.getState().clearCart();
};

export const useUserCart = () => {
  const userId = useAuthUserStore((s) => s.user?._id ?? "guest");
  const store = useMemo(() => getOrCreateCartStore(userId), [userId]);
  return store();
};
