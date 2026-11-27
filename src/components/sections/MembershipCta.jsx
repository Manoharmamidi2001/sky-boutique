"use client";

import Button from "@/components/ui/Button";
import { prefillEnquiry } from "@/lib/enquiry";

export default function MembershipCta({ plan }) {
  return (
    <Button
      href="#contact"
      variant={plan.recommended ? "light" : "primary"}
      className="mt-10 w-full"
      onClick={() =>
        prefillEnquiry({
          message: `I'd like to know more about the ${plan.name} option.`,
        })
      }
    >
      {plan.cta}
    </Button>
  );
}
