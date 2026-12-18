import styles from "./ContactForm.module.css";
import { inputs } from "../../constants/form";
import FormInput from "../form/FormInput";

function ContactForm({
  isEditing,
  register,
  errors,
  onSubmit,
  closeFormHandler,
}) {
  return (
    <div className={styles.overlay}>
      <form className={styles.modal} onSubmit={onSubmit} noValidate>
        {inputs.map(({ name, type, text }) => (
          <FormInput
            key={name}
            name={name}
            type={type}
            placeholder={text}
            register={register}
            error={errors[name]}
          />
        ))}
        <div className={styles.formButton}>
          <button type="submit">{isEditing ? "تایید" : "افزودن"}</button>
          <button type="button" onClick={closeFormHandler}>
            انصراف
          </button>
        </div>
      </form>
    </div>
  );
}
export default ContactForm;
