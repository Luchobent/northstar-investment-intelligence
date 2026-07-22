import test from "node:test";
import assert from "node:assert/strict";
import { paginate, parseBoundedLimit, parseOffsetCursor } from "../lib/api/pagination.ts";
test("API limits are bounded and invalid inputs fail closed",()=>{assert.equal(parseBoundedLimit("500"),50);assert.equal(parseBoundedLimit("0"),null);assert.equal(parseBoundedLimit("abc"),null);assert.equal(parseOffsetCursor("-1"),null);});
test("cursor pagination never duplicates a boundary item",()=>{const items=[1,2,3,4,5];const first=paginate(items,0,2);const second=paginate(items,Number(first.nextCursor),2);assert.deepEqual(first.data,[1,2]);assert.deepEqual(second.data,[3,4]);assert.equal(second.nextCursor,"4");});
