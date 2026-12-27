# SAT Word Drill

A single-page vocabulary trainer for 322 SAT words. Every word comes with its part of speech, a short definition and an example sentence.

## Run it

Open `netlify-site/index.html` in a browser. It is one self-contained file and works offline, so it can be deployed to any static host as is.

## Edit the word list

Words live in `words.txt`, one per line:

```
word|part of speech|definition|example sentence with the *word* in asterisks
```

Then rebuild:

```bash
node build.js
```

`build.js` checks the list (no duplicates, every example marks its word), injects it into `app.src.html`, and writes `app.html` and `test.html`.
