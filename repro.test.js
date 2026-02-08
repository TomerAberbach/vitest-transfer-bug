import { test } from "vitest";

test('Buffer.buffer.transfer()', () => {
  Buffer.from([1, 2, 3]).buffer.transfer();
});
