"use client";

import type { ComponentPropsWithoutRef } from "react";
import { bookingUrl } from "@/app/site";

type BookingLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href">;

export default function BookingLink({ onClick, ...props }: BookingLinkProps) {
  return (
    <a
      {...props}
      href={bookingUrl}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;

        const { clarity } = window as Window & { clarity?: (method: "event", name: string) => void };
        if (typeof clarity === "function") clarity("event", "booking_link_click");
      }}
    />
  );
}
