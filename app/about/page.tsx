import styles from "./about.module.css"

export default function About() {
  return (
    <>
      <h1>About Me</h1>
      <p>
        My first name is Charlie. I won't tell you my last name.
      </p>
      <p>
        I'm currently a student in computer engineering. My favorite
        programming language is C, but my most used languages are C++ and
        Python. It should be obvious that I have very limited experience
        with web development.
      </p>
      <p>
        I enjoy listening to and making music; my favorite bands right now
        are Covet, toe, and Japanese Breakfast. I occasionally hike. I was
        Time Magazine's Person of the Year in 2006*.
      </p>
      <h1>Contact Me</h1>
      <p>
        While you may attempt to contact me through my socials, I currently
        do not have an email set up to recieve messages from random people. I
        may post one in the future.
      </p>

      <p className={styles.footnote}>* Joke stolen from qntm.</p>
    </>
  );
}
