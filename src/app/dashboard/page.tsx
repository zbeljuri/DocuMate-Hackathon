import Link from "next/link";
import {
  Bell,
  FileText,
  Home,
  MessageSquare,
  ScanLine,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/page-header";

const features = [
  {
    title: "Document Requirements",
    description: "Find out which documents you need for any administrative process.",
    href: "/dashboard/documents",
    icon: FileText,
  },
  {
    title: "Verify a Document",
    description: "Use your camera to scan and check if a document is valid.",
    href: "/dashboard/verify",
    icon: ScanLine,
  },
  {
    title: "Expiration Reminders",
    description: "Set reminders for your passport, ID, and other documents.",
    href: "/dashboard/reminders",
    icon: Bell,
  },
  {
    title: "AI Assistant",
    description: "Ask our AI assistant for help with any questions.",
    href: "/dashboard/assistant",
    icon: MessageSquare,
  },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Welcome to your Documate Assistant"
        description="Your one-stop-shop for navigating public services."
      />
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
        {features.map((feature) => (
          <Link href={feature.href} key={feature.href} className="group">
            <Card className="h-full hover:border-primary/80 hover:shadow-lg transition-all duration-300">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-lg font-medium font-headline">
                  {feature.title}
                </CardTitle>
                <feature.icon className="h-6 w-6 text-muted-foreground group-hover:text-primary transition-colors" />
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
}
