import styles from "./styles.module.scss";
import spotifyLogo from "../../assets/spotify.svg";
import ticketmasterLogo from "../../assets/ticketmaster.svg";

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>About Us</h1>
        <div className={styles.intro}>
          <div>
            <p>
              This application allows you to keep in touch with your favorite
              musicians so they can perform live on stage.
            </p>
            <p>
              We will connect securely with your Spotify account to retrieve
              information regarding which musicians you enjoy most and listen to
              most often. We then utilize Ticketmaster's event data to locate
              concert events or live performances by the same musician(s) either
              near you or elsewhere.
            </p>
            <p>
              For example, there is no longer a need to switch between
              applications or miss out on an artist's tour announcement;
              everything related to an artist (where/when they are performing,
              when tickets are available) has been compiled into one convenient
              app.
            </p>
            <p>
              Because this application uses your musical tastes to personalize
              the experience, it does not keep your Spotify information or post
              anything directly to your account; instead, it helps you convert
              your favorite songs into actual experiences.{" "}
            </p>
            <p>
              You can now discover concerts that you might not have known
              existed, keep track of upcoming artist tours, and get your tickets
              on time.
            </p>
          </div>
        </div>
                 <div className={styles.logosContainer}>
          <img src={spotifyLogo} />
          <img src={ticketmasterLogo} />
        </div>
      </div>
      <div className={styles.loginContainer}>
        <div className={styles.formContainer}></div>
      </div>
    </div>
  );
};
export default Home;
