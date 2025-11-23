import Image from "next/image";
import styles from "./header.module.css";

export function Header() {
    return (
        <header className={styles.header}>
            <h1>Charlie's Awesome Website</h1>
            <div className={styles.bar}>
                <a>Home</a>
                <a>About</a>
                <a>Projects</a>
                <a>Thoughts</a>
                <img src="/globe.svg" alt="file"/>
            </div>
        </header>
    );
}