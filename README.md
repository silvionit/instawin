# InstaWin

A free Instagram giveaway picker that runs entirely in the browser.

- Set the entry rules: follows the account, liked the post, commented, friends tagged per comment.
- Count each person once, or one entry per comment.
- Draw any number of winners, plus backups, and leave out chosen accounts.
- Watch a live slot-machine style draw, then download it as an MP4 for an Instagram post (4:5), story (9:16) or square (1:1).

Live at https://instawin.atroesx.com/

## How entries are collected

Instagram doesn't let other websites read likes or followers. The **InstaWin collector** bookmarklet (on `app.html`) runs on the post's page on instagram.com, in the browser of the logged-in account owner. It reads the comments, likers and follow status, then the user pastes the results into InstaWin. Nothing is sent to any server.

## Files

| File | What it is |
| --- | --- |
| `index.html` | Landing page |
| `app.html` | The giveaway tool and the collector script |
| `assets/mp4-muxer.js` | [mp4-muxer](https://github.com/Vanilagy/mp4-muxer) 5.2.1, MIT licence (see `assets/mp4-muxer.LICENSE`) |
| `assets/fonts/` | Archivo by Omnibus-Type, SIL Open Font License 1.1 |
| `.htaccess` | Apache settings for the host |

It's a static site with no build step. Upload the files to any web host.

Not affiliated with, endorsed by or connected to Instagram or Meta.
