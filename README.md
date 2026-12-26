# HelpNear

**Find free help near you — no account, works offline, big readable text.**

HelpNear is a lightweight, offline-first directory of free community services
(food, health, shelter, education, disability support, disaster relief) built
for underserved communities and low-end phones. It was built solo for the
[Code for Humanity](https://code-for-humanity.devpost.com/) hackathon.

## Why

People who most need free services — rural families, people with disabilities,
displaced people, low-income households — often have the weakest connectivity
and the least time to search. HelpNear loads as a tiny static page, keeps
working offline after the first visit (service worker), needs no sign-up, and
offers bigger text, high contrast, and an Indonesian/English toggle.

## Features

- Search + category filters (food, health, shelter, education, disability, disaster)
- Accessibility first: 48px touch targets, large-text mode, high-contrast mode,
  keyboard focus outlines, screen-reader labels, live result count
- Emergency preparedness checklist, saved on-device, printable
- Community workers can add a listing offline; it is stored on the device
  pending verification (no personal data collected, nothing is uploaded)
- Zero dependencies, no tracking, no account, no cost to run

## Run it

Open `index.html` in any browser, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Test

```sh
node test.js   # HelpNear tests: 8/8 PASS
```

## Notes

Example listings are clearly marked "(example)" and must be replaced with
verified local data before real deployment. In an emergency, call your local
emergency number.

## License

MIT
