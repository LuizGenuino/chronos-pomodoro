import { PlayCircleIcon } from 'lucide-react';
import Button from '../Button';
import Cycles from '../Cycles';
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
        <Cycles />
      </div>
      <div className={styles.formRow}>
        <Button icon={<PlayCircleIcon />} color='green' />
      </div>
    </form>
  );
}
