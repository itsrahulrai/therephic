import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";

const ADMIN_EMAIL = "info@therephic.com";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = credentials?.email as string;
        const password = credentials?.password as string;
        const adminPassword = process.env.ADMIN_PASSWORD;
        if (!adminPassword) return null;
        if (email === ADMIN_EMAIL && password === adminPassword) {
          return { id: "1", email: ADMIN_EMAIL, name: "Admin" };
        }
        return null;
      },
    }),
  ],
  pages: { signIn: "/dashboard/login" },
  callbacks: {
    async jwt({ token, user }) { if (user) token.id = user.id; return token; },
    async session({ session, token }) { if (session.user) session.user.id = token.id as string; return session; },
  },
  session: { strategy: "jwt" },
});
