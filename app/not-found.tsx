import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";

export default function NotFound() {
  return (
    <Container className="py-24">
      <div className="mx-auto max-w-2xl rounded-[2.5rem] border border-navy/10 bg-white/85 p-10 text-center shadow-[0_20px_50px_rgba(26,35,51,0.08)]">
        <p className="text-xs uppercase tracking-[0.28em] text-gold-deep">Not found</p>
        <h1 className="mt-4 font-display text-5xl text-navy">
          This page is not on the shelf
        </h1>
        <p className="mt-4 text-sm leading-7 text-ink/75">
          The page you’re looking for may have moved, or the book link may no
          longer exist.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/shop">Browse books</ButtonLink>
          <ButtonLink href="/" variant="secondary">
            Return home
          </ButtonLink>
        </div>
      </div>
    </Container>
  );
}

