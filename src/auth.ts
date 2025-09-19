// // import NextAuth from "next-auth";
// // import { PrismaAdapter } from "@auth/prisma-adapter";
// // import GoogleProvider from "next-auth/providers/google";
// // import prisma from "@/lib/prisma";
// //
// // export const authOptions = {
// //   adapter: PrismaAdapter(prisma),
// //   session: { strategy: "jwt" },
// //   providers: [
// //     GoogleProvider({
// //       clientId: process.env.GOOGLE_CLIENT_ID!,
// //       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
// //     }),
// //   ],
// //   callbacks: {
// //     async jwt({ token, user }) {
// //       // On initial sign in (user param exists), ensure user exists in DB
// //       if (user) {
// //         // Check if user exists in DB
// //         let dbUser = await prisma.user.findUnique({
// //           where: { id: user.id },
// //           select: { role: true },
// //         });
// //
// //         if (!dbUser) {
// //           // Create new user in DB with default role (e.g. STUDENT)
// //           await prisma.user.create({
// //             data: {
// //               id: user.id, // Must be string UUID
// //               email: user.email ?? "",
// //               name: user.name ?? undefined,
// //               role: "STUDENT"
// //             },
// //           });
// //           dbUser = { role: "STUDENT" };
// //         }
// //
// //         token.role = dbUser.role;
// //       }
// //       return token;
// //     },
// //     async session({ session, token }) {
// //       if (token && session.user) {
// //         session.user.role = token.role;
// //         session.user.id = token.sub;
// //       }
// //       return session;
// //     },
// //   },
// // };
// //
// // export default NextAuth(authOptions);
//
//
// import NextAuth from "next-auth";
// import { PrismaAdapter } from "@auth/prisma-adapter";
// import GoogleProvider from "next-auth/providers/google";
// import prisma from "@/lib/prisma";
//
// export const authOptions = {
//   adapter: PrismaAdapter(prisma),
//   session: { strategy: "jwt" as const },
//   providers: [
//     GoogleProvider({
//       clientId: process.env.GOOGLE_CLIENT_ID!,
//       clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
//     }),
//   ],
//   callbacks: {
//     async jwt({ token, user }) {
//       console.log("🔍 JWT callback", { tokenSub: token.sub, userId: user?.id });
//       
//       if (user) {
//         // Ensure user exists in DB with proper role
//         let dbUser = await prisma.user.findUnique({
//           where: { id: user.id },
//           select: { role: true },
//         });
//
//         if (!dbUser) {
//           console.log("🟡 Creating new user in DB");
//           await prisma.user.create({
//             data: {
//               id: user.id,
//               email: user.email || "",
//               name: user.name,
//               role: null, // No default role - user must choose
//             },
//           });
//           token.role = null;
//         } else {
//           token.role = dbUser.role;
//         }
//       }
//       
//       console.log("🔍 JWT token final:", { sub: token.sub, role: token.role });
//       return token;
//     },
//     async session({ session, token }) {
//       console.log("🔍 Session callback", { tokenSub: token.sub, tokenRole: token.role });
//       
//       if (token && session.user) {
//         session.user.id = token.sub!;
//         session.user.role = token.role as any;
//       }
//       
//       console.log("🔍 Session final:", { userId: session.user?.id, role: session.user?.role });
//       return session;
//     },
//   },
//   pages: {
//     signIn: "/sign-in",
//   },
//   debug: process.env.NODE_ENV === "development",
// };
//
// export const { handlers, auth, signIn, signOut } = NextAuth(authOptions);
//




import NextAuth, { NextAuthOptions } from "next-auth";
import { PrismaAdapter } from "@auth/prisma-adapter";
import GoogleProvider from "next-auth/providers/google";
import prisma from "@/lib/prisma";

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: { strategy: "jwt" },
  debug: false,
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      console.log("🔍 JWT callback", { tokenSub: token.sub, userId: user?.id });
      
      if (user) {
        // Ensure user exists in DB with proper role
        let dbUser = await prisma.user.findUnique({
          where: { id: user.id },
          select: { role: true },
        });

        if (!dbUser) {
          console.log("🟡 Creating new user in DB");
          await prisma.user.create({
            data: {
              id: user.id,
              email: user.email || "",
              name: user.name,
              role: null, // No default role - user must choose
            },
          });
          token.role = null;
        } else {
          token.role = dbUser.role;
        }
      }
      
      console.log("🔍 JWT token final:", { sub: token.sub, role: token.role });
      return token;
    },
    async session({ session, token }) {
      console.log("🔍 Session callback", { tokenSub: token.sub, tokenRole: token.role });
      
      if (token && session.user) {
        session.user.id = token.sub!;
        (session.user as any).role = token.role;
      }
      
      console.log("🔍 Session final:", { userId: session.user?.id, role: (session.user as any)?.role });
      return session;
    },
  },
  pages: {
    signIn: "/sign-in",
  },
  debug: process.env.NODE_ENV === "development",
};

export default NextAuth(authOptions);

