"use client";

import { useState, useTransition } from "react";
import { signIn } from "next-auth/react";

type AccountPanelProps = {
  callbackUrl: string;
  googleEnabled: boolean;
  demoEmail: string;
  demoPassword: string;
};

export function AccountPanel({
  callbackUrl,
  googleEnabled,
  demoEmail,
  demoPassword,
}: AccountPanelProps) {
  const [email, setEmail] = useState(demoEmail);
  const [password, setPassword] = useState(demoPassword);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  function handleGoogleSignIn() {
    startTransition(async () => {
      await signIn("google", { callbackUrl });
    });
  }

  function handleCredentialsSignIn(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await signIn("credentials", {
        email,
        password,
        callbackUrl,
        redirect: false,
      });

      if (result?.error) {
        setError("Email or password is incorrect.");
        return;
      }

      window.location.href = result?.url ?? callbackUrl;
    });
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="rounded-[2.5rem] border border-navy/10 bg-navy p-8 text-ivory shadow-[0_24px_70px_rgba(21,34,56,0.16)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold">Sign in required</p>
        <h1 className="mt-5 font-display text-5xl leading-none">
          Login before you purchase books or PDF downloads
        </h1>
        <p className="mt-5 text-sm leading-8 text-ivory/78">
          Authentication lets Beacon Bookstore attach orders to a reader account,
          protect PDF access, and prepare for future order history and download
          library features.
        </p>
        <div className="mt-8 rounded-[1.75rem] border border-white/12 bg-white/7 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-gold">Demo access</p>
          <p className="mt-3 text-sm text-ivory/85">Email: {demoEmail}</p>
          <p className="mt-1 text-sm text-ivory/85">Password: {demoPassword}</p>
        </div>
      </div>

      <div className="rounded-[2.5rem] border border-navy/10 bg-white/85 p-8 shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        {googleEnabled ? (
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isPending}
            className="inline-flex h-12 w-full items-center justify-center rounded-full border border-navy/12 bg-white px-6 text-sm font-semibold text-navy transition hover:border-gold/60 hover:bg-sand disabled:cursor-not-allowed disabled:opacity-60"
          >
            Continue with Google
          </button>
        ) : (
          <div className="rounded-[1.5rem] border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            Google sign-in will appear here after you add `GOOGLE_CLIENT_ID` and
            `GOOGLE_CLIENT_SECRET` to your environment.
          </div>
        )}

        <div className="my-6 flex items-center gap-4">
          <div className="h-px flex-1 bg-navy/10" />
          <p className="text-xs uppercase tracking-[0.24em] text-ink/45">Or use email</p>
          <div className="h-px flex-1 bg-navy/10" />
        </div>

        <form className="grid gap-4" onSubmit={handleCredentialsSignIn}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email address"
            className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60"
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Password"
            className="h-12 rounded-full border border-navy/12 bg-white px-5 text-sm outline-none placeholder:text-ink/40 focus:border-gold/60"
          />
          {error ? (
            <div className="rounded-[1.5rem] border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-sm font-semibold text-ivory transition hover:bg-navy-soft disabled:cursor-not-allowed disabled:bg-navy/40"
          >
            {isPending ? "Signing in..." : "Sign in to continue"}
          </button>
        </form>
      </div>
    </div>
  );
}

