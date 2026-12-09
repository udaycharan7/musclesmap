# Workout Muscle Map: Android app (PWA)

This folder is a complete installable web app. It works offline after the first visit:
the 3D library, fonts and icons are all inside the folder.

## 1. Put it online (one time, free)

The app needs to be served over https once, so the phone can install it.

**Option A: GitHub Pages (stays online permanently)**
1. Sign in at github.com and create a new **public** repository, e.g. `muscle-map`.
2. Click **Add file → Upload files** and drag in *everything inside this folder*
   . Commit.
3. Go to **Settings → Pages**. Under "Build and deployment" pick **Deploy from a branch**,
   branch **main**, folder **/ (root)**, and save.
4. After a minute your app is at `https://YOUR-USERNAME.github.io/muscle-map/`.

**Option B: Netlify Drop (fastest)**
1. Go to app.netlify.com/drop and drag this whole folder onto the page.
2. Sign up for a free account when asked, so the site isn't deleted.
3. You get a link like `https://something.netlify.app`.

## 2. Install it on your Android phone

1. Open your link in **Chrome** on the phone.
2. Tap the red **Install app** button at the top of the page.
   (If it doesn't show, use Chrome's **⋮ menu → Install app** or **Add to home screen → Install**.)
3. The **Muscle Map** icon appears in your app drawer. It opens full-screen and works offline.

## 3. Optional: real APK / Play Store

1. Go to pwabuilder.com and paste your link.
2. Choose **Package for stores → Android** and download the package.
3. Install the APK on your phone (allow "Install unknown apps" for your file manager),
   or upload the AAB file to Google Play Console to publish.

## Updating the app later

Replace the changed files on GitHub/Netlify, then open `sw.js` and change
`muscle-map-v1` to `muscle-map-v2` (and so on). Installed phones pick up the
new version the next time the app opens with internet.

## Files

| File | What it is |
|---|---|
| index.html | The app |
| manifest.webmanifest | App name, icon and colours for Android |
| sw.js | Offline cache |
| three.min.js, OrbitControls.js | 3D library (three.js r147) |
| *.woff2 | Inter and Literata fonts |
| icon-*.png, apple-touch-icon.png | App icons |
