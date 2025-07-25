
import Link from 'next/link';

export function Logo() {
  return (
    <Link href="/" className="text-xl font-headline font-bold text-foreground hover:text-primary transition-colors">
      SongSmith<span className="text-primary">.</span>
    </Link>
  );
}
