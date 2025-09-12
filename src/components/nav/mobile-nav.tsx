import { Drawer, DrawerContent, DrawerTrigger, DrawerTitle } from "@/components/ui/drawer";
import { cn } from "@/lib/utils";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs"; // Import Clerk components
import { Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Props = {
  items: {
    label: string;
    href: string;
  }[];
  className?: string;
};

export function MobileNav({ items, className }: Props) {
  return (
    <nav className={cn("flex w-full max-w-7xl items-center justify-between gap-4", className)}>
      <Link href="/">
        <Image src="/logo.svg" alt="MindWell Logo" width={100} height={25} />
      </Link>

      <div className="flex items-center gap-2">
        <SignedIn>
            <UserButton afterSignOutUrl="/" />
        </SignedIn>
        <Drawer direction="top">
          <DrawerTrigger className="relative -m-2 cursor-pointer p-2">
            <span className="sr-only">Open menu</span>
            <Menu className="h-6 w-6" />
          </DrawerTrigger>
          <DrawerContent className="flex flex-col gap-4 p-8">
            <DrawerTitle className="sr-only">Menu</DrawerTitle>
            {items.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
            <hr className="my-2" />
            {/* --- Clerk Auth Links for Mobile --- */}
            <SignedOut>
                <Link href="/sign-in">Sign In</Link>
            </SignedOut>
            <SignedIn>
                <Link href="/screening">My Dashboard</Link>
            </SignedIn>
          </DrawerContent>
        </Drawer>
      </div>
    </nav>
  );
}
