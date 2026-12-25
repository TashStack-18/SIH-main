import Link from "next/link";
import { LostDoodle } from "@/src/app/components/doodles/PageDoodles";

export default function NotFound() {
  return (
    <main className="container section-spacing flex flex-col items-center justify-center text-center min-h-[60vh]">
      <LostDoodle />
      <h1 className="mb-2">Destination Not Found</h1>
      <p className="max-w-md mb-6" style={{ color: "var(--color-text-secondary)" }}>
        We could not find the travel destination or page you were looking for across the 8 Union Territories.
      </p>
      <div className="flex gap-4">
        <Link href="/" className="btn btn-primary">
          Back to Homepage
        </Link>
        <Link href="/destinations" className="btn btn-outline">
          Explore 8 UTs
        </Link>
      </div>
    </main>
  );
}
