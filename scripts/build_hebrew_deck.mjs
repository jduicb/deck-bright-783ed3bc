import fs from "fs";
import path from "path";
import Papa from "papaparse";

const MASTER_TSV = path.join(process.cwd(), "public/decks/study_mate_kurose_merged_v8.tsv");
const OVERLAY_TSV = path.join(process.cwd(), "public/decks/translations/kurose_he_overlay.tsv");
const OUTPUT_TSV = path.join(
  process.cwd(),
  "public/decks/study_mate_kurose_merged_he_clean_with_exams_v8.tsv",
);

function readTsv(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  const parsed = Papa.parse(content, {
    header: true,
    delimiter: "\t",
    skipEmptyLines: true,
  });
  if (parsed.errors.length) {
    console.error(`Errors parsing ${filePath}:`, parsed.errors);
  }
  return parsed.data;
}

function writeTsv(filePath, data, fields) {
  const tsv = Papa.unparse(data, {
    header: true,
    delimiter: "\t",
    columns: fields,
  });
  fs.writeFileSync(filePath, tsv, "utf-8");
}

function main() {
  console.log("Loading master deck...");
  const masterCards = readTsv(MASTER_TSV);

  console.log("Loading translation overlay...");
  const overlayCards = readTsv(OVERLAY_TSV);

  console.log("Loading current production deck (to preserve exams)...");
  let currentProductionCards = [];
  try {
    currentProductionCards = readTsv(OUTPUT_TSV);
  } catch (err) {
    console.warn("Could not read current production TSV, it might not exist yet.");
  }

  // Validation: Check for duplicates in master and overlay
  const masterIds = new Set();
  for (const row of masterCards) {
    if (!row.CardID) continue;
    if (masterIds.has(row.CardID)) {
      console.error(`Validation Error: Duplicate CardID in master TSV: ${row.CardID}`);
      process.exit(1);
    }
    masterIds.add(row.CardID);
  }

  const overlayMap = new Map();
  for (const row of overlayCards) {
    if (!row.CardID) continue;
    if (overlayMap.has(row.CardID)) {
      console.error(`Validation Error: Duplicate CardID in overlay TSV: ${row.CardID}`);
      process.exit(1);
    }
    overlayMap.set(row.CardID, row);
  }

  // Validation: Every master ID has overlay
  for (const id of masterIds) {
    if (!overlayMap.has(id)) {
      console.error(`Validation Error: Master CardID missing from overlay TSV: ${id}`);
      process.exit(1);
    }
  }

  // Validation: Every overlay ID exists in master
  for (const [id] of overlayMap) {
    if (!masterIds.has(id)) {
      console.error(`Validation Error: Overlay CardID missing from master TSV: ${id}`);
      process.exit(1);
    }
  }

  console.log("Merging translations...");
  const mergedCards = [];
  let translatedCount = 0;

  for (const master of masterCards) {
    const overlay = overlayMap.get(master.CardID);
    const merged = { ...master };

    if (
      overlay &&
      ["draft", "reviewed", "locked"].includes(overlay.Status) &&
      overlay.Front_he &&
      overlay.Front_he.trim()
    ) {
      merged.Front = overlay.Front_he.trim();
      if (overlay.Back_he && overlay.Back_he.trim()) merged.Back = overlay.Back_he.trim();

      if (overlay.Options_he && overlay.Options_he.trim()) {
        const engOptions = (master.Options || "").split("|").filter((x) => x.trim() !== "");
        const heOptions = overlay.Options_he.split("|").filter((x) => x.trim() !== "");

        if (engOptions.length > 0 && heOptions.length !== engOptions.length) {
          console.warn(
            `Validation Warning: CardID ${master.CardID} has ${heOptions.length} translated options but master has ${engOptions.length} options. (AI formatting fix)`,
          );
        }
        merged.Options = overlay.Options_he.trim();
      }

      mergedCards.push(merged);
      translatedCount++;
    }
  }

  // Append preserved cards (exams, practice, misc)
  let preservedCount = 0;
  for (const existing of currentProductionCards) {
    if (existing.CardID && !masterIds.has(existing.CardID)) {
      mergedCards.push(existing);
      preservedCount++;
    }
  }

  if (mergedCards.length < currentProductionCards.length) {
    console.error(
      `Validation Error: Output deck has fewer cards (${mergedCards.length}) than current production deck (${currentProductionCards.length}). Aborting to prevent data loss.`,
    );
    process.exit(1);
  }

  console.log(`Successfully merged ${translatedCount} translated cards.`);
  console.log(`Preserved ${preservedCount} additional cards (exams, practice, etc).`);
  console.log("Writing output TSV to a temporary file...");

  const tempOutput = OUTPUT_TSV + ".tmp";
  const fields = ["CardID", "Front", "Back", "Tags", "Images", "Options", "Source"];
  writeTsv(tempOutput, mergedCards, fields);

  // Atomic overwrite
  fs.renameSync(tempOutput, OUTPUT_TSV);
  console.log("Done! Created:", OUTPUT_TSV);
}

main();
