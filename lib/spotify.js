import querystring from "querystring";
import axios from "axios";

const client_id = process.env.SPOTIFY_CLIENT_ID;
const client_secret = process.env.SPOTIFY_CLIENT_SECRET;
const refresh_token = process.env.SPOTIFY_REFRESH_TOKEN;

const basic = Buffer.from(`${client_id}:${client_secret}`).toString("base64");
const NOW_PLAYING_ENDPOINT = `https://api.spotify.com/v1/me/player/currently-playing`;
const TOP_TRACKS_ENDPOINT = `https://api.spotify.com/v1/me/top/tracks`;
const TOKEN_ENDPOINT = `https://accounts.spotify.com/api/token`;

const getAccessToken = async () => {
  try {
    const response = await axios.request({
      url: TOKEN_ENDPOINT,
      method: "POST",
      headers: {
        Authorization: `Basic ${basic}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      data: querystring.stringify({
        grant_type: "refresh_token",
        refresh_token,
      }),
    });

    return response.data;
  } catch (error) {
    // Log only Spotify's reply (e.g. "invalid_grant: Refresh token revoked").
    // Never log the whole error: it contains the request, including the
    // client secret (Authorization header) and the refresh token.
    const { error: code, error_description } = error.response?.data || {};
    console.error(
      "> Spotify getAccessToken failed:",
      error.response?.status ?? error.code ?? "network error",
      code ? `${code}: ${error_description}` : error.message
    );
    return null;
  }
};

// Returns null when no access token could be obtained.
export const getNowPlaying = async () => {
  const token = await getAccessToken();
  if (!token?.access_token) return null;
  const { access_token } = token;

  return fetch(NOW_PLAYING_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  });
};

// Returns null when no access token could be obtained.
export const getTopTracks = async () => {
  const token = await getAccessToken();
  if (!token?.access_token) return null;
  const { access_token } = token;

  return fetch(TOP_TRACKS_ENDPOINT, {
    headers: {
      Authorization: `Bearer ${access_token}`,
    },
  });
};
