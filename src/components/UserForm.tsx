import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import type { LocalUser } from "../types";
import { Button } from "./Button";
import { Input } from "./Input";

const schema = yup.object({
  name: yup.string().required("Name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  phone: yup.string().required("Phone is required"),
  website: yup.string().required("Website is required"),
  address: yup.object({
    street: yup.string().required("Street is required"),
    suite: yup.string().required("Suite is required"),
    city: yup.string().required("City is required"),
    zipcode: yup.string().required("Zipcode is required"),
  }),
  company: yup.object({
    name: yup.string().required("Company name is required"),
  }),
});

interface UserFormProps {
  onSubmit: (data: Omit<LocalUser, "id">) => void;
  onCancel: () => void;
}

export const UserForm = ({ onSubmit, onCancel }: UserFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Omit<LocalUser, "id">>({
    resolver: yupResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Name"
          {...register("name")}
          error={errors.name?.message}
          placeholder="John Doe"
        />
        <Input
          label="Email"
          type="email"
          {...register("email")}
          error={errors.email?.message}
          placeholder="john@example.com"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Input
          label="Phone"
          {...register("phone")}
          error={errors.phone?.message}
          placeholder="+1 234 567 8900"
        />
        <Input
          label="Website"
          type="url"
          {...register("website")}
          error={errors.website?.message}
          placeholder="https://example.com"
        />
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-gray-100">
          Address
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Street"
            {...register("address.street")}
            error={errors.address?.street?.message}
            placeholder="123 Main St"
          />
          <Input
            label="Suite"
            {...register("address.suite")}
            error={errors.address?.suite?.message}
            placeholder="Apt 4B"
          />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="City"
            {...register("address.city")}
            error={errors.address?.city?.message}
            placeholder="New York"
          />
          <Input
            label="Zipcode"
            {...register("address.zipcode")}
            error={errors.address?.zipcode?.message}
            placeholder="10001"
          />
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h3 className="font-medium text-gray-900 dark:text-gray-100">
          Company
        </h3>
        <Input
          label="Company Name"
          {...register("company.name")}
          error={errors.company?.name?.message}
          placeholder="Acme Inc"
        />
      </div>

      <div className="flex gap-3 pt-4">
        <Button type="submit" variant="primary" className="flex-1">
          Add User
        </Button>
        <Button type="button" variant="secondary" onClick={onCancel}>
          Cancel
        </Button>
      </div>
    </form>
  );
};
