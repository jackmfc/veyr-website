# Veyr Group — website

Static single-page site. No build step: `public/` is the whole thing.

Served by GitHub Pages from the `public/` folder on `main`, at
**veyrgroup.com.au**. The `public/CNAME` file is what tells Pages the custom
domain; deleting it reverts the site to the `github.io` address.

## Local preview

```bash
python3 -m http.server 8010 --directory public
```

## What is not in here

The brief form downloads a text file to the visitor's own machine. It does not
send email, submit an enquiry or store anything. Until a real destination is
wired up, a visitor who fills it in has a file and nowhere to send it.

There are no contact details on the page — no email, phone or ABN.

The three architectural photographs load from images.unsplash.com and are
labelled illustrative. They are not Veyr projects.
