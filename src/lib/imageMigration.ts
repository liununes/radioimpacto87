import { supabase } from "@/integrations/supabase/client";

const IMAGE_FIELDS = [
  { table: "fotos", column: "imagem" },
  { table: "locutores", column: "foto" },
  { table: "programas", column: "foto" },
  { table: "slides", column: "imagem" },
  { table: "noticias", column: "imagem" },
];

function convertDataUrlToWebP(source: string): Promise<string | null> {
  if (!source.startsWith("data:image/")) return Promise.resolve(null);
  const mime = source.slice(0, source.indexOf(";")).toLowerCase();
  if (mime === "data:image/webp" || mime === "data:image/svg+xml" || mime === "data:image/gif") return Promise.resolve(null);

  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) return resolve(null);
      context.drawImage(image, 0, 0);
      canvas.toBlob(blob => {
        if (!blob || blob.type !== "image/webp") return resolve(null);
        const reader = new FileReader();
        reader.onload = () => resolve(typeof reader.result === "string" ? reader.result : null);
        reader.onerror = () => resolve(null);
        reader.readAsDataURL(blob);
      }, "image/webp", 0.8);
    };
    image.onerror = () => resolve(null);
    image.src = source;
  });
}

export async function migrateLegacyImagesToWebP(onProgress?: (message: string) => void) {
  const totals = { converted: 0, skipped: 0, errors: 0 };
  for (const { table, column } of IMAGE_FIELDS) {
    onProgress?.("Verificando " + table + "...");
    const { data, error } = await supabase.from(table).select("id," + column);
    if (error) { totals.errors++; console.error(error); continue; }
    for (const row of data || []) {
      const value = row[column];
      if (typeof value !== "string" || !value.startsWith("data:image/")) continue;
      if (value.toLowerCase().startsWith("data:image/webp")) { totals.skipped++; continue; }
      const converted = await convertDataUrlToWebP(value);
      if (!converted) { totals.skipped++; continue; }
      const { error: updateError } = await supabase.from(table).update({ [column]: converted }).eq("id", row.id);
      if (updateError) { totals.errors++; console.error(updateError); }
      else totals.converted++;
    }
  }

  for (const key of ["theme", "streaming"]) {
    const { data, error } = await supabase.from("site_config").select("value").eq("key", key).maybeSingle();
    if (error) { totals.errors++; continue; }
    if (!data?.value || typeof data.value !== "object") continue;
    const config = { ...data.value };
    if (typeof config.logo !== "string" || !config.logo.startsWith("data:image/") || config.logo.toLowerCase().startsWith("data:image/webp")) continue;
    const converted = await convertDataUrlToWebP(config.logo);
    if (!converted) { totals.skipped++; continue; }
    config.logo = converted;
    const { error: updateError } = await supabase.from("site_config").update({ value: config }).eq("key", key);
    if (updateError) totals.errors++;
    else totals.converted++;
  }
  return totals;
}
