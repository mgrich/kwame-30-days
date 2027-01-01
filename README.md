# 30 Days with Chef Kwame Onwuachi: iPad mini Setup Guide

## What's in this folder
| File | Purpose |
|---|---|
| `index.html` | The whole app: the calendar, the player, uploading and settings |
| `sw.js` | Lets the app open with no internet once it has loaded |
| `manifest.webmanifest`, `icons/` | The Home Screen icon and full-screen app mode |

## Step 1: Put the folder on a website (one time only)
Safari on iPad can't run an app straight from the Files app, so the folder has to be hosted at an `https://` address.
It's only the empty app frame, so no videos are uploaded online. Any free static host works:

- **GitHub Pages:** create a repository, upload these files, then go to Settings → Pages → Deploy from branch `main`.
- **Netlify Drop** (app.netlify.com/drop) or **Cloudflare Pages:** drag this folder onto the page.

Keep the files together exactly as they are, with `icons/` as a subfolder.

## Step 2: Install it on the iPad mini
1. Open the web address in **Safari** on the iPad. Don't use Private Browsing.
2. Tap **Share** (the square with an up arrow) → **Add to Home Screen** → **Add**.
3. From now on, **always open the "30 Days" icon on the Home Screen**.
   > The Home Screen app keeps its own separate storage. Content uploaded in a regular Safari tab won't appear in the Home Screen app, so do all your uploading from the Home Screen app.

## Step 3: Upload your content
1. Tap the **lock icon** in the top-right corner. The first time, you'll create a 4-digit PIN.
2. You're now in **Admin mode** (the gold bar). Tap any day.
3. Tap **Choose…** and pick a video or audio file from **Photos** or **Files**.
4. Add a **Title**, choose the **Restaurant / topic** tag, and type the **Caption**. Then tap **Save**.
5. Tap **Settings** to:
   - rename the four restaurant tags
   - change the title and subtitle
   - set an optional **start date**, which highlights "Today" on the calendar.
6. Tap **Done & Lock** when you're finished. Admin mode also locks itself after 15 minutes without use.

**Supported files:** video in MP4, MOV or M4V (H.264 or HEVC); audio in MP3, M4A, AAC or WAV.
**Size tip:** 1080p H.264 at about 5–8 Mbps works well. A total of 30 videos at 100–300 MB each is fine on most iPads.
Settings → *Storage on this iPad* shows how much space is used and how much is left.

## Step 4: Viewing
- Tap any day that has content to play it. Video plays inline and can go full screen; audio shows a spinning record.
- **Previous day** and **Next day** move between days that have content. Empty days show "Coming soon."
- To keep viewers inside the app, use the iPad's **Guided Access**: Settings → Accessibility → Guided Access, then triple-click the top button while the app is open.

## Important to know
- **Content is stored only on this iPad.** Keep your original files as a backup.
- **Deleting the Home Screen icon deletes all uploaded content.** So does clearing Safari's website data.
- **Forgot the PIN?** Delete the Home Screen icon, add it again, and re-upload your content.
- **Updating the app:** replace `index.html` on your host, and change `kwame30-v1` in `sw.js` to `kwame30-v2`. Your uploaded content stays in place.

---

# Sharing the calendar privately (viewer page)

`viewer/` is a separate, sign-in-only version of the calendar for people who don't have the iPad.
Videos, audio, titles and captions live in a **private Google Drive folder**. The viewer page has no content of its own.
Only Google accounts that the folder is shared with **and** that are listed as test users can open it.

1. **On the iPad:** go to Admin → Settings → **Export for sharing**. Save `calendar.json`, all the thumbnails, and each day's file.
2. **Google Drive:** create a folder, upload everything into it, and share it (Viewer) with the person's Google email.
3. **Google Cloud (one time):** create a project, enable the **Google Drive API**, set up the Google Auth Platform
   (External, Testing, add both of you as test users, scope `.../auth/drive.readonly`), and create an OAuth
   **Web application** client with the authorized JavaScript origin `https://mgrich.github.io`.
4. Put the **Client ID** and **folder ID** in `viewer/config.js`.
5. Send the link: `https://mgrich.github.io/kwame-30-days/viewer/`

**After editing content on the iPad:** export again and replace `calendar.json` in the Drive folder.
Also replace a day's file if you changed its video or audio, keeping the "Day 01 …" naming.

## Tags and thumbnails
- **Tags:** in Admin → Settings → Tags, rename, add (up to 12), remove or recolor the items in the "Restaurant / topic" menu. Tap a circle to change its color.
- **Thumbnails:** when editing a day, use **Choose photo…** for your own image (works for audio days too), **Use video frame** to pick a frame automatically, or **Remove**.
  Settings → **Refresh video thumbnails** re-picks a clear, non-black frame for every video day that doesn't have your own photo.

## Moving or backing up the calendar
- **Back up / move:** Admin → Settings → **Export / back up** → **Send everything at once**. AirDrop the files to another device, or save them to Files or iCloud Drive.
- **Restore on another device:** open the 30 Days app there → Admin → Settings → **Import**, then select `calendar.json` together with all the "Day …" files.
- **Updates to the app never erase your content.** Content is stored on each device separately from the app's code.
