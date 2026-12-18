# 📇 Contacts App | مدیریت مخاطبین

اپلیکیشن مدیریت مخاطبین با React که اطلاعات را در **localStorage** نگه می‌دارد و با رفرش صفحه از بین نمی‌رود.

## ✨ قابلیت‌ها

- افزودن، ویرایش و حذف مخاطب
- حذف گروهی با حالت انتخاب (Select mode) و مودال تأیید حذف
- جستجوی زنده بر اساس نام و ایمیل
- اعتبارسنجی فرم با پیام خطای فارسی زیر هر فیلد
- ماندگاری داده‌ها در `localStorage`
- رابط راست‌به‌چپ با فونت IRANYekan

## 🧰 تکنولوژی‌ها

| ابزار | کاربرد |
| --- | --- |
| React 19 + Vite | ساخت رابط کاربری و سرور توسعه |
| Context API + `useReducer` | مدیریت state به سبک Flux |
| React Hook Form | مدیریت فرم |
| Yup + `@hookform/resolvers` | ساخت Schema اعتبارسنجی |
| uuid | ساخت شناسه یکتا برای مخاطب‌ها |
| react-icons | آیکون‌ها |

## 🚀 اجرا

```bash
npm install
npm run dev      
npm run build    
npm run lint     
```

## 🏗️ معماری

State برنامه یک‌جا در یک reducer نگه‌داری می‌شود و تغییرها فقط با `dispatch(action)` انجام می‌شوند (جریان یک‌طرفه Flux):

```
Component ──dispatch(action)──▶ reducer ──new state──▶ Context ──▶ Components
                                   │
                                   └─ useEffect ──▶ localStorage
```

```
src/
├── context/
│   ├── contactsReducer.js     # state اولیه، action ها و reducer
│   ├── contactsContext.js     # Context های state و dispatch
│   └── ContactsProvider.jsx   # Provider + ذخیره در localStorage + محو شدن پیام
├── hooks/useContacts.js       # useContactsState / useContactsDispatch
├── validation/contactSchema.js# Schema ی Yup
├── constants/form.js          # تنظیم فیلدها و مخاطب خالی
└── components/
    ├── form/FormInput.jsx     # فیلد reusable مخصوص React Hook Form
    ├── Header/                # جستجو، دکمه‌ها، فرم افزودن/ویرایش
    └── content/               # لیست، آیتم، انتخاب و مودال حذف
```

### فرم‌ها
- `FormInput` فقط `name`، `register` و `error` می‌گیرد و در هر فرمی قابل استفاده است.
- فیلدهای فرم از آرایه‌ی `inputs` در `constants/form.js` ساخته می‌شوند؛ افزودن فیلد جدید یعنی یک آیتم در آرایه و یک قانون در Schema.
- فرم فقط هنگام نمایش mount می‌شود، پس برای افزودن/ویرایش `defaultValues` همیشه تازه است.

## ✅ قوانین اعتبارسنجی

| فیلد | قانون |
| --- | --- |
| نام و نام خانوادگی | حداقل ۷ کاراکتر |
| ایمیل | فرمت معتبر |
| شغل | الزامی |
| تلفن همراه | با `09` شروع شود و ۱۱ رقم باشد |

## 🔭 توسعه‌های بعدی

- اتصال به API ساختگی با json-server (کافی است `initState` و `saveContacts` جایگزین شوند)
- مرتب‌سازی و صفحه‌بندی لیست
