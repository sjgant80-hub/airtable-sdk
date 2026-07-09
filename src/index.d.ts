/**
 * airtable-sdk TypeScript declarations
 */
export interface AirtableOptions {
  apiKey?: string;
  baseURL?: string;
  headers?: Record<string, string>;
}

export class Airtable {
  constructor(options?: AirtableOptions);
  request(path: string, opts?: RequestInit): Promise<any>;
}

export default Airtable;

export const meta: {
  name: string;
  category: string;
  homepage: string;
  docs_url: string;
  endpoints_count: number;
};
