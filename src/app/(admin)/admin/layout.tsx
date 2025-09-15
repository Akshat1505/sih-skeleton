// src/app/(admin)/layout.tsx
import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Sidebar } from "@/components/admin/Sidebar"; // We will create this component next

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { sessionClaims } = await auth();

  // If the user does not have the admin role, redirect them to the home page
//   if ((sessionClaims?.metadata as { role?: string })?.role !== "admin") {
//     redirect("/");
//   }

  const user = await currentUser();

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <main className="flex-1 overflow-y-auto p-8">
        <div className="max-w-7xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">
            Welcome back, {user?.firstName || "Admin"}!
          </h1>
          {children}
        </div>
      </main>
    </div>
  );
}