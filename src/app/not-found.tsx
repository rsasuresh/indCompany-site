import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="relative isolate grid min-h-[80dvh] place-items-center overflow-hidden pt-18">
      <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0 -z-10" />
      <Container className="text-center">
        <h1 className="display text-5xl text-fg sm:text-7xl">Page not found</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-muted">
          This page has moved or never existed. The home page is a good place to start again.
        </p>
        <ButtonLink href="/" variant="accent" className="mt-10" arrow>
          Go to home page
        </ButtonLink>
      </Container>
    </section>
  );
}
