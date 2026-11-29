import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="grid min-h-[80dvh] place-items-center pt-18">
      <Container className="text-center">
        <h1 className="text-gradient text-6xl font-semibold sm:text-8xl">Page not found</h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-mist">
          This page has moved or never existed. The home page is a good place to start again.
        </p>
        <ButtonLink href="/" className="mt-10">
          Go to home page
        </ButtonLink>
      </Container>
    </section>
  );
}
