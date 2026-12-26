[![SourceNest](cover.svg)](https://sbarrima2-ux.github.io/sourcenest/)

# SourceNest

Search by meaning and keywords, retry weak matches and check the answer against the source text.

**[Open demo ↗](https://sbarrima2-ux.github.io/sourcenest/)** · [Sponsor this project](https://github.com/sbarrima2-ux/sourcenest/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20SourceNest.%20Please%20reply%20here.) · [Report a problem](https://github.com/sbarrima2-ux/sourcenest/issues/new)

**[▶ Watch SourceNest in 60 seconds](https://sbarrima2-ux.github.io/sourcenest/media/overview.mp4)** · [Download MP4](https://github.com/sbarrima2-ux/sourcenest/raw/refs/heads/main/media/overview.mp4)

[![Play the narrated one-minute SourceNest walkthrough](media/overview.jpg)](https://sbarrima2-ux.github.io/sourcenest/media/overview.mp4)

## Hybrid retrieval

Enter up to 20 single-line passages. Normalized MiniLM embeddings provide 65% of the ranking score and saturated BM25 contributes 35%. Qwen extracts a candidate from the top three passages above a similarity threshold. The verifier requires a whole, contiguous quote and checks duration units for duration questions. A failed search triggers a keyword rewrite before refusal. If both model attempts fail, a single high-similarity sentence explicitly giving the subject and duration can supply a labeled direct quote. The trace shows source lines and scores. A matching quote can still be incomplete or misleading.

**MiniLM + Qwen2.5 · first download ≈ 550 MB**. Model files load from Hugging Face and runtime files from jsDelivr. Inference runs here. Use a desktop browser with enough free memory.

Select **Search with AI** to run the example. Try another loads a second case.

## Quick mode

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

Serve this directory with `python3 -m http.server 8080`. The browser and tests share the same `analyze(input)` function in [engine.js](engine.js). Run `node test.js` and `node ai.test.mjs` with Node 22 or newer. No package installation or API key needed.

## Support

[Start a sponsorship conversation](https://github.com/sbarrima2-ux/sourcenest/issues/new?title=Sponsorship%20inquiry&body=I%20would%20like%20to%20support%20SourceNest.%20Please%20reply%20here.) to help fund more test cases and accessibility improvements. Issues are public. Keep payment and contact details private.

## More tools

[PromptVeil](https://sbarrima2-ux.github.io/promptveil/) · [RowMint](https://sbarrima2-ux.github.io/rowmint/) · [Gatecheck](https://sbarrima2-ux.github.io/gatecheck/) · [Pairloom](https://sbarrima2-ux.github.io/pairloom/)

### Model sources

[Qwen2.5 0.5B Instruct](https://huggingface.co/onnx-community/Qwen2.5-0.5B-Instruct) via [Transformers.js](https://huggingface.co/docs/transformers.js) and [MiniLM](https://huggingface.co/Xenova/all-MiniLM-L6-v2). Revisions are pinned in runtime.mjs. Model outputs can be wrong. Test with non-sensitive examples first.

### Run locally with Node 22

Use the same model and validation pipeline outside the browser. The first run downloads and caches the model files.

```sh
npm install --no-save --ignore-scripts @huggingface/transformers@3.8.1
node cli.mjs sample.txt
```

Replace sample.txt with your input path or pipe UTF-8 text into the command.
