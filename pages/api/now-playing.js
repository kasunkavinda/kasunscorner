import { getNowPlaying } from '../../lib/spotify';

export default async function handler(_, res) {
  try {
    const response = await getNowPlaying();

    // No token, nothing playing (204) or a Spotify error: report "not playing".
    if (!response || response.status === 204 || !response.ok) {
      return res.status(200).json({ isPlaying: false });
    }

    const song = await response.json();

    if (!song.item) {
      return res.status(200).json({ isPlaying: false });
    }

    const isPlaying = song.is_playing;
    const title = song.item.name;
    const artist = song.item.artists.map((_artist) => _artist.name).join(', ');
    const album = song.item.album.name;
    const albumImageUrl = song.item.album.images[0]?.url;
    const songUrl = song.item.external_urls.spotify;

    res.setHeader(
      'Cache-Control',
      'public, s-maxage=60, stale-while-revalidate=30'
    );

    return res.status(200).json({
      album,
      albumImageUrl,
      artist,
      isPlaying,
      songUrl,
      title
    });
  } catch (error) {
    console.error('> /api/now-playing error:', error.message);
    return res.status(200).json({ isPlaying: false });
  }
}
