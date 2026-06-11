import Link from "next/link";
import { Container } from "@/components/shared/Container";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="font-mono text-sm text-accent">404</div>
      <h1 className="mt-4 font-serif text-6xl">Page not found</h1>
      <p className="mt-4 text-muted">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/" className="mt-8 inline-flex rounded-full bg-fg px-5 py-2.5 text-bg hover:opacity-90">Back home</Link>
    </Container>
  );
}
