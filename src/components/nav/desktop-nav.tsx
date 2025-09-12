import { Button } from "@/components/ui/button";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { cn } from "@/lib/utils";
import { SignedIn, SignedOut, UserButton } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";

type Props = {
  items: {
    label: string;
    href: string;
  }[];
  className?: string;
};

export function DesktopNav({ items, className }: Props) {
  return (
    <nav className={cn("flex flex-row max-w-6xl mx-auto justify-center space-x-32", className)}>
      <Link href="/">
        <Image src="/logo.svg" alt="Calmly Logo" width={110} height={28}/>
      </Link>
      <NavigationMenu>
        <NavigationMenuList className="bg-white rounded-full">
          {items.map((item) => (
            <NavigationMenuItem key={item.href}>
              <NavigationMenuLink href={item.href}>{item.label}</NavigationMenuLink>
            </NavigationMenuItem>
          ))}
        </NavigationMenuList>
      </NavigationMenu>

      <div className="flex items-center gap-4">
        <SignedOut>
          <Button asChild className="rounded-full hover:scale-[0.98]">
            <Link href="/sign-in">Sign In</Link>
          </Button>
        </SignedOut>
        <SignedIn>
          <Button asChild variant="outline" className="rounded-full">
             <Link href="/screening">My Dashboard</Link>
          </Button>
          <UserButton afterSignOutUrl="/" />
        </SignedIn>
      </div>
    </nav>
  );
}
