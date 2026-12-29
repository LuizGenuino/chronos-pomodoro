import styles from './styles.module.css';

type ButtonProps = React.ComponentProps<'button'> & {
  icon: React.ReactNode;
  color?: 'green' | 'red';
};

export default function Button({
  icon,
  children,
  color = 'green',
  ...props
}: ButtonProps) {
  return (
    <>
      <button className={`${styles.button} ${styles[color]}`} {...props}>
        {icon} {children}
      </button>
    </>
  );
}
