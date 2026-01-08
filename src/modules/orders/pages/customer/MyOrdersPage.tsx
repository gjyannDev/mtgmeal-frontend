import SubscriptionCard from "@/modules/orders/components/cards/SubscriptionCard";
import { useGetAllCustomerSubscription } from "@/modules/orders/queries/orders.queries";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";

export default function MyOrdersPage() {
  const { user } = useAuthUserStore();
  const { data: subscriptions } = useGetAllCustomerSubscription(
    user?._id ?? ""
  );

  return (
    <section className="flex flex-col gap-32 mb-40">
      <div className="max-w-sm md:max-w-md lg:max-w-lg xl:max-w-xl">
        <h1 className="font-display text-black text-3xl">
          Orders & Subscriptions
        </h1>
        <p className="font-body text-black-secondary text-sm xl:text-lg">
          View active subscriptions, track deliveries, and monitor your
          progress.
        </p>
      </div>

      <div className="grid gap-32 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {subscriptions?.map((item) => (
          <SubscriptionCard subscription={item} key={item._id} />
        ))}
      </div>
    </section>
  );
}
