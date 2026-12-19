import { strict as assert } from "node:assert";
import { test } from "node:test";
import { claimHelp, consultation, plans, quoteMessage, rupiah, whatsapp } from "../src/lib/proteksi";

function draft(href: string) {
  const url = new URL(href);
  assert.equal(url.origin, "https://wa.me");
  assert.equal(url.pathname, "/6287838817889");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  return url.searchParams.get("text");
}

test("Setiap paket memakai harga tahunan dan nama yang sesuai", () => {
  assert.deepEqual(plans.map(p => [p.name, rupiah(p.price)]), [
    ["TLO", "Rp500.000"],
    ["Comprehensive", "Rp1.799.000"],
    ["All Risk", "Rp2.800.000"],
  ]);
  for (const plan of plans) {
    const text = quoteMessage(plan.name, " ", "", "");
    assert.equal(draft(whatsapp(text)), `Halo Berkat Proteksi, saya ingin cek premi paket ${plan.name}.`);
  }
});

test("Draf menjaga karakter khusus dan melewatkan data yang tidak diisi", () => {
  const text = quoteMessage("TLO", "  MPV X & Y + E  ", "2020", "Jakarta Utara");
  assert.equal(draft(whatsapp(text)), [
    "Halo Berkat Proteksi, saya ingin cek premi paket TLO.",
    "Mobil: MPV X & Y + E",
    "Tahun: 2020",
    "Wilayah STNK: Jakarta Utara",
  ].join("\n"));
  assert.equal(quoteMessage("TLO", "", "2021", " "), "saya ingin cek premi paket TLO.\nTahun: 2021");
});

test("Konsultasi dan bantuan klaim menyiapkan pesan yang berbeda", () => {
  assert.match(draft(consultation)!, /berkonsultasi/);
  assert.match(draft(claimHelp)!, /mengajukan klaim/);
  assert.notEqual(consultation, claimHelp);
});
