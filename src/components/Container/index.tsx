import styles from './styles.module.css';

type ContainerProps = React.PropsWithChildren;

export default function Container({ children }: ContainerProps) {
  return (
    <div className={styles.container}>
      <div className={styles.content}>{children}</div>
    </div>
  );
}
