import { HeadsetIcon, RefreshIcon, ShieldCheckIcon, TruckIcon } from "@/components/ui/Icons";

const benefits = [
  {
    icon: ShieldCheckIcon,
    title: "ضمانت اصالت کالا",
    description: "تأمین از تأمین‌کنندگان تأییدشده",
  },
  {
    icon: TruckIcon,
    title: "ارسال سریع",
    description: "زمان ارسال شفاف روی هر محصول",
  },
  {
    icon: HeadsetIcon,
    title: "پشتیبانی تخصصی",
    description: "راهنمایی فنی برای انتخاب قطعه",
  },
  {
    icon: RefreshIcon,
    title: "بازگشت کالا",
    description: "در صورت مغایرت با توضیحات",
  },
];

export function Benefits() {
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {benefits.map((benefit) => (
        <div
          key={benefit.title}
          className="flex items-center gap-3 rounded-card border border-navy-100 bg-white p-4 shadow-soft"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent-50 text-accent">
            <benefit.icon className="h-6 w-6" />
          </span>
          <div>
            <p className="text-sm font-bold text-navy-800">{benefit.title}</p>
            <p className="mt-0.5 text-xs text-muted">{benefit.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
