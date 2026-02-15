
'use client';
import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppLogo } from '@/components/app-logo';
import { UserNav } from '@/components/user-nav';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Home,
  FileText,
  ScanLine,
  Bell,
  MessageSquare,
  PanelLeft,
  Languages,
  CheckSquare,
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { cn } from '@/lib/utils';
import { LanguageProvider, useLanguage } from '@/context/language-context';

const navItems = [
  { href: '/dashboard', labelKey: 'home', icon: Home },
  { href: '/dashboard/documents', labelKey: 'documents', icon: FileText },
  { href: '/dashboard/verify', labelKey: 'verify', icon: ScanLine },
  { href: '/dashboard/reminders', labelKey: 'reminders', icon: Bell },
  { href: '/dashboard/checklists', labelKey: 'checklists', icon: CheckSquare },
  { href: '/dashboard/assistant', labelKey: 'assistant', icon: MessageSquare },
];

function NavLink({ item, pathname }: { item: {href: string, labelKey: string, icon: React.ElementType}, pathname: string }) {
  const { t } = useLanguage();
  const isActive = pathname === item.href;
  return (
    <Link
      href={item.href}
      className={cn(
        'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
        isActive && 'bg-accent text-primary'
      )}
    >
      <item.icon className="h-4 w-4" />
      {t(item.labelKey)}
    </Link>
  );
}

function LanguageSwitcher() {
    const { language, setLanguage, t } = useLanguage();

    const getFlag = (lang: 'en' | 'ba') => {
        if (lang === 'en') return '🇬🇧';
        if (lang === 'ba') return '🇧🇦';
        return '';
    }

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                    <span className="text-lg">{getFlag(language)}</span>
                    <span className="hidden md:inline">{language.toUpperCase()}</span>
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
                <DropdownMenuItem onClick={() => setLanguage('en')}>
                    <span className="text-lg mr-2">🇬🇧</span> English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage('ba')}>
                    <span className="text-lg mr-2">🇧🇦</span> Bosnian
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    );
}

function DashboardLayoutContent({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const { t } = useLanguage();

  const navigation = (
    <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
      {navItems.map((item) => (
        <NavLink key={item.href} item={item} pathname={pathname} />
      ))}
    </nav>
  );

  return (
    <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
      <div className="hidden border-r bg-muted/40 md:block">
        <div className="flex h-full max-h-screen flex-col gap-2">
          <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
            <AppLogo />
          </div>
          <div className="flex-1 py-2">
            {navigation}
          </div>
          <div className="mt-auto p-4 space-y-4">
            <LanguageSwitcher />
            <Card>
              <CardHeader className="p-2 pt-0 md:p-4">
                <CardTitle>{t('need_help')}</CardTitle>
                <CardDescription>
                  {t('need_help_description')}
                </CardDescription>
              </CardHeader>
              <CardContent className="p-2 pt-0 md:p-4 md:pt-0">
                <Button size="sm" className="w-full as-child">
                  <Link href="/dashboard/assistant">
                    {t('ask_assistant')}
                  </Link>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      <div className="flex flex-col">
        <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="outline"
                size="icon"
                className="shrink-0 md:hidden"
              >
                <PanelLeft className="h-5 w-5" />
                <span className="sr-only">Toggle navigation menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="flex flex-col p-0">
              <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                <AppLogo />
              </div>
              <div className="p-4">
                {navigation}
              </div>
              <div className="mt-auto p-4 space-y-4">
                <LanguageSwitcher />
              </div>
            </SheetContent>
          </Sheet>
          <div className="w-full flex-1">
            {/* Can add search bar here if needed */}
          </div>
          <UserNav />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6 bg-background">
          {children}
        </main>
      </div>
    </div>
  );
}

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <LanguageProvider>
      <DashboardLayoutContent>{children}</DashboardLayoutContent>
    </LanguageProvider>
  )
}

// Re-export Card components for use in the layout
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
