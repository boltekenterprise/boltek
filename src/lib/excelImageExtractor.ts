import JSZip from "jszip";

export interface ExtractedExcelImage {
  blob: Blob;
  ext: string;
  fileName: string;
}

/**
 * Extracts embedded images from an .xlsx workbook and maps them by `${sheetName}::${rowIndex}`
 * where `rowIndex` is the 0-based Excel row index (e.g. 0 = first row, 1 = second row).
 */
export async function extractExcelImages(
  buffer: ArrayBuffer
): Promise<Map<string, ExtractedExcelImage>> {
  const result = new Map<string, ExtractedExcelImage>();
  const zip = await JSZip.loadAsync(buffer);
  const parser = new DOMParser();

  const readXml = async (path: string): Promise<Document | null> => {
    const file = zip.file(path);
    if (!file) return null;
    const text = await file.async("text");
    return parser.parseFromString(text, "application/xml");
  };

  const resolveRelPath = (baseDir: string, target: string): string => {
    if (target.startsWith("/")) return target.slice(1);
    const parts = baseDir ? baseDir.split("/") : [];
    for (const seg of target.split("/")) {
      if (seg === "..") parts.pop();
      else if (seg !== "." && seg !== "") parts.push(seg);
    }
    return parts.join("/");
  };

  const workbookDoc = await readXml("xl/workbook.xml");
  const workbookRelsDoc = await readXml("xl/_rels/workbook.xml.rels");
  if (!workbookDoc || !workbookRelsDoc) return result;

  // Map rId -> worksheet path
  const wbRels = new Map<string, string>();
  Array.from(workbookRelsDoc.getElementsByTagName("Relationship")).forEach((rel) => {
    const id = rel.getAttribute("Id");
    const target = rel.getAttribute("Target");
    if (id && target) {
      wbRels.set(id, resolveRelPath("xl", target));
    }
  });

  // Iterate over sheets
  const sheets = Array.from(workbookDoc.getElementsByTagName("sheet"));
  for (const sheetEl of sheets) {
    const sheetName = sheetEl.getAttribute("name");
    const rId =
      sheetEl.getAttribute("r:id") ||
      sheetEl.getAttributeNS(
        "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
        "id"
      );
    if (!sheetName || !rId) continue;

    const sheetPath = wbRels.get(rId);
    if (!sheetPath) continue;

    const sheetDir = sheetPath.split("/").slice(0, -1).join("/");
    const sheetFile = sheetPath.split("/").pop();
    const sheetRelsPath = `${sheetDir}/_rels/${sheetFile}.rels`;
    const sheetRelsDoc = await readXml(sheetRelsPath);
    if (!sheetRelsDoc) continue;

    // Find drawing relationships on this sheet
    const drawingPaths: string[] = [];
    Array.from(sheetRelsDoc.getElementsByTagName("Relationship")).forEach((rel) => {
      const type = rel.getAttribute("Type") || "";
      const target = rel.getAttribute("Target") || "";
      if (type.endsWith("/drawing") && target) {
        drawingPaths.push(resolveRelPath(sheetDir, target));
      }
    });

    for (const drawingPath of drawingPaths) {
      const drawingDoc = await readXml(drawingPath);
      if (!drawingDoc) continue;

      const drawingDir = drawingPath.split("/").slice(0, -1).join("/");
      const drawingFile = drawingPath.split("/").pop();
      const drawingRelsDoc = await readXml(`${drawingDir}/_rels/${drawingFile}.rels`);
      if (!drawingRelsDoc) continue;

      const mediaRels = new Map<string, string>();
      Array.from(drawingRelsDoc.getElementsByTagName("Relationship")).forEach((rel) => {
        const id = rel.getAttribute("Id");
        const target = rel.getAttribute("Target");
        if (id && target) {
          mediaRels.set(id, resolveRelPath(drawingDir, target));
        }
      });

      const anchors = [
        ...Array.from(drawingDoc.getElementsByTagNameNS("*", "twoCellAnchor")),
        ...Array.from(drawingDoc.getElementsByTagNameNS("*", "oneCellAnchor")),
      ];

      for (const anchor of anchors) {
        const fromEl = anchor.getElementsByTagNameNS("*", "from")[0];
        const rowEl = fromEl?.getElementsByTagNameNS("*", "row")[0];
        const blipEl = anchor.getElementsByTagNameNS("*", "blip")[0];

        if (!rowEl || !blipEl) continue;

        const rowIndex = Number(rowEl.textContent?.trim());
        const embedId =
          blipEl.getAttribute("r:embed") ||
          blipEl.getAttributeNS(
            "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
            "embed"
          );

        if (Number.isNaN(rowIndex) || !embedId) continue;

        const mediaPath = mediaRels.get(embedId);
        if (!mediaPath) continue;

        const mediaFile = zip.file(mediaPath);
        if (!mediaFile) continue;

        const ext = mediaPath.split(".").pop()?.toLowerCase() || "png";
        const mime =
          ext === "jpg" || ext === "jpeg"
            ? "image/jpeg"
            : ext === "webp"
            ? "image/webp"
            : "image/png";

        const uint8 = await mediaFile.async("uint8array");
        const blob = new Blob([uint8.buffer as ArrayBuffer], { type: mime });
        const fileName = mediaPath.split("/").pop() || `image_${rowIndex}.${ext}`;

        // Store first image per (sheetName, rowIndex)
        const key = `${sheetName}::${rowIndex}`;
        if (!result.has(key)) {
          result.set(key, { blob, ext, fileName });
        }
      }
    }
  }

  return result;
}
