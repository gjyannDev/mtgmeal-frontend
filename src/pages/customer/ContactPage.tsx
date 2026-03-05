import { Helmet } from "react-helmet-async";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SelectField } from "@/my-components/form/SelectField";
import { TextAreaField } from "@/my-components/form/TextAreaField";
import { TextField } from "@/my-components/form/TextField";
import { useCreateFeedback } from "@/modules/user/queries/customer-feedback.queries";
import { useAuthUser } from "@/modules/user/queries/user.queries";
import {
  createFeedbackSchema,
  type CreateFeedbackFormValues,
} from "@/modules/user/schemas/customer-feedback.schema";
import { FeedbackCategory } from "@/modules/user/types/customer-feedback.types";
import { zodResolver } from "@hookform/resolvers/zod";
import { Mail, MessageSquare, Phone, MapPin } from "lucide-react";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

const categoryOptions = [
  { value: FeedbackCategory.General, label: "General Inquiry" },
  { value: FeedbackCategory.Support, label: "Support" },
  { value: FeedbackCategory.Complaint, label: "Complaint" },
  { value: FeedbackCategory.Suggestion, label: "Suggestion" },
  { value: FeedbackCategory.Other, label: "Other" },
];

export default function ContactPage() {
  const { data: user } = useAuthUser();
  const createFeedback = useCreateFeedback();

  const {
    register,
    control,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<CreateFeedbackFormValues>({
    resolver: zodResolver(createFeedbackSchema),
    defaultValues: {
      customerName: "",
      email: "",
      category: FeedbackCategory.General,
      message: "",
    },
  });

  // Auto-fill form with user data if authenticated
  useEffect(() => {
    if (user) {
      setValue("email", user.email);
    }
  }, [user, setValue]);

  const onSubmit = (data: CreateFeedbackFormValues) => {
    const payload = {
      ...data,
      ...(user?._id && { userId: user._id }),
    };

    createFeedback.mutate(payload, {
      onSuccess: () => {
        toast.success("Your message has been sent successfully!");
        reset({
          customerName: "",
          email: user?.email ?? "",
          category: FeedbackCategory.General,
          message: "",
        });
      },
      onError: () => {
        toast.error("Failed to send your message. Please try again.");
      },
    });
  };

  return (
    <>
      <Helmet>
        <title>Contact Us | MTG Meal</title>
      </Helmet>
      <div className="max-w-6xl mx-auto px-4 py-8 grid grid-cols-1 gap-12">
        <div className="mb-32">
          <h1 className="text-4xl font-bold">Contact Us</h1>
          <p className="text-muted-foreground text-lg max-w-2xl text-left">
            We'd love to hear from you — whether it's a question about our meal
            plans, feedback on your order, or just to say hi, we're here to
            help!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-32">
          {/* Contact Information */}
          <div className="space-y-5">
            {/* Email */}
            <div className="flex items-start gap-3">
              <Mail className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">Email</p>
                <p className="text-sm text-muted-foreground">
                  support@mtgmeal.com
                </p>
              </div>
            </div>

            {/* Phone */}
            <div className="flex items-start gap-3">
              <Phone className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">Phone</p>
                <p className="text-sm text-muted-foreground">
                  +63 (2) 8123-4567
                </p>
              </div>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3">
              <MapPin className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">Address</p>
                <p className="text-sm text-muted-foreground">
                  123 Meal Street, Makati City
                  <br />
                  Metro Manila, Philippines
                </p>
              </div>
            </div>

            {/* Business Hours */}
            <div className="flex items-start gap-3">
              <MessageSquare className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">Business Hours</p>
                <p className="text-sm text-muted-foreground">
                  Monday – Friday: 8:00 AM – 6:00 PM
                  <br />
                  Saturday: 9:00 AM – 3:00 PM
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <Card className="lg:col-span-2 max-w-3xl mx-auto w-full mt-24 md:mt-0">
            <CardHeader className="py-12">
              <CardTitle>Send us a Message</CardTitle>
              <CardDescription>
                Fill out the form below and we'll respond within 24-48 hours.
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5">
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <TextField
                    name="customerName"
                    label="Your Name"
                    placeholder="Enter your full name"
                    register={register}
                    error={errors.customerName?.message}
                  />

                  <TextField
                    name="email"
                    label="Email Address"
                    type="email"
                    placeholder="Enter your email"
                    register={register}
                    error={errors.email?.message}
                    disabled={!!user?.email}
                  />
                </div>

                <SelectField
                  name="category"
                  label="Category"
                  placeholder="Select a category"
                  control={control}
                  options={categoryOptions}
                  error={errors.category?.message}
                  fullWidth
                />

                <TextAreaField
                  name="message"
                  label="Message"
                  placeholder="Write your message here..."
                  rows={6}
                  register={register}
                  error={errors.message?.message}
                />

                <Button
                  type="submit"
                  className="w-full"
                  size="sm"
                  disabled={isSubmitting || createFeedback.isPending}
                >
                  {createFeedback.isPending ? "Sending..." : "Send Message"}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
