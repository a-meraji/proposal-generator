import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function Home() {
  return (
    <main className="min-h-screen bg-light-peach p-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-iconic mb-4">
            سیستم تولید پروپوزال
          </h1>
          <p className="text-lg text-brown-text">
            تولید پروپوزال‌های حرفه‌ای با قالب آماج
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="text-iconic text-2xl">شروع کنید</CardTitle>
            <CardDescription>
              برای ایجاد پروپوزال جدید، روی دکمه زیر کلیک کنید
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Link href="/form">
              <Button className="w-full bg-iconic hover:bg-iconic-hover text-white text-lg py-6">
                ایجاد پروپوزال جدید
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-iconic text-xl">ویژگی‌ها</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-iconic rounded-full mt-2"></div>
              <div>
                <h3 className="font-semibold mb-1">فرم ساختاریافته</h3>
                <p className="text-sm text-muted-foreground">
                  ورود اطلاعات پروژه به صورت ساختاریافته و ساده
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-iconic rounded-full mt-2"></div>
              <div>
                <h3 className="font-semibold mb-1">ویرایش پیشرفته</h3>
                <p className="text-sm text-muted-foreground">
                  ویرایش و پیش‌نمایش پروپوزال قبل از خروجی نهایی
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-2 h-2 bg-iconic rounded-full mt-2"></div>
              <div>
                <h3 className="font-semibold mb-1">خروجی PDF حرفه‌ای</h3>
                <p className="text-sm text-muted-foreground">
                  تولید PDF با کیفیت بالا و صفحه‌بندی مناسب
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
