
import {NextIntlClientProvider} from "next-intl";
import {notFound} from "next/navigation";
import type {ReactNode} from "react";

export default async function LocaleLayout({
  children,
  params
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
console.log("LOCALE FROM PARAMS:", locale);
  let messages;
  try {
    messages = (await import(`@/messages/${locale}.json`)).default;
    console.log("MESSAGES LOADED:", messages);
  } catch {
    notFound();
  }
  

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="h-full">{children}</div>
    </NextIntlClientProvider>
  );
}
