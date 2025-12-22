import styles from "./styles.module.scss";
import { getAuthSpotify } from "../../functions/spotify";
import useGetCode from "../../hooks/useGetCode";
import { getTopArtists, getEvents } from "../../functions/api";
import { useState } from "react";

const Events = () => {
  const [authCode] = useGetCode();
  const [topArtists, setTopArtists] = useState([]);
  const [events, setEvents] = useState([]);

  const handleLogin = async () => {
    if (authCode) {
      const artists = await getEvents(authCode);
      setTopArtists(artists);
      console.log("artists: ", artists);

      const events = await getTopArtists(authCode);
      setEvents(events);
      console.log("events: ", events);
    } else {
      console.log("No auth code found");
    }
  };
  handleLogin();

  return (
    <div className={styles.container}>
      <div className={styles.header}>
          {events.length > 1 && (
            <div className={styles.eventsContainer}>
              <div className={styles.title}>Events</div>
              {events.map((event) => (
                <div className={styles.eventCard}>
                  <div>Event: {event.name} </div>
                  <div>Artist: {event._embedded.attractions[0].name}</div>
                  <div>
                    {event.dates.start.localDate} {event.dates.start.localTime}
                  </div>
                  <div>Location: {event._embedded.venues[0].name}</div>
                  <div>Status: {event.dates.status.code}</div>
                  <div>
                    <a href={event.url} target="_blank">
                      Official Website
                    </a>
                  </div>
                </div>
              ))}
            </div>
          )}
          {topArtists.length > 1 && (
            <div className={styles.eventsContainer}>
              <div className={styles.title}>Your Top Artists</div>
              {topArtists.map((artist) => (
                <div className={styles.eventCard}>
                  <div>Name: {artist.name} </div>
                </div>
              ))}
            </div>
          )}
      </div>
      <div className={styles.loginContainer}>
        <div className={styles.formContainer}>
          <div>
            <button className={styles.submit} onClick={() => getAuthSpotify()}>
              Sign in to Spotify
            </button>
            <br />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Events;
