import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/Accordion";

const pricingFaqData = [
  {
    id: "item-1",
    question: "این دستگاه دقیقاً چطور کار می‌کند؟",
    answer:
      "دستگاه ما با استفاده از فناوری بینایی ماشین و هوش مصنوعی، کالاها را به‌صورت خودکار شناسایی می‌کند. پس از قرار گرفتن کالا جلوی دوربین، سیستم آن را تشخیص داده، قیمت‌گذاری می‌کند و فرایند پرداخت را انجام می‌دهد – بدون نیاز به اسکن دستی یا اپراتور.",
  },
  {
    id: "item-2",
    question: "این دستگاه برای چه نوع فروشگاه‌هایی مناسب است؟",
    answer:
      "سلف چک‌اوت برای انواع فروشگاه‌های خرده‌فروشی، از سوپرمارکت‌ها و هایپرمارکت‌ها گرفته تا فروشگاه‌های تخصصی و بوتیک‌ها طراحی شده است. این دستگاه با انعطاف‌پذیری بالا، برای هر کسب‌وکاری که به دنبال افزایش سرعت، کاهش هزینه‌ها و بهبود تجربه مشتری است، ایده‌آله.",
  },
  {
    id: "item-3",
    question: "آیا سیستم فروشگاهی شما از فناوری‌هایی برای افزایش امنیت استفاده می‌کند؟",
    answer:
      "بله، ما از جدیدترین فناوری‌های هوش مصنوعی برای ارتقاء امنیت فروشگاه‌ها استفاده می‌کنیم. یکی از قابلیت‌های ویژه سیستم ما، پکیج هوش مصنوعی متصل به دوربین‌های مداربسته است. این سیستم می‌تواند رفتارهای مشکوک یا حرکات غیرعادی را شناسایی کرده و به صورت خودکار وقوع سرقت را تشخیص دهد. در صورت تشخیص تهدید، بلافاصله هشدار یا گزارش به مأمور یا نگهبان فروشگاه ارسال می‌شود تا در کمترین زمان ممکن واکنش مناسب انجام شود.",
  },
  {
    id: "item-4",
    question: "آیا دستگاه از زبان فارسی پشتیبانی می‌کند؟",
    answer:
      " بله، دستگاه به‌طور کامل از زبان فارسی و چند زبان دیگر پشتیبانی می‌کند. می‌توانید زبان دلخواه را در ابتدای استفاده انتخاب کنید.",
  },
  {
    id: "item-5",
    question: "دستگاه در حال حاضر آماده فروش است؟",
    answer:
      "نسخه‌ی اولیه (MVP) دستگاه آماده نمایش و تست است. ما در حال جذب بازخورد اولیه از فروشگاه‌های داوطلب هستیم و آماده همکاری برای تست میدانی هستیم.",
  },
];

export function FrequentlyQuestions() {
  return (
    <section id="faq" className="container max-w-4xl py-2 font-vazirmatn">
      {/* <HeaderSection
        label="FAQ"
        title="Frequently Asked Questions"
        subtitle="Explore our comprehensive FAQ to find quick answers to common
          inquiries. If you need further assistance, don't hesitate to
          contact us for personalized help."
      /> */}

       <div className="flex flex-col items-center text-center">
        <div className="text-gradient_indigo-purple mb-4 font-semibold"> FAQ</div>
        <h2 className=" text-3xl md:text-4xl lg:text-[40px] font-vazirmatn"> سوالات متداول </h2>
        <p className="mt-6 text-balance text-lg text-muted-foreground">
          راهنمای جامع پرسش‌های متداول ما را بررسی کنید تا پاسخ سریع به سوالات رایج خود بیابید. اگر به کمک بیشتری نیاز دارید، بدون تردید با ما تماس بگیرید تا به‌صورت شخصی راهنمایی شوید.
        </p>
        </div>

      <Accordion type="single" collapsible className="my-12 w-full text-right! font-vazirmatn">
        {pricingFaqData.map((faqItem) => (
          <AccordionItem key={faqItem.id} value={faqItem.id}>
            <AccordionTrigger className="text-right">{faqItem.question}</AccordionTrigger>
            <AccordionContent className="text-sm text-muted-foreground sm:text-[15px] text-right">
              {faqItem.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}