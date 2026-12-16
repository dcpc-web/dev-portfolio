# پورتفولیو استودیو مهندسی و طراحی وب DCPC

وب‌سایت استاتیک فارسی (RTL) و بدون نیاز به Build Step برای معرفی **گروه برنامه‌نویسی و طراحی وب DCPC** و نمایش **منتخب پروژه‌های زنده** با محوریت فروشگاه اینترنتی **نوبل کیدز**.

## پروژه‌های ثبت‌شده در نسخه فعلی
1. **نوبل کیدز (`mynobelkids.ir`)** — پروژه شاخص فروشگاهی B2B (همراه با شبیه‌ساز تعاملی فروشگاه، انتخاب رنگ و محاسبه‌گر تخفیف پلکانی پک عمده)
2. **آکادمی پیشرو هاکی (`pishrohockey.ir`)**
3. **جشنواره نمایشنامه‌خوانی هنگام جادویی (`festivaljadooei.ir`)**
4. **رستوران لوکانتا (`parsaahady.github.io/lokanta-restaurant/`)**
5. **رستوران مزه کباب (`dcpc-web.github.io/maze-kabab-restaurant/`)**

---

## ویرایش اطلاعات و اضافه کردن پروژه جدید (مثل `physioelectric.ir`)
تمام متن‌ها، لینک‌های ارتباطی، اطلاعات پروژه‌ها و پالت رنگ هر برند در فایل زیر متمرکز شده است:

- [`js/projects-data.js`](js/projects-data.js)

در انتهای همین فایل، الگوی آماده برای اضافه کردن وب‌سایت `physioelectric.ir` (پس از رفع خطای ۵۲۲ سرور مبدا) به‌صورت کامنت قرار دارد تا به‌سادگی فعال شود.

---

## انتشار روی GitHub Pages سازمان `dcpc-web`
۱. مخزن رسمی: [`dcpc-web/dev-portfolio`](https://github.com/dcpc-web/dev-portfolio)
۲. دستورات انتشار:

```bash
git remote add origin https://github.com/dcpc-web/dev-portfolio.git
git push -u origin main
```

۳. در مخزن به **Settings → Pages** بروید و **Deploy from a branch** روی شاخه `main` و مسیر `/(root)` را انتخاب کنید. پس از چند ثانیه سایت روی آدرس زیر منتشر می‌شود:
`https://dcpc-web.github.io/dev-portfolio/`
