/**
 * airtable-sdk · sovereign wrapper for Airtable
 * DB/Spreadsheet
 *
 * Auto-generated from target docs · 2026-07-09
 * generic HTTP client
 *
 * Docs (upstream): https://airtable.com/developers/web/api/introduction
 * Homepage: https://airtable.com
 */

export class Airtable {
  constructor({ apiKey, baseURL = 'https://airtable.com', headers = {} } = {}) {
    this.apiKey = apiKey;
    this.baseURL = baseURL;
    this.headers = {
      
      
      ...headers
    };
  }

  /** Not yet implemented — this API's OpenAPI spec was not machine-parseable. Use fetch() directly against https://airtable.com/developers/web/api/introduction. */
  async request(path, opts = {}) {
    const res = await fetch(this.baseURL + path, { ...opts, headers: { ...this.headers, ...opts.headers } });
    if (!res.ok) throw new Error('airtable ' + res.status);
    return res.json();
  }
}

export default Airtable;

// Metadata
export const meta = {
  "name": "Airtable",
  "category": "DB/Spreadsheet",
  "homepage": "https://airtable.com",
  "docs_url": "https://airtable.com/developers/web/api/introduction",
  "endpoints_count": 0
};
