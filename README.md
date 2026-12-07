# AI Prompt Template Tester

Preview AI prompt templates with input variables and report missing or unused values.

## Quick start

Open the GitHub Pages demo from the repository link, or serve the folder locally:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. Paste input or open a UTF-8 file of up to 5 MiB. Select **Render prompt** to get a downloadable result. **Try example** loads a sample.

## Input and behavior

Use placeholders such as {{ topic }} and enter variable values in a JSON object. Unused values appear in the status message. The tool renders the prompt locally without calling a language model.

All processing runs in your browser. The tool does not send input data to an API.

## Development

Run `node --test` from the project folder with Node.js 22 or later. See `tool.mjs` for the processing logic and `browser.mjs` for the browser interface.

## License

MIT. See [LICENSE](LICENSE).
