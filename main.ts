import fs from "node:fs";
import path, { dirname } from "node:path";
import { exit } from "node:process";
import { fileURLToPath } from "node:url";
import { parseArgs, ParseArgsOptionsConfig } from "node:util";
import { ReadEraLibrary } from "./library-interface";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const template = `
## Bookmarks

{{bookmarks}}

## Citations

{{citations}}
`;

function formatBookmarks(value: ReadEraLibrary["docs"][number]["bookmarks"]) {
  return value
    .map((bookmark) => ({
      content: bookmark.note_body,
      page: bookmark.note_page,
    }))
    .map(
      (bookmark) =>
        `- ${bookmark.content.replaceAll("\n", " ")} | Page ${bookmark.page}`
    )
    .join("\n");
}

function formatCitations(value: ReadEraLibrary["docs"][number]["citations"]) {
  return value
    .map((citation) => ({
      content: citation.note_body,
      page: citation.note_page,
    }))
    .map(
      (citation) =>
        `> ${citation.content.replaceAll("\n", " ")} | Page ${citation.page}`
    )
    .join("\n\n");
}

function main() {
  const library = fs.readFileSync(path.join(__dirname, "library.json"), {
    encoding: "utf8",
  });

  const libraryParsed: ReadEraLibrary = JSON.parse(library);

  const options = {
    "document-name": {
      type: "string",
      short: "n",
    },
  } satisfies ParseArgsOptionsConfig;

  const { values } = parseArgs({
    args: process.argv,
    options,
    allowPositionals: true,
  });

  if (!values["document-name"] && typeof values["document-name"] !== "string") {
    console.error(
      "[ERROR] No argument for searching document by name specified. Did you forget to use -n?"
    );
    exit(1);
  }

  const documentNameFilter = values["document-name"];

  const document = libraryParsed.docs.find((doc) =>
    new RegExp(documentNameFilter, "i").test(doc.data.doc_file_name_title)
  );

  if (!document) {
    console.error(
      `[ERROR] Specified document not found. Document name searched: "${documentNameFilter}"`
    );
    exit(1);
  }

  console.log(`[LOG] Found document: ${document.data.doc_file_name_title}`);

  const bookmarks = formatBookmarks(document.bookmarks);

  const citations = formatCitations(document.citations);

  try {
    const markdownFilesPath = path.join(__dirname, "markdowns");

    fs.mkdirSync(markdownFilesPath, { recursive: true });

    const fileName = `${document.data.doc_file_name_title}.md`;

    fs.writeFileSync(
      path.join(markdownFilesPath, fileName),
      template
        .replace("{{bookmarks}}", bookmarks)
        .replace("{{citations}}", citations)
    );
  } catch (error) {
    console.error(error);
  }
}

main();
