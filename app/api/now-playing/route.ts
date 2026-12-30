import { NextResponse } from 'next/server';
import handleSpotifyOauthToken from '~/actions/handleSpotifyOauthToken';

export const dynamic = 'force-dynamic';

const NO_STORE_HEADERS = { 'Cache-Control': 'no-store' };

export async function GET() {
  try {
    const tokenData = await handleSpotifyOauthToken();
    if (!tokenData?.access_token) {
      return NextResponse.json({ isPlaying: false }, { headers: NO_STORE_HEADERS });
    }
    const { access_token: token } = tokenData;
    const res = await fetch(
      'https://api.spotify.com/v1/me/player/currently-playing?additional_types=episode',
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        cache: 'no-store',
      },
    );

    if (res.status === 204 || res.status >= 400) {
      return NextResponse.json({ isPlaying: false }, { headers: NO_STORE_HEADERS });
    }

    const song = await res.json();

    if (!song || !song.item) {
      return NextResponse.json({ isPlaying: false }, { headers: NO_STORE_HEADERS });
    }

    const isPlaying = Boolean(song.is_playing);
    const type = song.currently_playing_type;
    const progressMs =
      typeof song.progress_ms === 'number' ? song.progress_ms : 0;
    const durationMs =
      typeof song.item.duration_ms === 'number' ? song.item.duration_ms : 0;

    let title = '';
    let artist = '';
    let album = '';
    let albumImageUrl = '';
    let songUrl = '';

    if (type === 'track') {
      title = song.item.name ?? '';
      artist = (song.item.artists ?? [])
        .map((_artist: { name?: string }) => _artist.name)
        .filter(Boolean)
        .join(', ');
      album = song.item.album?.name ?? '';
      albumImageUrl = song.item.album?.images?.[0]?.url ?? '';
      songUrl = song.item.external_urls?.spotify ?? '';
    } else if (type === 'episode') {
      title = song.item.name ?? '';
      artist = song.item.show?.name ?? '';
      album = song.item.show?.name ?? '';
      albumImageUrl =
        song.item.images?.[0]?.url ?? song.item.show?.images?.[0]?.url ?? '';
      songUrl = song.item.external_urls?.spotify ?? '';
    }

    return NextResponse.json(
      {
        isPlaying,
        title,
        artist,
        album,
        songUrl,
        albumImageUrl,
        type,
        progressMs,
        durationMs,
      },
      { headers: NO_STORE_HEADERS },
    );
  } catch {
    return NextResponse.json(
      { isPlaying: false },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
