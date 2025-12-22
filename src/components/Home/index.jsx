import styles from "./styles.module.scss";

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.intro}>
          <div className={styles.title}>Ticketfy</div>
          <div>
            Finding relevent events doesn't need to be difficult! Look for
            events your most liked spotify artists automatically!
          </div>
        </div>
      </div>
    </div>
  );
};
export default Home;
