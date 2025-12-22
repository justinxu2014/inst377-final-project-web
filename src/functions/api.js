export const getEvents = async (authCode) => {
  const codeVerifier = localStorage.getItem("code_verifier");

  if (codeVerifier) {
    const url = new URL(
      `${import.meta.env.VITE_API_URL}/ticketmaster/events?auth_code=${authCode}&code_verifier=${codeVerifier}`,
    );
    const response = await fetch(url);
    return await response.json();
  } else {
    return { error: "Code verifier not found" };
  }
};
export const getTopArtists = async (authCode) => {
  const codeVerifier = localStorage.getItem("code_verifier");

  if (codeVerifier) {
    const url = new URL(
      `${import.meta.env.VITE_API_URL}/spotify/topArtists?auth_code=${authCode}&code_verifier=${codeVerifier}`,
    );
    const response = await fetch(url);
    return await response.json();
  } else {
    return { error: "Code verifier not found" };
  }
};
