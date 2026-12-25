import { redirect } from "next/navigation";
import Link from "next/link";
import { isAdminLoggedIn } from "@/lib/auth";
import { AdminLogoutButton } from "@/components/admin/AdminLogoutButton";
import {
  LayoutDashboard,
  Car,
  Map,
  CalendarCheck,
  MessageSquareText,
  FileText,
  Star,
  ExternalLink,
} from "lucide-react";

const nav = [
  { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
  { label: "Cars", href: "/admin/cars", icon: Car },
  { label: "Tours", href: "/admin/tours", icon: Map },
  { label: "Bookings", href: "/admin/bookings", icon: CalendarCheck },
  { label: "Quotes", href: "/admin/quotes", icon: MessageSquareText },
  { label: "Blogs", href: "/admin/blogs", icon: FileText },
  { label: "Reviews", href: "/admin/reviews", icon: Star },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const loggedIn = await isAdminLoggedIn();
  if (!loggedIn) {
    redirect("/admin-login");
  }

  return (
    <div className="flex min-h-screen bg-slate-100">
      {/* Admin Sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col bg-deep-slate text-slate-300 md:flex">
        <div className="border-b border-white/10 px-5 py-5">
          <p className="text-sm font-bold text-white">Sea View Admin</p>
          <p className="mt-1 text-[11px] text-slate-400">
            Management Portal
          </p>
        </div>

        <nav className="flex-1 space-y-1 p-3">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="space-y-2 border-t border-white/10 p-3">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-brand-cyan hover:bg-white/10"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            View Public Website
          </Link>
          <AdminLogoutButton />
        </div>
      </aside>

      {/* Admin Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Admin Top Header */}
        <header className="flex h-14 items-center justify-between border-b border-slate-200 bg-white px-4 md:px-8">
          <p className="text-sm font-semibold text-deep-slate">
            Sea View Tours & Travel — Admin
          </p>
          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-500 sm:inline">
              Signed in as Admin
            </span>
            <Link
              href="/"
              target="_blank"
              className="text-xs font-semibold text-brand-cyan hover:underline"
            >
              Public site
            </Link>
          </div>
        </header>

        {/* Mobile nav strip */}
        <div className="flex gap-2 overflow-x-auto border-b border-slate-200 bg-white px-4 py-2 md:hidden">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium text-deep-slate hover:bg-slate-100"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <main className="flex-1 p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}