import { Button } from "@/components/ui/button";
import { FieldGroup, FieldSet } from "@/components/ui/field";
import {
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { CheckBoxFieldWithDescription } from "@/my-components/form/CheckBoxFieldWithDescription";
import { TextField } from "@/my-components/form/TextField";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { useCreateAddress } from "../../queries/address.queries";
import { AddressSchema, type AddressFormValues } from "../../user.schema";

export type AddressDetailsParams = {
  onClose: () => void;
};

export default function AddressDetailsForm({ onClose }: AddressDetailsParams) {
  const form = useForm({
    resolver: zodResolver(AddressSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      line1: "",
      city: "",
      state: "",
      postalCode: "",
      country: "",
      isDefault: false,
    },
  });

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = form;

  const { mutate: createAddress } = useCreateAddress();

  const handleOnSubmit = (data: AddressFormValues) => {
    console.log(data);
    createAddress(data, {
      onSuccess: async () => {
        toast.success("Address Created", {
          description: `Address has been successfully created.`,
        });
        onClose();
        reset();
      },
      onError: () => {
        toast.error("Creation Failed", {
          description:
            "The address could not be created. Please try again or check the required fields.",
        });
      },
    });
  };

  return (
    <SheetContent
      className="
        p-5
        h-full w-full max-w-none rounded-none
        md:h-auto md:w-auto md:max-w-sm
      "
    >
      <SheetHeader className="items-start text-left">
        <SheetTitle className="text-left text-xl">Add New Address</SheetTitle>
        <SheetDescription className="text-sm">
          Add a new address for the billing information
        </SheetDescription>
      </SheetHeader>

      <div className="mt-16 flex-1 overflow-y-auto p-2.5 scroll-area">
        <form onSubmit={handleSubmit(handleOnSubmit)}>
          <FieldSet>
            <FieldGroup className="flex gap-12">
              <h2 className="text-base text-secondary-black">
                Contact Information
              </h2>
              {/* Full name */}
              <TextField
                name="fullName"
                label="Full Name"
                placeholder="Enter full name"
                register={register}
                error={errors.fullName?.message}
              />

              {/* Email */}
              <TextField
                name="email"
                label="Email"
                placeholder="Enter email address"
                register={register}
                error={errors.email?.message}
                autoComplete="email"
              />

              {/* Phone */}
              <TextField
                name="phone"
                label="Phone"
                placeholder="Enter phone number"
                register={register}
                error={errors.phone?.message}
                autoComplete="phone"
              />
            </FieldGroup>
            <FieldGroup className="flex gap-12">
              <h2 className="text-base text-secondary-black">
                Shipping Address
              </h2>

              {/* Line 1 */}
              <TextField
                name="line1"
                label="Unit/House No., Street Name etc.."
                placeholder="Enter line1"
                register={register}
                error={errors.line1?.message}
              />

              {/* City */}
              <TextField
                name="city"
                label="City"
                placeholder="Enter city"
                register={register}
                error={errors.city?.message}
              />

              {/* State */}
              <TextField
                name="state"
                label="State"
                placeholder="Enter state"
                register={register}
                error={errors.state?.message}
              />

              {/* Postal Code */}
              <TextField
                name="postalCode"
                label="Postal Code"
                placeholder="Enter postal code"
                register={register}
                error={errors.postalCode?.message}
              />

              {/* Country */}
              <TextField
                name="country"
                label="Country"
                placeholder="Enter country"
                register={register}
                error={errors.country?.message}
                autoComplete="country"
              />
            </FieldGroup>
            <FieldGroup className="flex gap-12">
              <CheckBoxFieldWithDescription
                name="isDefault"
                label="Set as Default Address"
                control={control}
                error={errors.isDefault?.message}
              />
              {errors.isDefault?.message}
            </FieldGroup>
          </FieldSet>
          <SheetFooter className="mt-6">
            <SheetClose asChild>
              <Button
                key="cancel-address-btn"
                data-testid="cancel-address-btn"
                variant="outline"
                size="sm2"
                onClick={() => reset()}
              >
                Cancel
              </Button>
            </SheetClose>
            <Button
              key="save-address-btn"
              data-testid="save-address-btn"
              type="submit"
              size="sm2"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Saving Address..." : "Save Address"}
            </Button>
          </SheetFooter>
        </form>
      </div>
    </SheetContent>
  );
}
