import { describe, it, expect } from "vitest";
import { Cache } from "./pokecache.js";


describe("Cache", () => {

  it("should store and retrieve values", () => {

    const cache = new Cache(1000);

    cache.add("test-key", "test-value");

    const result = cache.get<string>("test-key");

    expect(result).toBe("test-value");

    cache.stopReapLoop();
  });

it("should remove expired entries", async () => {

  const cache = new Cache(50);

  cache.add("old-key", "old-value");

  await new Promise(resolve =>
    setTimeout(resolve, 150)
  );

  expect(
    cache.get<string>("old-key")
  ).toBeUndefined();


  cache.stopReapLoop();

});

});
