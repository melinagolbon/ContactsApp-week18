import * as yup from "yup";

const phoneRegex = /^09\d{9}$/;

export const contactSchema = yup.object({
  name: yup
    .string()
    .trim()
    .min(7, "لطفا حداقل 7 کاراکتر وارد کنید.")
    .required("لطفا نام و نام خانوادگی را وارد کنید."),
  email: yup
    .string()
    .trim()
    .email("لطفا ایمیل معتبر وارد کنید.")
    .required("لطفا ایمیل را وارد کنید."),
  job: yup.string().trim().required("لطفا شغل را وارد کنید."),
  phone: yup
    .string()
    .trim()
    .matches(phoneRegex, "لطفا شماره معتبر وارد کنید.")
    .required("لطفا شماره تلفن را وارد کنید."),
});
