import { fromBase64 } from './base64';

interface EncodeTable {
  readonly 6: readonly string[];
  readonly 14: readonly string[];
}

interface DecodeTable {
  readonly 6: Readonly<Record<string, number>>;
  readonly 14: Readonly<Record<string, number>>;
}

export type BitLength = keyof EncodeTable;

let tables: readonly [EncodeTable, DecodeTable] | undefined;

const decodeBase64 = (base64: string) => {
  const bin = fromBase64(base64);
  const ranges = new Uint16Array(bin.buffer);

  return [...Array(ranges.length / 2)].flatMap((_, i) => {
    const start = ranges.at(2 * i);
    const end = ranges.at(2 * i + 1);
    if (start == null || end == null) {
      throw TypeError('unexpected');
    }
    const r = [...Array(end - start + 1)].map((_, i) => start + i);
    return r.map((n) => String.fromCharCode(n));
  });
};

const genTable = () => {
  const ranges6Bit = 'uk75Tg';
  const ranges14Bit: string =
    'ak6ETq9OuU6KTz5RUlFkUWlRalF6UYFRi1GVUaJRqlHHUd9R7FH0UU9SmlLOUvhSDVMUUydTN1M8U0BTWVNbU3dTgVOYU7VTvlPHU9NT4lNgVNZW81YeV5lX6lj6WAFZC1kUWR5ZJllLWXJZpVlPW2pbf1u+W/dbB1wOXBtcIVwsXDdcRlxtXIFc2l0IXnFen17zXvde/V4JXwpfIF9PX1RfYF9kX3JffF/CXxlgB2IRYjViPmJKYqpiLmUxZTNlPGWGZYtllmWXZaNlqmW4Zbll32XiZeRlaGbvZvdmB2cRZydnwWcfazFrYWtua3hrgmuya7NrymvQa9Nr12vaa99rDmwibDNsXm1qcNJwKXIycjVyPXI+ckRyRnJKclhycXKrcuFyg3PMc9t03XTldOd0F3UZdR51IHUndVN1inWMdZF1sXV1dnd2fHaSdq12r3a+dtZ27XYxd9p33Hfhd+N38ncueDl5PHm3ebl5vXnceXN6g3rKesx6+Ho6e3J8gnz3fBJ9nn5Cf1B/d3+Jf5d/vH++fwCABYALgCOAMoA3gH6AgYCIgIqA4oHkgemB9IH7gQWCC4IUghqCHIIegjSCbYJwgnGCc4J3gjaDTIZOhmqGhYY/iEGIS4hOiGKIZoh9iYGJiomMicCJ04n/iQKKn4s4jEWMR4xUjFeMd4x5jJyMnowcjWWNb415jbKNtI2qjqyOyY7LjmWPnI+vj7GPtI/Cj5CQkpBIkUqRxZHHkcuRzZHQkdORhJR4lX+VgZXnlR6WtZa3lriWupbnlumWUJdSl12XX5dhl2OXaJdql8qXzJfll+6X8pf0lwCYAph0mKmYzZjcmN2Y4ZhimZeZmJmamauZrZlrmqma15rZmt6a4JokmyabLpsvmzGbMps7mz2bWZtbm3uc5ZwennWefp5/nqSepZ66nruewp7DnsyezZ7QntGe+J75nvye/Z4Nnw6fEp8Tnx+fIJ86nzufSZ9Kn0+fUp9+n42fmJ+cn56foJ+vn7Kfs5+8n8Wfz5/vnw';

  const e6bit = decodeBase64(ranges6Bit);
  const e14bit = decodeBase64(ranges14Bit);

  const eta: EncodeTable = {
    6: e6bit,
    14: e14bit,
  };

  const d6bit = Object.fromEntries(e6bit.map((s, i) => [s, i] as const));
  const d14bit = Object.fromEntries(e14bit.map((s, i) => [s, i] as const));

  const dta: DecodeTable = {
    6: d6bit,
    14: d14bit,
  };

  Object.setPrototypeOf(d6bit, null);
  Object.setPrototypeOf(d14bit, null);
  Object.setPrototypeOf(eta, null);
  Object.setPrototypeOf(dta, null);

  return [eta, dta] as const;
};

export const getETable = (): EncodeTable => {
  tables ??= genTable();
  return tables[0];
};

export const getDTable = (): DecodeTable => {
  tables ??= genTable();
  return tables[1];
};
