import { test, describe } from 'vite-plus/test';
import * as U from '../src/index';
import Commas from './assets/commas.json';
import CotecJson from './assets/conlinguistics-wiki-list-cotec.json';

describe('the function `isDeepStrictEqual` judges type correctly...', () => {
  test('distinguish null from object', (ctx) => {
    const obj1 = {};
    const obj2 = null;
    const equality = U.isDeepStrictEqual(obj1, obj2);
    // console.log(euality);
    ctx.expect(equality).toBe(false);
  });

  test('each NaN are the same', (ctx) => {
    const obj1 = NaN;
    const obj2 = NaN;
    const equality = U.isDeepStrictEqual(obj1, obj2);
    // console.log(euality);
    ctx.expect(equality).toBe(true);
  });

  test('sample data', async (ctx) => {
    const obj1 = Commas;
    const obj2 = structuredClone(obj1);

    const equality = U.isDeepStrictEqual(obj1, obj2);
    // console.log(equality);
    ctx.expect(equality).toBe(true);
  });

  test('sample data 2', async (ctx) => {
    const obj1 = CotecJson;
    const obj2 = structuredClone(obj1);

    const equality = U.isDeepStrictEqual(obj1, obj2);
    // console.log(equality);
    ctx.expect(equality).toBe(true);
  });
});

describe('check toStringTag', () => {
  const getStringTag = (o: unknown) => Object.prototype.toString.call(o);
  test('Rational', (ctx) => {
    ctx.expect(getStringTag(U.Rational.prototype)).toBe('[object Rational]');
  });

  test('PCGMinimal', (ctx) => {
    ctx.expect(getStringTag(U.PCGMinimal.prototype)).toBe('[object PCGMinimal]');
  });

  test('XoshiroMinimal', (ctx) => {
    ctx.expect(getStringTag(U.XoshiroMinimal.prototype)).toBe('[object XoshiroMinimal]');
  });

  test('NamedError', (ctx) => {
    ctx.expect(getStringTag(U.NamedError.prototype)).toBe('[object NamedError]');
  });

  test('AsyncWorker', (ctx) => {
    ctx.expect(getStringTag(U.AsyncWorker.prototype)).toBe('[object AsyncWorker]');
  });
});

describe('bailliePSW works well', () => {
  test('Cunningham chain', (ctx) => {
    const chain = [79910197721667870187016101n];
    for (let i = 0; i < 18; i++) {
      const prev = chain.at(-1);
      if (prev == null) throw TypeError('!');
      const next = prev * 2n - 1n;
      chain.push(next);
    }

    const bool = chain.every((p) => U.bailliePSW(p));

    ctx.expect(bool).toBe(true);
  });
});

test(`Fermat's little theorem`, (ctx) => {
  const bits = 256;
  const a = U.getRandBIByBitLength(bits - 1, true);
  const p = U.getRandPrimeByBitLength(bits, true);

  const r = U.modPow(a, p - 1n, p);
  ctx.expect(r).toBe(1n);
});

describe('NamedError', () => {
  const e = new U.NamedError('HttpError', '404 Not Found', {
    cause: { status: 404 },
  });

  test('stringify', (ctx) => {
    const str = JSON.stringify(e);
    ctx.expect(str).includes('HttpError');
  });

  test('name', (ctx) => {
    ctx.expect(e.errName).toBe('HttpError');
  });

  test('cause', (ctx) => {
    ctx.expect(e.cause).toStrictEqual({ status: 404 });
  });

  test('message', (ctx) => {
    ctx.expect(e.message).toBe('404 Not Found');
  });
});
