import styles from './styles.module.css';

type InputProps = React.ComponentProps<'input'> & {
  label?: string;
  id: string;
};

export default function Input({ label, id, ...props }: InputProps) {
  return (
    <>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input type='text' id={id} className={styles.input} {...props} />
    </>
  );
}
