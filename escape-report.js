
"use strict";

window.POWER_ESCAPE_REPORT = (() => {
  const width = 1190;
  const height = 1684;

  function reportImage(run, info, groupTitle, roomTitle, levels) {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext("2d");
    const fill = (color, x, y, w, h) => {
      context.fillStyle = color;
      context.fillRect(x, y, w, h);
    };
    const text = (value, x, y, size, color = "#172941", bold = false, maxWidth = 1026) => {
      context.fillStyle = color;
      context.font = `${bold ? "700" : "400"} ${size}px "Segoe UI", Arial, sans-serif`;
      context.fillText(String(value), x, y, Math.min(maxWidth, width - 82 - x));
    };
    const title = info.status === "En curs" ? "Informe de progrés" : "Informe final";
    const date = new Intl.DateTimeFormat("ca-ES", { dateStyle: "medium", timeStyle: "short" }).format(new Date());
    const good = info.status === "Assolit";
    const active = info.status === "En curs";
    const statusColor = good ? "#005a45" : active ? "#17498d" : "#913628";
    const label = good ? "Assolit" : active ? "En curs" : "No assolit";

    fill("#ffffff", 0, 0, width, height);
    fill("#162e51", 0, 0, width, 284);
    fill("#55d7ba", 0, 274, width, 10);
    text("POTÈNCIES I ARRELS · 2n D’ESO · GRUP A", 82, 88, 25, "#b1f2e5", true);
    text(title, 82, 166, 60, "#ffffff", true);
    text(roomTitle, 82, 226, 37, "#eef5ff");

    text("ALUMNE/A", 82, 348, 24, "#466079", true);
    text(run.name, 82, 398, 41, "#172941", true);
    text(groupTitle, 82, 452, 30);
    text(date, 82, 498, 27, "#466079");

    fill("#f0f5fb", 82, 554, 1026, 263);
    fill(statusColor, 82, 554, 10, 263);
    text(label, 114, 625, 42, statusColor, true);
    text(info.correct + " de " + info.total + " encerts · " + info.percent + " %", 114, 693, 39, "#172941", true);
    text("Per assolir-lo cal un 80 % · " + Math.ceil(info.total * 0.8) + " encerts", 114, 754, 28);
    if (active) text("El percentatge es calcula sobre el total de proves de la sala.", 114, 793, 23, "#466079");

    text("Resultats per dificultat", 82, 898, 36, "#172941", true);
    text("Nivell", 82, 957, 27, "#466079", true);
    text("Encerts", 510, 957, 27, "#466079", true);
    text("Respostes", 720, 957, 27, "#466079", true);
    text("Proves", 953, 957, 27, "#466079", true);
    levels.forEach((level, index) => {
      const keys = run.puzzles.map((puzzle, n) => puzzle.level === index ? n : -1).filter((n) => n >= 0);
      const answered = keys.filter((n) => Boolean(run.results[n]));
      const correct = answered.filter((n) => run.results[n].correct);
      const y = 1010 + index * 55;
      fill(index % 2 ? "#f5f8fb" : "#edf3f9", 82, y - 36, 1026, 53);
      text(level, 102, y, 30);
      text(correct.length, 510, y, 30);
      text(answered.length, 720, y, 30);
      text(keys.length, 953, y, 30);
    });

    text("Encerts sense ajuda: " + (info.correct - info.withHints), 82, 1310, 29);
    text("Encerts amb ajuda: " + info.withHints, 82, 1360, 29);
    text("Incorrectes: " + (info.done - info.correct) + "     ·     Pendents: " + (info.total - info.done), 82, 1410, 29);
    fill("#d8e4ee", 82, 1508, 1026, 2);
    text("Potències i arrels pas a pas", 82, 1563, 26, "#466079");
    text("1 / 1", 1030, 1563, 26, "#466079", false, 70);

    const jpeg = canvas.toDataURL("image/jpeg", 0.94).split(",")[1];
    return Uint8Array.from(atob(jpeg), (c) => c.charCodeAt(0));
  }

  function makePdf(jpeg) {
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let size = 0;
    const add = (value) => {
      const bytes = typeof value === "string" ? enc.encode(value) : value;
      chunks.push(bytes);
      size += bytes.length;
    };
    const object = (id, body, stream) => {
      offsets[id] = size;
      add(id + " 0 obj\n" + body);
      if (stream) {
        add("\nstream\n");
        add(stream);
        add("\nendstream");
      }
      add("\nendobj\n");
    };
    add("%PDF-1.4\n");
    object(1, "<< /Type /Catalog /Pages 2 0 R >>");
    object(2, "<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
    object(3, "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Report 4 0 R >> >> /Contents 5 0 R >>");
    object(4, `<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>`, jpeg);
    const pageStream = "q\n595 0 0 842 0 0 cm\n/Report Do\nQ\n";
    object(5, "<< /Length " + pageStream.length + " >>", pageStream);
    const start = size;
    add("xref\n0 " + offsets.length + "\n0000000000 65535 f \n");
    offsets.slice(1).forEach((offset) => add(String(offset).padStart(10, "0") + " 00000 n \n"));
    add("trailer\n<< /Size " + offsets.length + " /Root 1 0 R >>\nstartxref\n" + start + "\n%%EOF\n");
    return new Blob(chunks, {type: "application/pdf"});
  }

  function download(run, info, groupTitle, roomTitle, levels) {
    const pdf = makePdf(reportImage(run, info, groupTitle, roomTitle, levels));
    const filename = (info.status === "En curs" ? "progres" : "informe-final") + "-" + run.group + ".pdf";
    const href = URL.createObjectURL(pdf);
    const anchor = document.createElement("a");
    anchor.href = href;
    anchor.download = filename;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    setTimeout(() => URL.revokeObjectURL(href), 30000);
  }

  return {download};
})();
