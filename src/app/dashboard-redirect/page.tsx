// // // import { getServerSession } from "next-auth";
// // // import { authOptions } from "@/auth";
// // // import prisma from "@/lib/prisma";
// // // import { redirect } from "next/navigation";
// // // import { RoleSelector } from "./_components/role-selector";
// // //
// // // export default async function DashboardRedirectPage() {
// // //   const session = await getServerSession(authOptions);
// // // if (!session?.user?.id) redirect("/sign-in");
// // //
// // //   const dbUser = await prisma.user.findUnique({
// // //     where: { id: session.user.id },
// // //     select: { role: true },
// // //   });
// // //
// // //   if (!dbUser) {
// // //     return (
// // //       <div className="min-h-screen flex items-center justify-center text-red-600">
// // //         User record not found. Please contact support.
// // //       </div>
// // //     );
// // //   }
// // //
// // //   if (dbUser.role === "STUDENT") redirect("/dashboard/student");
// // //   if (dbUser.role === "INSTITUTION_ADMIN") redirect("/dashboard/institution");
// // //
// // //   return <RoleSelector />;
// // // }
// //
// // import { getServerSession } from "next-auth";
// // import { authOptions } from "@/auth";
// // import prisma from "@/lib/prisma";
// // import { redirect } from "next/navigation";
// // import { RoleSelector } from "./_components/role-selector";
// //
// // export default async function DashboardRedirectPage() {
// //   console.log("🟢 dashboard-redirect start");
// //
// //   const session = await getServerSession(authOptions);
// //   console.log("🟢 session:", session);
// //
// //   if (!session?.user?.id) {
// //     console.log("🔴 No session user id, redirecting to sign-in");
// //     redirect("/sign-in");
// //   }
// //
// //   const user = await prisma.user.findUnique({
// //     where: { id: session.user.id },
// //     select: { role: true },
// //   });
// //
// //   console.log("🟢 DB user:", user);
// //
// //   if (!user) {
// //     console.log("🔴 User not found in DB");
// //     return (
// //       <div className="min-h-screen text-red-600 flex flex-col items-center justify-center">
// //         <h1>User not found in database. Please contact support.</h1>
// //       </div>
// //     );
// //   }
// //
// //   if (user.role === "STUDENT") {
// //     console.log("🔵 Redirecting to student dashboard");
// //     redirect("/dashboard/student");
// //   } else if (user.role === "INSTITUTION_ADMIN") {
// //     console.log("🟣 Redirecting to institution dashboard");
// //     redirect("/dashboard/institution");
// //   } else {
// //     console.log("🟡 No role set, rendering role selector");
// //   }
// //
// //   return <RoleSelector />;
// // }
//
//
// import { auth } from "@/auth";
// import prisma from "@/lib/prisma";
// import { redirect } from "next/navigation";
// import { RoleSelector } from "./_components/role-selector";
//
// export default async function DashboardRedirectPage() {
//     try {
//         console.log("🟢 dashboard-redirect start");
//
//         const session = await auth();
//         console.log("🟢 session:", { userId: session?.user?.id, role: session?.user?.role });
//
//         if (!session?.user?.id) {
//             console.log("🔴 No session user id, redirecting to sign-in");
//             redirect("/sign-in");
//         }
//
//         // Get fresh user data from DB
//         const user = await prisma.user.findUnique({
//             where: { id: session.user.id },
//             select: { role: true, email: true },
//         });
//
//         console.log("🟢 DB user:", user);
//
//         if (!user) {
//             console.log("🔴 User not found in DB");
//             return (
//                 <div className="min-h-screen text-red-600 flex flex-col items-center justify-center">
//                     <h1>User not found in database. Please contact support.</h1>
//                     <p>User ID: {session.user.id}</p>
//                 </div>
//             );
//         }
//
//         if (user.role === "STUDENT") {
//             console.log("🔵 Redirecting to student dashboard");
//             redirect("/dashboard/student");
//         }
//
//         if (user.role === "INSTITUTION_ADMIN") {
//             console.log("🟣 Redirecting to institution dashboard");
//             redirect("/dashboard/institution");
//         }
//
//         console.log("🟡 No role set, rendering role selector");
//         return <RoleSelector />;
//     } catch (error) {
//         console.error("Dashboard redirect error:", error);
//         return <div>Something went wrong. Please try again.</div>;
//     }
// }


import { getServerSession } from "next-auth";
import { authOptions } from "@/auth";
import prisma from "@/lib/prisma";
import { redirect } from "next/navigation";
import { RoleSelector } from "./_components/role-selector";

export default async function DashboardRedirectPage() {
  console.log("🟢 dashboard-redirect start");

  const session = await getServerSession(authOptions);
  console.log("🟢 session:", { userId: session?.user?.id, role: (session?.user as any)?.role });

  if (!session?.user?.id) {
    console.log("🔴 No session user id, redirecting to sign-in");
    redirect("/sign-in");
  }

  // Get fresh user data from DB
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    select: { role: true, email: true },
  });

  console.log("🟢 DB user:", user);

  if (!user) {
    console.log("🔴 User not found in DB");
    return (
      <div className="min-h-screen text-red-600 flex flex-col items-center justify-center">
        <h1>User not found in database. Please contact support.</h1>
        <p>User ID: {session.user.id}</p>
      </div>
    );
  }

  if (user.role === "STUDENT") {
    console.log("🔵 Redirecting to student dashboard");
    redirect("/dashboard/student");
  }
  
  if (user.role === "INSTITUTION_ADMIN") {
    console.log("🟣 Redirecting to institution dashboard");
    redirect("/dashboard/institution");
  }

  console.log("🟡 No role set, rendering role selector");
  return <RoleSelector />;
}

