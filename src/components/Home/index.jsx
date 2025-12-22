import styles from "./styles.module.scss";
import { Splide, SplideSlide } from "@splidejs/react-splide";
import cityOne from "../../assets/city-1.png";
import cityTwo from "../../assets/city-2.jpg";
import cityThree from "../../assets/city-3.jpg";
import "@splidejs/splide/css";

const Home = () => {
  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>
          Ticketify <span className={styles.accent}></span>
        </h1>
        <div className={styles.carousel}>
          <Splide
            options={{
              rewind: true,
              width: 1000,
            }}
          >
            <SplideSlide>
              <img
                src={cityOne}
                alt="Image 1"
              />
            </SplideSlide>
            <SplideSlide>
              <img
                src={cityTwo}
                alt="Image 2"
              />
            </SplideSlide>
             <SplideSlide>
              <img
                src={cityThree}
                alt="Image 3"
              />
            </SplideSlide>
          </Splide>
        </div>

        <div className={styles.intro}>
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
