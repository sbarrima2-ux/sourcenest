[![SourceNest](cover.svg)](https://sbarrima2-ux.github.io/sourcenest/)

# SourceNest

Find lines that match your question and compare up to three passages with line numbers.

**[Open demo ↗](https://sbarrima2-ux.github.io/sourcenest/)** · [Sponsor this project](https://github.com/sbarrima2-ux/sourcenest/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20SourceNest.%20Please%20reply%20here.) · [Report a problem](https://github.com/sbarrima2-ux/sourcenest/issues/new)

## Try it

Question first, then one passage per line. Edit the built-in example, then select **Find evidence**.

```text
How long is the trial?
The studio plan includes five seats.
The free trial lasts 14 days.
Invoices arrive on the first Monday.
```

Copy or download the result. Share copies the demo URL without your input. Processing runs entirely in your browser.

## How it works

All keywords must appear on one line. “How long” also requires a duration such as 14 days. Compare up to three quotes and verify the meaning yourself.



## Develop

Open `index.html` directly or serve the directory with `python3 -m http.server 8080`. The browser and tests share the same `analyze(input)` function in [engine.js](engine.js). Run `node test.js` with Node 22 or newer. No package installation or API key needed.

## Support

[Start a sponsorship conversation](https://github.com/sbarrima2-ux/sourcenest/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20SourceNest.%20Please%20reply%20here.) to help fund more test cases and accessibility improvements. Issues are public. Keep payment and contact details private.

## More tools

[PromptVeil](https://sbarrima2-ux.github.io/promptveil/) · [RowMint](https://sbarrima2-ux.github.io/rowmint/) · [Gatecheck](https://sbarrima2-ux.github.io/gatecheck/) · [Pairloom](https://sbarrima2-ux.github.io/pairloom/)
