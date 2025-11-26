import styles from "./background.module.css"

export function Background() {
    return (
    <div className={styles.environment}>
        <ul className={styles.shapes}>
            <li className={`${styles.small} ${styles.up}`}></li>
            <li className={`${styles.medium} ${styles.up}`}></li>
            <li className={`${styles.small} ${styles.up}`}></li>
            <li className={`${styles.medium} ${styles.up}`}></li>
            <li className={`${styles.large} ${styles.up}`}></li>
            <li className={`${styles.large} ${styles.down}`}></li>
            <li className={`${styles.medium} ${styles.down}`}></li>
            <li className={`${styles.small} ${styles.down}`}></li>
            <li className={`${styles.medium} ${styles.down}`}></li>
            <li className={`${styles.small} ${styles.down}`}></li>
        </ul>
    </div>);
}