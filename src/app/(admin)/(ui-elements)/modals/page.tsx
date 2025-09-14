import PageBreadcrumb from "@/components/common/PageBreadCrumb";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: " Modals | Quinnnaira -  Dashboard ",
  description:
    "This is  Modals page for Quinnnaira Admin Dashboard ",
};

export default function Modals() {
  return (
    <div>
      <PageBreadcrumb pageTitle="Modals" />
    </div>
  );
}
