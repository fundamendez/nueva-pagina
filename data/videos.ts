export type VideoSource = "drive" | "youtube";

export type VideoItem = {
  title: string;
  source: VideoSource;
  fileId?: string; // Google Drive file ID.
  youtubeId?: string; // YouTube video ID.
};

export type ExternalLinkItem = {
  title: string;
  url: string;
};

/**
 * ============================================================
 * HOW TO ADD A NEW VIDEO
 * ============================================================
 *
 * 1) GOOGLE DRIVE VIDEO
 * ----------------------
 * Use source: "drive"
 *
 * From a Google Drive link like:
 * https://drive.google.com/file/d/1ABCxyz1234567890/view?usp=sharing
 *
 * The fileId is the part between:
 *      /d/        and        /view
 *
 * In this example:
 *      fileId = "1ABCxyz1234567890"
 *
 * Example:
 * {
 *   title: "Clase del 01-12-2025",
 *   source: "drive",
 *   fileId: "1ABCxyz1234567890"
 * }
 *
 *
 * 2) YOUTUBE VIDEO
 * -----------------
 * Use source: "youtube"
 *
 * From a YouTube link like:
 * https://www.youtube.com/watch?v=oUR75_o6eXw
 *
 * The youtubeId is the value after:
 *      v=
 *
 * In this example:
 *      youtubeId = "oUR75_o6eXw"
 *
 * If the link has extra parameters:
 * https://www.youtube.com/watch?v=oUR75_o6eXw&list=XXXXX
 *
 * You ONLY copy the value after v=
 *      youtubeId = "oUR75_o6eXw"
 *
 * Example:
 * {
 *   title: "Nuevo tutorial",
 *   source: "youtube",
 *   youtubeId: "oUR75_o6eXw"
 * }
 *
 * ============================================================
 */

// This section is where the recorded classes are uploaded.
export const CLASES: VideoItem[] = [
  // { title: "Clase del 19-08-2025", source: "drive", fileId: "1M7jPCvLj-j7ynN2vYHU5LmthMdw6c2ic" },
  // {
  //   title: "Clase del 07-04-2026",
  //   source: "drive",
  //   fileId: "1LpcBkyiyiwYi0m4C0n2XSTnMb_U8b77n",
  // },
  // {
  //   title: "Clase del 14-04-2026",
  //   source: "drive",
  //   fileId: "1sxcuyQTjKu3_h32PmBuHKb2gdUMoTSN_",
  // },
  // {
  //   title: "Clase teórica semana 10",
  //   source: "drive",
  //   fileId: "1p4UhHTl3_2LW1GnxjuWXwfZcl0DthWIi",
  // },
  // {
  //   title: "Clase del 19-05-2026",
  //   source: "drive",
  //   fileId: "1viHhMePytEJRfuG0Kgtwcgxmj41EmzES",
  // },
  // {
  //   title: "Clase del 04-06-2026",
  //   source: "drive",
  //   fileId: "1P-7v8ynY_iyKFqxd07STx6C3ifZr48HF",
  // },
  // {
  //   title: "Clase del 09-06-2026",
  //   source: "drive",
  //   fileId: "1J5vGgliPC6SGgslv4jq76Sgvdy1fs98I",
  // },
  // {
  //   title: "Clase del 11-06-2026",
  //   source: "drive",
  //   fileId: "1GY1Xik2ybdcUcptVl5ljEk7NKnXtqTYe",
  // },
  // {
  //   title: "Clase del 16-06-2026",
  //   source: "drive",
  //   fileId: "16X6oOd9CJPt326R2QrDofMqskyPmx1mk",
  // }
  { title: "Clase del 08-09-2026", source: "drive", fileId: "1yWxpL78GGgbQi41Kx6FAZwhvYR9RuIW6" },
  { title: "Clase del 06-10-2026", source: "drive", fileId: "1obwW4_VeSI2A4qsuCBKpxoVNrjxhqt6k" },
  { title: "Clase del 27-10-2026", source: "drive", fileId: "1jK4rNbmurqSaCzvqZDFaImxk0t4W5Jfo" },
  { title: "Clase del 03-11-2026", source: "drive", fileId: "15ct6XADNOrhQ1HYi1tZ5iJy2khU1x4Ka" },
  { title: "Clase del 05-11-2026", source: "drive", fileId: "1ieyd5U7V1KxEtkQcB-iR9HZwAvWpfjf5" },
  { title: "Clase de consultas (repaso 1er recu 2do parcial)", source: "drive", fileId: "1cvYLxL0BI4oUCYjJz9yBktq3NyatMptF" },
];

// This section is where the tutorials are uploaded.
export const TUTORIALES: VideoItem[] = [
  {
    title: "Instalación de Virtual Machine (Versión nueva)",
    source: "drive",
    fileId: "1ndhlBqWaWp8iBexmX_ASnW80i4hNzvlf",
  },
  {
    title: "Instalación de Virtual Machine (Versión antigua)",
    source: "youtube",
    youtubeId: "oUR75_o6eXw",
  },
  {
    title: "Primeros pasos en Linux",
    source: "youtube",
    youtubeId: "dPs_cimCYmQ",
  },
  {
    title: "Debugger en Vscode",
    source: "youtube",
    youtubeId: "q0v6no9dTg4",
  },
  {
    title: "Secuencias de escape ANSI (colores en consola)",
    source: "youtube",
    youtubeId: "BvubeR2OjfE",
  },
  {
    title: "Emojis y ASCII Art en consola",
    source: "youtube",
    youtubeId: "OPR3LcCHP7Q",
  }
];

export const TUTORIALES_LINKS: ExternalLinkItem[] = [
  {
    title: "Playlist sobre GDB",
    url: "https://www.youtube.com/playlist?list=PLvAMDfAtrhEcMcO70omayGFnjV9peBcFN",
  },
];

export const OCULTOS: VideoItem[] = [
  {
    title: "Presentación TP1",
    source: "drive",
    fileId: "1vaw9eb355_TikRNImC6Vop-K21QgFE1P",
  },
];

export function buildEmbedUrl(v: VideoItem): string {
  if (v.source === "drive")
    return `https://drive.google.com/file/d/${v.fileId}/preview`;
  return `https://www.youtube.com/embed/${v.youtubeId}`;
}

export function buildOpenUrl(v: VideoItem): string {
  if (v.source === "drive")
    return `https://drive.google.com/file/d/${v.fileId}/view`;
  return `https://www.youtube.com/watch?v=${v.youtubeId}`;
}

export function buildDownloadUrl(v: VideoItem): string | null {
  if (v.source !== "drive") return null;
  return `https://drive.google.com/uc?export=download&id=${v.fileId}`;
}
