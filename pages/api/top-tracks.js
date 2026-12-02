import { getTopTracks } from "../../lib/spotify";

export default async (_, res) => {
  try {
    const response = await getTopTracks();

    // Spotify unavailable (bad token, API error): show an empty list
    // instead of crashing. Not cached, so it recovers once Spotify works.
    if (!response || !response.ok) {
      if (response) {
        console.error("> Spotify top tracks failed:", response.status);
      }
      return res.status(200).json({ tracks: [] });
    }

    const { items = [] } = await response.json();

    const tracks = items.slice(0, 4).map((track) => ({
      artist: track.artists.map((_artist) => _artist.name).join(", "),
      songUrl: track.external_urls.spotify,
      title: track.name,
      album: track.album.name,
      albumImage: track.album.images[0]?.url,
    }));
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=86400, stale-while-revalidate=43200"
    );

    return res.status(200).json({ tracks });
  } catch (error) {
    console.error("> /api/top-tracks error:", error.message);
    return res.status(200).json({ tracks: [] });
  }
};
