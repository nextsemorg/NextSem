import React from "react";
import { Metadata } from "next";
import DotnetSimpleHub from "./DotnetSimpleHub";

export const metadata: Metadata = {
  title: ".NET Practical Learning Portal | Clean & Simple C# Labs | NextSem Academy",
  description: "Simple, clear practical coding portal for C# 12, .NET 9, EF Core, and ASP.NET Core Web APIs.",
  alternates: {
    canonical: "https://nextsem.online/dotnet"
  }
};

export default function DotnetRootPage() {
  return <DotnetSimpleHub />;
}

