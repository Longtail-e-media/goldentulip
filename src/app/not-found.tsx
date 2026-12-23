import Link from "next/link";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6 pt-32 bg-tulip-white">
        <p className="section-label text-golden-blue mb-4">404</p>
        <h1 className="section-title mb-6">Page Not Found</h1>
        <p className="subtitle text-brand-muted mb-8 max-w-md">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
        </p>
        <Link href="/" className="btn-primary">Back to Home</Link>
      </main>
      <Footer />
    </>
  );
}
