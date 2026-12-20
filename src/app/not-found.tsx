import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#030a16] px-6 text-center">
      <div>
        <p className="font-display text-8xl font-bold grad-text">404</p>
        <h1 className="mt-4 font-display text-3xl font-bold text-white">This page is still being written.</h1>
        <p className="mt-3 text-slate-400">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
        <Link href="/" className="btn-primary mt-8">Back to home</Link>
      </div>
    </main>
  );
}
