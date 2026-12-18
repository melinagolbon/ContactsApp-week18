import styles from "./FormInput.module.css";

function FormInput({ name, register, error, type = "text", placeholder, ...rest }) {
  return (
    <div className={styles.field}>
      <input
        type={type}
        placeholder={placeholder}
        aria-invalid={error ? "true" : "false"}
        className={error ? styles.invalid : undefined}
        {...register(name)}
        {...rest}
      />
      {error && (
        <p className={styles.error} role="alert">
          {error.message}
        </p>
      )}
    </div>
  );
}

export default FormInput;
