## PPY Finance Dashboard

Next.js 15 + Tailwind CSS dashboard replicating the shared WealthElite UI. Includes mock API data, responsive charts, dark mode, and one-click PDF export of the dashboard area. Capacitor setup is included to package the same app for Android/iOS.

### Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

### Features
- Top navigation with the same menu items and brand color
- Summary cards for AUM and SIP with MoM indicators
- Time range filters (3/7/10/30 days) fetching mock data
- Stat cards row
- Charts: Clients bubble, SIP Business (bar+line), Monthly MIS (multi-line)
- Dark mode toggle
- PDF export button (captures dashboard content area)

### PDF Export
Click the PDF button in the top bar. A file named `dashboard.pdf` will download containing the current dashboard view.

### API
Mock data is served from `GET /api/dashboard?range=3d|7d|10d|30d`.

### Capacitor (Android/iOS)
1. Install Capacitor CLI globally: `npm i -g @capacitor/cli`
2. Add platforms:
```bash
npm run build
npx cap init ppy-finance-dashboard com.ppy.finance
npx cap add android
npx cap add ios
npx cap copy
```
3. Open native IDEs:
```bash
npx cap open android
npx cap open ios
```
Run the apps from Android Studio or Xcode. The web assets come from the `out`/`.next` build; re-run `npm run build && npx cap copy` after changes.
