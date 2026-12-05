import assert from "node:assert/strict"
import test from "node:test"
import { learningModules } from "../data/modules"
import { moduleTier, resourceTier, PDF_OFFERS, WRITTEN_LESSONS_OPEN } from "../lib/offer"
import { moduleWordCount, readMinutes, timingLabel } from "../lib/read-time"
import { resourceLibrary } from "../data/siteContent"
import { ALL_UPDATES } from "../data/updates"

test("written lessons and guides are open; only the download packs stay paid", () => {
  assert.equal(WRITTEN_LESSONS_OPEN, true)
  for (const id of Object.keys(learningModules)) assert.equal(moduleTier(id), "free", id)
  for (const r of resourceLibrary) assert.equal(resourceTier(r.id), "free", r.id)
  assert.ok(PDF_OFFERS.some((p) => p.tier === "download_pack"), "paid packs still exist")
})

test("every lesson is at least a five-minute read by word count", () => {
  const thin = Object.values(learningModules)
    .map((m) => ({ id: m.id, words: moduleWordCount(m) }))
    .filter((m) => m.words < 1000)
  assert.deepEqual(thin, [])
})

test("listed read time matches the real length", () => {
  const mod = learningModules["pricing"]
  assert.equal(readMinutes(mod), Math.round(moduleWordCount(mod) / 200))
  assert.match(timingLabel(mod), /^\d+ min read/)
  assert.match(
    timingLabel({ sections: [{ title: "t", duration: "1", content: "word ".repeat(1000) }], estimatedTime: "45 min" }),
    /^5 min read · 45 min hands-on$/,
  )
})

test("ExifTool and Metagoofil are published and listed in What's New", () => {
  for (const id of ["exiftool-file-metadata", "metagoofil-public-documents"]) {
    assert.ok(learningModules[id], id)
    assert.ok(ALL_UPDATES.some((u) => u.href === `/modules/${id}`), id)
  }
})
