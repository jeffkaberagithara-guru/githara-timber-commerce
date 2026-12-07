import { addToCartAction } from "@/app/cart/actions";
import type { ButtonVariant } from "@/components/ui/button";
import { SubmitButton } from "@/components/ui/submit-button";

export function AddToCartForm({
  slug,
  label = "Add to cart",
  quantity = 1,
  variant = "primary",
  className,
  pendingLabel,
}: {
  slug: string;
  label?: string;
  quantity?: number;
  variant?: ButtonVariant;
  className?: string;
  pendingLabel?: string;
}) {
  return (
    <form action={addToCartAction} className={className}>
      <input type="hidden" name="slug" value={slug} />
      <input type="hidden" name="quantity" value={quantity} />
      <SubmitButton
        variant={variant}
        size="md"
        className="w-full"
        pendingLabel={pendingLabel ?? "Adding..."}
      >
        {label}
      </SubmitButton>
    </form>
  );
}
