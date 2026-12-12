"use client";

import React from "react";
import { openAppointmentModal } from "./AppointmentModal";

interface BookAppointmentButtonProps {
  className?: string;
  serviceName?: string;
  children: React.ReactNode;
}

export default function BookAppointmentButton({
  className,
  serviceName,
  children,
}: BookAppointmentButtonProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => openAppointmentModal(serviceName)}
    >
      {children}
    </button>
  );
}
