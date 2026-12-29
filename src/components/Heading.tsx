import type React from 'react';
import styles from './Heading.module.css';

type HeadingProps = React.PropsWithChildren;

export default function Heading({ children }: HeadingProps) {
  return <h1 className={styles.heading}>{children}</h1>;
}
