import { buttonVariants } from "@/components/Button";
import { Icons } from "@/components/Icon";
import { cn } from "@/utils/cn";
import Link from "next/link";
import "../app/globals.css";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import Image from "next/image";



export default async function Hero() {

  return (
    <div className="flex flex-col">
      <section className="space-y-6 py-12 sm:py-20 lg:py-20">
        <div className="container flex max-w-5xl flex-col items-center gap-5 text-center">
         
          <div
            className={cn(
              buttonVariants({ variant: "outline", size: "sm", rounded: "full" }),
              "px-4",
            )}
          >
            <span className="mr-3">🎉</span>
             
            <span className="hidden md:flex font-vazirmatn">آینده خرید هوشمند را همین امروز تجربه کنید!</span> 
          </div>

          <h1 className="text-balance font font-vazirmatn text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-[66px]">
          {/* <h1 className="text-balance font font-urban text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl lg:text-[66px]"> */}
             نوآوری در قلب فروشگاه شما با
             <br />
            <span className="text-gradient_indigo-purple font-extrabold">
               سیستم خود پرداخت نورا
            </span>
          </h1>

          <p
            className="max-w-2xl text-balance font-vazirmatn leading-normal text-muted-foreground sm:text-xl sm:leading-8"
            style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
          >
            پرداختی سریع، بدون تماس و بدون نیاز به اپراتور نورا آینده‌ی فروشگاه شما را همین امروز رقم می‌زند
          </p>

          {/* <div
            className="flex justify-center space-x-2 md:space-x-4"
            style={{ animationDelay: "0.4s", animationFillMode: "forwards" }}
          >
            <Link
              href="/pricing"
              prefetch={true}
              className={cn(
                buttonVariants({ size: "lg", rounded: "full" }),
                "gap-2",
              )}
            >
              <span>Go Pricing</span>
              <Icons.arrowRight className="size-4" />
            </Link>
            <Link
              href=""
              target="_blank"
              rel="noreferrer"
              className={cn(
                buttonVariants({
                  variant: "outline",
                  size: "lg",
                  rounded: "full",
                }),
                "px-5",
              )}
            >
              <Icons.gitHub className="mr-2 size-4" />
              <p>
                <span className="hidden sm:inline-block">Star on</span> GitHub{" "}
              </p>
            </Link>
          </div> */}

        </div>
      </section>
      <div className="pb-6 sm:pb-16">
        <MaxWidthWrapper>
          <div className="rounded-xl md:bg-muted/30 md:p-3.5 md:ring-1 md:ring-inset md:ring-border">
            <div className="relative aspect-video overflow-hidden rounded-xl border md:rounded-lg">
              <Image
                className="size-full object-cover object-center"
                src="/hero.png"
                alt="preview landing"
                width={2000}
                height={1000}
                priority={true}
              />
            </div>
          </div>
        </MaxWidthWrapper>
    </div>
    </div>
  );
}
