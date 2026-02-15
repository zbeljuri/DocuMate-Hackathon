import { Building2 } from 'lucide-react';
import Link from 'next/link';

export function AppLogo() {
  return (
    <Link href="/dashboard" className="flex items-center gap-2 group">
      <div className="p-2 bg-primary/20 rounded-lg group-hover:bg-primary/30 transition-colors">
        <Building2 className="h-6 w-6 text-primary" />
      </div>
      <span className="font-semibold text-lg text-foreground/90 group-hover:text-foreground transition-colors">Documate</span>
    </Link>
  );
}
