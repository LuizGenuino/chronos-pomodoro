import Input from '../Input';
import styles from './styles.module.css';

export default function Form() {
  return (
    <form className={styles.form}>
      <div className={styles.formRow}>
        <Input id='task' label='Task:' placeholder='digite algo...' />
      </div>
      <div className={styles.formRow}>
        <p>Lorem ipsum dolor sit amet.</p>
      </div>
      <div className={styles.formRow}>
        <p>Ciclos</p>
        <p>0 0 0 0</p>
      </div>
      <div className={styles.formRow}>
        <button>Enviar</button>
      </div>
    </form>
  );
}
