# Viora 3 — local music player

## IMPORTANT if your library looks empty or songs will not play
Do not clear Chrome site data. Put this version at the SAME place or address as before and open it.
It reads songs one by one, so one damaged entry no longer hides the others.
If it reports unreadable songs, add those audio files again.

## Update your current copy
Copy ALL files in this folder over the old ones (index.html, sw.js, manifest.webmanifest, icons).
Then open it the same way as before. Go to Settings > Save a backup file.

## Install it as an app (removes Chrome's top bar)
Chrome only installs apps served from https:// or http://localhost. A file opened directly, or an address
like http://192.168.x.x, cannot be installed.
- Free option: GitHub Pages. Create a repository, upload the files in this folder, turn on
  Settings > Pages > Deploy from a branch. Open the https address on your phone.
  Only the app is uploaded. Your songs stay on your phone.
- Or a local server on the phone at http://localhost. Always use the same port.
Then: Chrome menu (three dots) > Add to Home screen > Install.
For full screen (also hides the phone's status bar): Viora > Settings > Full screen.

## Moving to a new address
Every address has its own library. So:
1. In the OLD copy: Settings > Save a backup file.
2. Open the NEW address (install it), add your audio files (select them all at once).
3. In the new copy: Settings > Restore from a backup.

## Adding songs
Title, artist, album, year, genre and cover are read from the file. If a file has none, the name is used
("Artist - Title.mp3" works best). Adding one file shows the details to check; adding several asks nothing.
Edit any time from the three-dot menu.

## Keeping songs safe
- Keep your audio files on the phone or elsewhere. A backup file does not contain the audio.
- Save a new backup after big changes.
- Settings shows whether Chrome has protected the app's storage from automatic cleanup.
- Clearing Chrome site data or uninstalling with "clear data" removes the library.

## Features
Playlists and Liked Songs, collage covers, swipe right to queue, three-dot menu, search with recent searches,
full-screen player with cover swipe, sleep timer, resume, settings.

## Adding options to the three-dot menu
In index.html, find SONG_MENU and add one entry: a label, an icon and what it should do.
