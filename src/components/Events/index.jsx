import styles from "./styles.module.scss";
import { getAuthSpotify } from "../../functions/spotify";
import useGetCode from "../../hooks/useGetCode";
import { getTopArtists, getEvents } from "../../functions/api";
import { useState } from "react";

const Events = () => {
  const [authCode] = useGetCode();
  const [topArtists, setTopArtists] = useState([]);
  const [events, setEvents] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async () => {
    if (authCode) {
      setIsLoading(true);
      const events = await getEvents(authCode);
      setEvents(events);
      console.log("Events: ", events);

      const artists = await getTopArtists(authCode);
      setTopArtists(artists);
      console.log("Artists: ", artists);
      setIsLoading(false);
    } else {
      console.log("No auth code found");
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      {events.length < 1 && topArtists.length < 1 && <h1>Instructions</h1>}
      <div className={styles.header}>
        {events.length < 1 && topArtists.length < 1 && (
          <div className={styles.instructionsContainer}>
            <p>
              Our app uses your Spotify most liked artists to find the most
              recent ticketmaster events. We do not store any personal data.
            </p>
            <div className={styles.listContainer}>
              <ol>
                <li>Click the Sign in button to sign in to Spotify. </li>
                <li>
                  Click the Get Events button to get event data from our API
                </li>
              </ol>
            </div>
          </div>
        )}
        {events.length > 1 && (
          <div className={styles.eventsContainer}>
            <div className={styles.title}>Events</div>
            {events.map((event) => (
              <div className={styles.eventCard}>
                <div>Event: {event?.name} </div>
                <div>Artist: {event?._embedded?.attractions[0].name}</div>
                <div>
                  {event?.dates?.start?.localDate}{" "}
                  {event?.dates?.start?.localTime}
                </div>
                <div>Location: {event?._embedded?.venues[0].name}</div>
                <div>Status: {event?.dates?.status?.code}</div>
                <div>
                  <a href={event?.url} target="_blank">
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
                <div className={styles.artistRow}>
                  <img src={artist?.images[0].url}></img>
                  <div>{artist?.name} </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      <div className={styles.loginContainer}>
        <div className={styles.formContainer}>
          <div>
            {isLoading && (
              <button className={styles.submit}>
                <div className={styles.loader}></div>
              </button>
            )}
            {!isLoading && authCode && (
              <button className={styles.submit} onClick={() => handleLogin()}>
                Click to Get Events Now!
              </button>
            )}
            {!isLoading && !authCode && (
              <button
                className={styles.submit}
                onClick={() => getAuthSpotify()}
              >
                Sign in to Spotify
              </button>
            )}

            <br />
          </div>
        </div>
      </div>
    </div>
  );
};
export default Events;
