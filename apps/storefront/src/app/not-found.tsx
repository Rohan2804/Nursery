import Link from "next/link";
import { Logo } from "@/components/layout/Header";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="flex min-h-[100svh] flex-col items-center justify-center bg-leaf-50 px-6 text-center">
      <Logo />
      <p className="mt-12 text-7xl font-bold text-leaf-700">404</p>
      <h1 className="mt-4 text-2xl font-bold sm:text-3xl">This path is overgrown</h1>
      <p className="mx-auto mt-3 max-w-md text-muted">The page you&rsquo;re looking for has been moved, repotted or never sprouted.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn-primary">
          Back to home
        </Link>
        <Link href="/plants" className="btn-outline">
          Browse plants
        </Link>
      </div>
    </main>
  );
}
