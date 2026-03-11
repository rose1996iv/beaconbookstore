import { redirect } from "next/navigation";
import { getServerSession, type NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";

const defaultDemoEmail = process.env.DEMO_USER_EMAIL ?? "demo@beaconbookstore.com";
const defaultDemoPassword = process.env.DEMO_USER_PASSWORD ?? "beacon123";
const authSecret =
  process.env.NEXTAUTH_SECRET ?? "beaconbookstore-local-demo-secret";
const adminEmails = (process.env.ADMIN_EMAILS ?? defaultDemoEmail)
  .split(",")
  .map((value) => value.trim().toLowerCase())
  .filter(Boolean);
const googleEnabled = Boolean(
  process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET,
);

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    name: "Email",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      const email = credentials?.email?.trim().toLowerCase();
      const password = credentials?.password;

      if (email !== defaultDemoEmail.toLowerCase() || password !== defaultDemoPassword) {
        return null;
      }

      return {
        id: "demo-reader",
        name: "Beacon Reader",
        email: defaultDemoEmail,
      };
    },
  }),
];

if (googleEnabled) {
  providers.unshift(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
  );
}

export const authOptions: NextAuthOptions = {
  session: {
    strategy: "jwt",
  },
  secret: authSecret,
  providers,
  pages: {
    signIn: "/account",
  },
  callbacks: {
    async session({ session, token }) {
      if (session.user && token.sub) {
        session.user.id = token.sub;
      }

      return session;
    },
  },
};

export function getAuthSession() {
  return getServerSession(authOptions);
}

export function isAdminEmail(email?: string | null) {
  return Boolean(email && adminEmails.includes(email.toLowerCase()));
}

export async function requireAdminSession() {
  const session = await getAuthSession();

  if (!session?.user?.email) {
    redirect("/account?callbackUrl=/admin");
  }

  if (!isAdminEmail(session.user.email)) {
    redirect("/");
  }

  return session;
}

export const authSupport = {
  googleEnabled,
  demoEmail: defaultDemoEmail,
  demoPassword: defaultDemoPassword,
  adminEmails,
};
