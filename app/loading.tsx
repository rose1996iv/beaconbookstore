import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="py-24">
      <div className="grid gap-6">
        <div className="h-8 w-48 animate-pulse rounded-full bg-white/70" />
        <div className="h-28 animate-pulse rounded-[2rem] bg-white/70" />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="h-[440px] animate-pulse rounded-[2rem] bg-white/70"
            />
          ))}
        </div>
      </div>
    </Container>
  );
}

