"use client";

import { Icons } from "@/components/Icon";
import MaxWidthWrapper from "@/components/MaxWidthWrapper";
import { Button } from "@/components/Button";
import { Mail, Phone, Send } from "lucide-react";
import { ChangeEvent, FormEvent, useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');

  const handleInputChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      // EmailJS را import کنید
      const emailjs = (await import('emailjs-com')).default;
      
      // تنظیمات EmailJS (باید در سایت emailjs.com اکانت بسازید)
      const messages = `
        ${formData.name} \n
        ${formData.email} \n
        ${formData.phone} \n
        ${formData.message}
      `
      
      
      await emailjs.send(
        'service_5ia4cwk', // Service ID از dashboard EmailJS
        'template_xe280rs', // Template ID از dashboard EmailJS
        {
          from_name: formData.name,
          from_email: formData.email,
          phone: formData.phone,
          message: messages,
          to_email: 'm8mamad2@gmail.com' // ایمیل شما
        },
        'r0S8UQ0aDMBovfyQD' // Public Key از dashboard EmailJS
      );

      setSubmitStatus('success');
      setFormData({ name: '', phone: '', email: '', message: '' });
    } catch (error) {
      console.error('Error sending email:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 flex flex-col justify-center items-center">
      <div className="flex flex-col items-center text-center mb-16">
        <div className="text-gradient_indigo-purple mb-4 font-semibold font-vazirmatn">تماس با ما</div>
        <h2 className="text-3xl md:text-4xl lg:text-[40px] font-vazirmatn mb-6">
          آماده پاسخگویی به شما هستیم
        </h2>
        <p className="mt-4 max-w-2xl text-balance text-lg text-muted-foreground font-vazirmatn">
          برای دریافت مشاوره رایگان و کسب اطلاعات بیشتر درباره محصولات، با ما در تماس باشید
        </p>
      </div>

      <MaxWidthWrapper>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
          {/* Contact Form */}
          <div className="relative col-span-full lg:col-span-2 overflow-hidden rounded-2xl border bg-background p-8">
            <div className="absolute inset-0" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-8">
                <div className="relative flex aspect-square size-12 rounded-full border before:absolute before:-inset-2 before:rounded-full before:border dark:border-white/10 dark:bg-white/5 dark:before:border-white/5 dark:before:bg-white/5">
                  <Send className="m-auto size-6" />
                </div>
                <h3 className="text-2xl font-semibold font-vazirmatn">
                  فرم تماس سریع
                </h3>
              </div>

              {submitStatus === 'success' && (
                <div className="mb-6 p-4 bg-green-100 border border-green-300 text-green-700 rounded-lg font-vazirmatn">
                  پیام شما با موفقیت ارسال شد. به زودی با شما تماس خواهیم گرفت.
                </div>
              )}

              {submitStatus === 'error' && (
                <div className="mb-6 p-4 bg-red-100 border border-red-300 text-red-700 rounded-lg font-vazirmatn">
                  خطایی در ارسال پیام رخ داد. لطفاً دوباره تلاش کنید.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium font-vazirmatn text-right block">
                      نام و نام خانوادگی
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-right font-vazirmatn placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="نام شما..."
                      dir="rtl"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium font-vazirmatn text-right block">
                      شماره تماس
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 rounded-lg border border-input bg-background text-right font-vazirmatn placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                      placeholder="09xx xxx xxxx"
                      dir="rtl"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium font-vazirmatn text-right block">
                    ایمیل
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-right font-vazirmatn placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                    placeholder="example@email.com"
                    dir="rtl"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium font-vazirmatn text-right block">
                    پیام شما
                  </label>
                  <textarea
                    rows={4}
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    className="w-full px-4 py-3 rounded-lg border border-input bg-background text-right font-vazirmatn placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none transition-all"
                    placeholder="لطفاً سوال یا درخواست خود را بنویسید..."
                    dir="rtl"
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full gap-2 font-vazirmatn"
                  size="lg"
                  rounded="full"
                >
                  <Send className="size-4" />
                  {isSubmitting ? 'در حال ارسال...' : 'ارسال پیام'}
                </Button>
              </form>
            </div>
          </div>

          {/* Contact Information */}
          <div className="flex flex-col space-y-6">
            {/* Phone Contact */}
            <div className="relative overflow-hidden rounded-2xl border bg-background p-6 hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative flex aspect-square size-12 rounded-full border before:absolute before:-inset-2 before:rounded-full before:border dark:border-white/10 dark:bg-white/5 dark:before:border-white/5 dark:before:bg-white/5">
                    <Phone className="m-auto size-6" />
                  </div>
                  <h3 className="text-xl font-semibold font-vazirmatn">
                    تماس تلفنی
                  </h3>
                </div>
                <p className="text-muted-foreground font-vazirmatn text-sm mb-4 leading-relaxed">
                  برای مشاوره فوری و رزرو جلسه نمایش
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <span className="font-mono text-sm">8203 476 0913</span>
                    <span className="text-xs text-muted-foreground font-vazirmatn">همراه</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Email Contact */}
            <div className="relative overflow-hidden rounded-2xl border bg-background p-6 hover:shadow-lg transition-all duration-300">
              <div className="absolute inset-0" />
              <div className="relative z-10">
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative flex aspect-square size-12 rounded-full border before:absolute before:-inset-2 before:rounded-full before:border dark:border-white/10 dark:bg-white/5 dark:before:border-white/5 dark:before:bg-white/5">
                    <Mail className="m-auto size-6" />
                  </div>
                  <h3 className="text-xl font-semibold font-vazirmatn">
                    ایمیل
                  </h3>
                </div>
                <p className="text-muted-foreground font-vazirmatn text-sm mb-4 leading-relaxed">
                  برای ارسال مدارک و درخواست‌های تخصصی
                </p>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <span className="font-mono text-sm">info@noratechco.ir</span>
                    <span className="text-xs text-muted-foreground font-vazirmatn">عمومی</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MaxWidthWrapper>
    </section>
  );
}