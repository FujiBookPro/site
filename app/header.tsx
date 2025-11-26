import Image from "next/image";
import styles from "./header.module.css";

export function Header() {
    return (
        <header className={styles.header}>
            <h1>Charlie's Awesome Website</h1>
            <div className={styles.bar}>
                <a href="/">Home</a>
                <a href="/about">About</a>
                <a href="/projects">Projects</a>
                <a href="/thoughts">Thoughts</a>
                <img src="/globe.svg" alt="file"/>
            </div>
        </header>
    );
}