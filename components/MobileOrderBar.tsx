"use client";

import OrderButton from "./OrderButton";

export default function MobileOrderBar() {
  return (
    <div
      className="md:hidden fixed bottom-0 inset-x-0 z-40 px-4 py-3 flex justify-end"
      style={{ background: "rgba(42, 37, 32, 0.95)" }}
    >
      <OrderButton size="sm" />
    </div>
  );
}
