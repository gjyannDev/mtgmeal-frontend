import { Helmet } from "react-helmet-async";
import SubscriptionCard from "@/modules/orders/components/cards/SubscriptionCard";
import { useGetAllCustomerSubscription } from "@/modules/orders/queries/orders.queries";
import { useAuthUserStore } from "@/modules/user/stores/user.stores";
import { EmptyPage } from "@/my-components/empty/EmptyPage";
import NoDataImage from "@/assets/images/no_data.svg";
import { SubscriptionCardSkeletonList } from "@/modules/orders/components/skeleton/SubscriptionCardSkeletonList";

export default function MyOrdersPage() {
  const { user } = useAuthUserStore();
  const {
    data: subscriptions,
    isLoading,
    isFetching,
    error,
  } = useGetAllCustomerSubscription(user?._id ?? "");

  return (
    <section className="flex flex-col gap-32 mb-40">
      <Helmet>
        <title>Orders & Subscriptions | MTG Meal</title>
      </Helmet>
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
        {isLoading || isFetching ? (
          <SubscriptionCardSkeletonList count={subscriptions?.length} />
        ) : error ? (
          <div className="col-span-full flex justify-center">
            <EmptyPage
              imageSrc={NoDataImage}
              imageAlt="Error Image"
              title="Failed to load subscriptions."
              description="Please check your connection and try again."
              className="max-w-3xl"
            />
          </div>
        ) : subscriptions && subscriptions.length > 0 ? (
          subscriptions.map((item) => (
            <SubscriptionCard subscription={item} key={item._id} />
          ))
        ) : (
          <div className="col-span-full flex justify-center">
            <EmptyPage
              imageSrc={NoDataImage}
              imageAlt="No Data Image"
              title="Looks like you still don't have any subscriptions."
              description="You haven't subscribed to any plans yet. Once you do, they'll appear here."
              className="max-w-3xl"
            />
          </div>
        )}
      </div>
    </section>
  );
}
