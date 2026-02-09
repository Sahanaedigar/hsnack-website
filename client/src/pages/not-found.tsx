import { Link } from "wouter";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-cream">
      <div className="text-center px-6">
        <h1 className="text-8xl font-black text-green-brand mb-4">404</h1>
        <p className="text-xl text-muted-foreground mb-8">
          This page doesn't exist.
        </p>
        <Link href="/">
          <span className="bg-green-brand text-white px-8 py-3 rounded-full text-sm font-bold tracking-widest uppercase hover:bg-green-dark transition-colors cursor-pointer inline-block" data-testid="link-go-home">
            Go Home
          </span>
        </Link>
      </div>
    </div>
  );
}
