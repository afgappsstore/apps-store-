// key = Pashto text; values = [English, Persian, Arabic, Russian]
const W={
'جوړوونکی: طلامحمدافغان':['Creator: Tilamohammad Afghan','سازنده: طلامحمدافغان','المطوّر: طلامحمدافغان','Автор: Тиламохаммад Афган'],
'🔍 لټون':['🔍 Search','🔍 جستجو','🔍 بحث','🔍 Поиск'],
'اصلي پاڼه':['Home','صفحه اصلی','الرئيسية','Главная'],
'پروفایل':['Profile','پروفایل','الملف الشخصي','Профиль'],
'ننوتل':['Sign in','ورود','دخول','Войти'],
'نوی حساب':['Sign up','حساب جدید','حساب جديد','Регистрация'],
'تایید':['Confirm','تأیید','تأكيد','Подтвердить'],
'۶ رقمي کوډ':['6-digit code','کد ۶ رقمی','رمز من 6 أرقام','6-значный код'],
'وتل':['Sign out','خروج','خروج','Выйти'],
'د اډمین پیغامونه':['Admin messages','پیام‌های مدیر','رسائل المدير','Сообщения админа'],
'ډالر اضافه کول (USDT)':['Add funds (USDT)','افزایش موجودی (USDT)','إضافة رصيد (USDT)','Пополнить (USDT)'],
'کاپي':['Copy','کپی','نسخ','Копировать'],
'د معاملې ID':['Transaction ID','شناسه تراکنش','رقم المعاملة','ID транзакции'],
'اپلوډ':['Upload','آپلود','رفع','Загрузка'],
'نوی — 5$':['New — 5$','جدید — 5$','جديد — 5$','Новое — 5$'],
'نوم':['Name','نام','الاسم','Название'],
'د اپلیکیشن په اړه':['About the app','درباره برنامه','عن التطبيق','Описание'],
'APK فایل':['APK file','فایل APK','ملف APK','Файл APK'],
'۴ یا ۵ عکسونه':['4 or 5 screenshots','۴ یا ۵ عکس','4 أو 5 صور','4 или 5 скриншотов'],
'لېږل':['Submit','ارسال','إرسال','Отправить'],
'زما اپلیکیشنونه':['My apps','برنامه‌های من','تطبيقاتي','Мои приложения'],
'تادیات':['Payments','پرداخت‌ها','المدفوعات','Платежи'],
'ډانلوډ':['Download','دانلود','تنزيل','Скачать'],
'اپلیکیشن ونه موندل شو':['No apps found','برنامه‌ای یافت نشد','لا توجد تطبيقات','Ничего не найдено'],
'بیلانس کم دی، ډالر اضافه کړئ':['Low balance, add funds','موجودی کم است','الرصيد غير كافٍ','Недостаточно средств'],
'ولېږل شو، تایید ته انتظار':['Sent, awaiting approval','ارسال شد، در انتظار تأیید','أُرسل، بانتظار الموافقة','Отправлено на проверку'],
'ایمیل ته کوډ ولېږل شو':['Code sent to your email','کد به ایمیل شما ارسال شد','أُرسل الرمز إلى بريدك','Код отправлен на почту']};
const lang=localStorage.getItem('lang')||'ps';
const col={en:0,fa:1,prs:1,ar:2,ru:3}[lang];
const T=s=>{const k=s.trim(),i=k.indexOf(':'),key=W[k]?k:k.slice(0,i);return W[key]&&col!==undefined?s.replace(key,W[key][col]):s};
function tr(n){if(n.nodeType===3){const v=T(n.data);if(v!==n.data)n.data=v}else if(n.nodeType===1&&n.tagName!=='SCRIPT'){if(n.placeholder)n.placeholder=T(n.placeholder);n.childNodes.forEach(tr)}}
document.documentElement.lang=lang;document.documentElement.dir=['en','ru'].includes(lang)?'ltr':'rtl';
tr(document.body);
new MutationObserver(m=>m.forEach(x=>x.addedNodes.forEach(tr))).observe(document.body,{childList:true,subtree:true});
const sel=document.createElement('select');
sel.innerHTML=[['ps','پښتو'],['prs','دری'],['fa','فارسی'],['en','English'],['ar','العربية'],['ru','Русский']].map(l=>`<option value="${l[0]}">${l[1]}</option>`).join('');
sel.value=lang;sel.onchange=()=>{localStorage.setItem('lang',sel.value);location.reload()};
document.body.prepend(sel);
