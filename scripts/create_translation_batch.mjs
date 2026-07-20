import fs from "fs";
import path from "path";
import Papa from "papaparse";

const MASTER_TSV = path.join(process.cwd(), "public/decks/study_mate_kurose_merged.tsv");
const OVERLAY_TSV = path.join(process.cwd(), "public/decks/translations/kurose_he_overlay.tsv");
const BATCH_DIR = path.join(process.cwd(), "public/decks/translations/work_batches");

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
  if (!fs.existsSync(BATCH_DIR)) {
    fs.mkdirSync(BATCH_DIR, { recursive: true });
  }

  const overlayCards = readTsv(OVERLAY_TSV);
  const masterCards = readTsv(MASTER_TSV);

  const masterMap = new Map();
  for (const master of masterCards) {
    if (master.CardID) masterMap.set(master.CardID, master);
  }

  // Find next 20 'todo' cards
  const BATCH_SIZE = 20;
  const todoCards = overlayCards.filter((c) => c.Status === "todo").slice(0, BATCH_SIZE);

  if (todoCards.length === 0) {
    console.log("No more 'todo' cards to translate! You're done!");
    return;
  }

  // Generate batch rows
  const batchRows = todoCards.map((overlay) => {
    const master = masterMap.get(overlay.CardID) || {};
    return {
      CardID: overlay.CardID,
      Front_en: master.Front || "",
      Back_en: master.Back || "",
      Options_en: master.Options || "",
      Front_he_draft: "",
      Back_he_draft: "",
      Options_he_draft: "",
      Notes: overlay.Notes || "",
    };
  });

  // Determine next batch number
  const existingBatches = fs
    .readdirSync(BATCH_DIR)
    .filter((f) => f.startsWith("batch_") && f.endsWith(".tsv"));
  const nextNumber = existingBatches.length + 1;
  const batchFilename = `batch_${String(nextNumber).padStart(3, "0")}.tsv`;
  const batchPath = path.join(BATCH_DIR, batchFilename);

  const fields = [
    "CardID",
    "Front_en",
    "Back_en",
    "Options_en",
    "Front_he_draft",
    "Back_he_draft",
    "Options_he_draft",
    "Notes",
  ];
  writeTsv(batchPath, batchRows, fields);

  console.log(`\n✅ Generated batch file with ${todoCards.length} cards: ${batchPath}`);
  console.log(
    `\nTo translate this batch, you can copy-paste the TSV contents to an AI along with this prompt:\n`,
  );

  console.log(`==========================================`);
  console.log(`Translate the following Kurose & Ross computer networking flashcards from English to Hebrew.

Rules:
1. Preserve the exact CardID.
2. Do not change the order of answer options.
3. Do not change numeric answers such as "1, 3", "True", "False", "ACK 120", or formulas.
4. Preserve protocol names exactly: TCP, UDP, HTTP, DNS, IP, ACK, NAK, RTT, CDN, BGP, OSPF.
5. Use the glossary exactly. If a term appears in the glossary, use the approved Hebrew translation.
6. Keep English terms in parentheses when the glossary says keep_en.
7. Do not invent missing answers.
8. If the English Back is TODO, translate only the question/options and keep Back_he as TODO.
9. Preserve technical meaning even if the Hebrew is slightly less natural.
10. Output only TSV rows with these columns:
CardID | Front_he_draft | Back_he_draft | Options_he_draft | Notes

Glossary:`);

  const glossaryPath = path.join(process.cwd(), "public/decks/translations/glossary_he.tsv");
  if (fs.existsSync(glossaryPath)) {
    console.log(fs.readFileSync(glossaryPath, "utf-8"));
  } else {
    console.log("[Glossary File Not Found]");
  }

  console.log(`\nCards:`);
  console.log(fs.readFileSync(batchPath, "utf-8"));
  console.log(`==========================================`);

  console.log(`\nWhen finished:`);
  console.log(`1. Review the AI's output.`);
  console.log(
    `2. Copy the translated Front, Back, and Options into 'kurose_he_overlay.tsv' for these CardIDs.`,
  );
  console.log(`3. Change their Status to 'reviewed'.`);
  console.log(`4. Run 'npm run build:he' to compile the changes!`);
}

main();
