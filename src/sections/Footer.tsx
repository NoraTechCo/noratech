import * as React from "react";
import Link from "next/link";
import { cn } from "@/utils/cn";
import { Icons } from "@/components/Icon";
import { ModeToggle } from "@/components/ModeToggle";


export function Footer({ className }: React.HTMLAttributes<HTMLElement>) {
  return (
    <footer className={cn("border-t", className)}>

      <div className="border-t py-4">
        <div className="container flex max-w-6xl items-center justify-between">
          <p className="text-right text-sm text-muted-foreground">
            طراحی و توسعه توسط تیم نورا تک—
          </p>
          <span className="text-muted-foreground text-sm">
            تمامی حقوق محفوظ است   © {new Date().getFullYear()}
          </span>
          {/* <div className="flex items-center gap-3">
            <ModeToggle />
          </div> */}

        </div>
      </div>
    </footer>
  );
}
