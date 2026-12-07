"use client";

import { useActionState, useState, type ChangeEvent } from "react";
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { SelectField } from "@/components/ui/select-field";
import { TextareaField } from "@/components/ui/textarea-field";
import type { CheckoutInput, CheckoutState } from "@/domain/checkout";
import { checkoutAction } from "./actions";

const initialState: CheckoutState = { status: "idle" };

const initialValues: CheckoutInput = {
  fullName: "",
  phone: "",
  email: "",
  deliveryMethod: "collection",
  deliveryAddress: "",
  notes: "",
};

export function CheckoutForm() {
  const [values, setValues] = useState<CheckoutInput>(initialValues);
  const [state, formAction, pending] = useActionState(checkoutAction, initialState);
  const errors = state.status === "error" ? state.errors : {};

  const update =
    (field: keyof CheckoutInput) =>
    (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };

  const requestDeliveryQuote = values.deliveryMethod === "delivery-quote";

  return (
    <form action={formAction} className="space-y-5">
      {state.status === "error" && state.message ? (
        <div
          role="alert"
          className="border-danger/30 bg-danger/10 text-danger rounded-[var(--radius-md)] border p-4 text-sm leading-6"
        >
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-5 sm:grid-cols-2">
        <Field
          label="Full name"
          name="fullName"
          autoComplete="name"
          value={values.fullName}
          onChange={update("fullName")}
          maxLength={80}
          error={errors.fullName}
          required
        />
        <Field
          label="Mobile number"
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={update("phone")}
          maxLength={20}
          hint="Kenyan mobile number, e.g. 0712 345 678."
          error={errors.phone}
          required
        />
      </div>

      <Field
        label="Email (optional)"
        name="email"
        type="email"
        autoComplete="email"
        value={values.email}
        onChange={update("email")}
        error={errors.email}
        hint="Used only for the demo order summary in a future build."
      />

      <SelectField
        label="Fulfilment"
        name="deliveryMethod"
        value={values.deliveryMethod}
        onChange={update("deliveryMethod")}
        error={errors.deliveryMethod}
        required
      >
        <option value="collection">Collection from the yard</option>
        <option value="delivery-quote">Request a delivery quote</option>
      </SelectField>

      <TextareaField
        label={
          requestDeliveryQuote
            ? "Delivery address or site location"
            : "Delivery address (not needed for collection)"
        }
        name="deliveryAddress"
        rows={3}
        value={values.deliveryAddress}
        onChange={update("deliveryAddress")}
        maxLength={240}
        hint={
          requestDeliveryQuote
            ? "Required when requesting a delivery quote. No delivery fee is calculated in this demo."
            : "Leave blank if you will collect from the yard."
        }
        error={errors.deliveryAddress}
      />

      <TextareaField
        label="Order notes (optional)"
        name="notes"
        rows={3}
        value={values.notes}
        onChange={update("notes")}
        maxLength={500}
        hint="Project context, preferred lengths or a callback note. Do not include payment details."
        error={errors.notes}
      />

      <Button type="submit" size="lg" className="w-full" disabled={pending}>
        {pending ? "Placing demo order..." : "Place demo order"}
      </Button>
      <p className="text-muted text-xs leading-5">
        Demo checkout only. No payment is taken, no stock is reserved and no message is sent.
      </p>
    </form>
  );
}
