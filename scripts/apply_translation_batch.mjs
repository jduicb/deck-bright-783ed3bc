import fs from "fs";
import path from "path";
import Papa from "papaparse";

const MASTER_TSV = path.join(process.cwd(), "public/decks/study_mate_kurose_merged.tsv");
const OVERLAY_TSV = path.join(process.cwd(), "public/decks/translations/kurose_he_overlay.tsv");

function readTsv(filePath) {
  const content = fs.readFileSync(filePath, "utf-8");
  return Papa.parse(content, {
    header: true,
    delimiter: "\t",
    skipEmptyLines: true,
  }).data;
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
  const args = process.argv.slice(2);
  const force = args.includes("--force");
  const batchFile = args.find((a) => !a.startsWith("--"));

  if (!batchFile) {
    console.error("Usage: node scripts/apply_translation_batch.mjs <path-to-batch-tsv> [--force]");
    process.exit(1);
  }

  const batchPath = path.resolve(process.cwd(), batchFile);
  if (!fs.existsSync(batchPath)) {
    console.error(`Error: Batch file not found at ${batchPath}`);
    process.exit(1);
  }

  console.log("Loading master, overlay, and batch files...");
  const masterCards = readTsv(MASTER_TSV);
  const overlayCards = readTsv(OVERLAY_TSV);
  const batchCards = readTsv(batchPath);

  const masterMap = new Map();
  for (const row of masterCards) {
    if (row.CardID) masterMap.set(row.CardID, row);
  }

  const overlayMap = new Map();
  for (const row of overlayCards) {
    if (row.CardID) overlayMap.set(row.CardID, row);
  }

  let updated = 0;
  let skipped = 0;
  const warnings = [];
  const errors = [];

  const seenBatchIds = new Set();

  for (const batchRow of batchCards) {
    const id = batchRow.CardID;
    if (!id) continue;

    if (seenBatchIds.has(id)) {
      errors.push(`Duplicate CardID in batch: ${id}`);
      continue;
    }
    seenBatchIds.add(id);

    if (!overlayMap.has(id)) {
      errors.push(`CardID from batch does not exist in overlay: ${id}`);
      continue;
    }

    const overlayRow = overlayMap.get(id);
    const masterRow = masterMap.get(id) || {};

    if (overlayRow.Status === "locked" && !force) {
      warnings.push(`Skipping ${id} - Status is 'locked'. Use --force to override.`);
      skipped++;
      continue;
    }

    if (!batchRow.Front_he || !batchRow.Front_he.trim()) {
      warnings.push(`Front_he is empty for ${id}.`);
    }

    if (batchRow.Options_he && batchRow.Options_he.trim()) {
      const engOptions = (masterRow.Options || "").split("|").filter((x) => x.trim() !== "");
      const heOptions = batchRow.Options_he.split("|").filter((x) => x.trim() !== "");
      if (engOptions.length > 0 && heOptions.length !== engOptions.length) {
        warnings.push(
          `CardID ${id} has ${heOptions.length} translated options, but English master has ${engOptions.length}. (AI might have fixed broken formatting)`,
        );
      }
    }

    // If there are errors so far for this row, we don't update it in memory yet (though we abort write anyway if errors > 0)

    // Apply updates
    overlayRow.Front_he = batchRow.Front_he || batchRow.Front_he_draft || "";
    overlayRow.Back_he = batchRow.Back_he || batchRow.Back_he_draft || "";
    overlayRow.Options_he = batchRow.Options_he || batchRow.Options_he_draft || "";
    overlayRow.Notes = batchRow.Notes || overlayRow.Notes || "";
    overlayRow.Status = "draft";

    updated++;
  }

  console.log("\n--- Summary ---");
  console.log(`Updated rows: ${updated}`);
  console.log(`Skipped rows: ${skipped}`);

  if (warnings.length > 0) {
    console.log("\nWarnings:");
    warnings.forEach((w) => console.log(` - ${w}`));
  }

  if (errors.length > 0) {
    console.error("\nValidation Errors:");
    errors.forEach((e) => console.error(` ❌ ${e}`));
    console.error(
      "\nWrite aborted due to validation errors. Please fix the batch file and try again.",
    );
    process.exit(1);
  }

  if (updated > 0 || skipped > 0) {
    const fields = ["CardID", "Front_he", "Back_he", "Options_he", "Status", "Notes"];
    writeTsv(OVERLAY_TSV, overlayCards, fields);
    console.log(`\n✅ Successfully saved updates to ${OVERLAY_TSV}`);
  } else {
    console.log("\nNo rows were updated.");
  }
}

main();
