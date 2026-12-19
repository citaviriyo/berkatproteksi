export const plans = [
  {
    id: "tlo",
    name: "TLO",
    description: "Total Loss Only",
    price: 500000,
    features: [
      "Kehilangan total akibat pencurian",
      "Kerusakan berat yang memenuhi batas kerugian total di polis",
      "Bantuan administrasi klaim",
    ],
  },
  {
    id: "comprehensive",
    name: "Comprehensive",
    description: "Perlindungan komprehensif",
    price: 1799000,
    features: [
      "Seluruh manfaat TLO",
      "Kerusakan ringan hingga berat akibat tabrakan",
      "Lecet dan penyok akibat benturan",
      "Pencurian dan kebakaran",
    ],
  },
  {
    id: "all-risk",
    name: "All Risk",
    description: "Komprehensif dengan perluasan",
    price: 2800000,
    features: [
      "Seluruh manfaat Comprehensive",
      "Banjir, huru-hara, dan bencana alam sesuai polis",
      "Tanggung jawab pihak ketiga",
      "Prioritas pendampingan klaim",
    ],
  },
] as const;

export type PlanId = (typeof plans)[number]["id"];

export const rupiah = (amount: number) => "Rp" + amount.toLocaleString("id-ID");

export const phone = "6287838817889";
export const email = "info@berkatproteksi.my.id";

export function whatsapp(message: string) {
  return `https://wa.me/${phone}?text=${encodeURIComponent("Halo Berkat Proteksi, " + message)}`;
}

export const consultation = whatsapp("saya ingin berkonsultasi tentang asuransi mobil.");
export const claimHelp = whatsapp("saya memerlukan bantuan untuk mengajukan klaim asuransi mobil.");

export function quoteMessage(plan: string, model: string, year: string, city: string) {
  return [
    `saya ingin cek premi paket ${plan}.`,
    model.trim() && `Mobil: ${model.trim()}`,
    year && `Tahun: ${year}`,
    city.trim() && `Wilayah STNK: ${city.trim()}`,
  ].filter(Boolean).join("\n");
}
