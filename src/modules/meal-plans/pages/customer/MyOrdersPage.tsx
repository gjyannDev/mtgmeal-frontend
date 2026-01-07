export default function MyOrdersPage() {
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
    </section>
  );
}
