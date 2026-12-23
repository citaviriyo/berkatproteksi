import Image from "next/image";
import {
  ArrowDown, ArrowUp, ArrowUpRight, CarFront, Check, CloudRain, Construction, Headset,
  HeartPulse, House, Mail, Phone, Scale, Shield, ShieldCheck, ShieldPlus, Star,
  Wrench,
} from "lucide-react";
import { Brand, BrandLogo, ContactButton } from "@/components/brand";
import { QuoteButton } from "@/components/quote-dialog";
import { ServiceIcon } from "@/components/service-icons";
import { SiteHeader } from "@/components/site-header";
import { PageEffects } from "@/components/page-effects";
import {
  Accordion, AccordionContent, AccordionItem, AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { claimHelp, consultation, email, plans, rupiah } from "@/lib/proteksi";

const services = [
  ["shield", "Proteksi Fleksibel", "Sesuai kebutuhan Anda"],
  ["wallet", "Premi Kompetitif", "Pilihan sesuai anggaran"],
  ["file", "Bantuan Klaim", "Didampingi sejak awal"],
  ["support", "Konsultasi Gratis", "Langsung dengan tim kami"],
] as const;

function Hero() {
  return (
    <>
      <section id="beranda" aria-labelledby="judul" className="hero">
        <div className="hero-media">
          <Image className="hero-photo" priority width={1774} height={887} src="/mobil-pesisir.webp"
            alt="Mobil kuning melaju di jalan pesisir di antara perbukitan"
            sizes="(max-width: 767px) 150vw, 85vw" quality={88} />
        </div>
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <p className="hero-badge">
              <CarFront className="size-[18px]" strokeWidth={2.2} aria-hidden />
              Asuransi Mobil
            </p>
            <h1 id="judul">
              Mobil Terlindungi,<br />
              Hati Lebih <span className="marked">Tenang.
                <svg viewBox="0 0 260 17" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M3 10C58 0 162-5 254 9Q263 11 258 13C172 7 84 8 8 17Q0 17 3 10Z" fill="currentColor" />
                </svg>
              </span>
            </h1>
            <p className="hero-intro">
              Bandingkan paket asuransi mobil dan dapatkan pendampingan dari cek premi hingga klaim.
            </p>
            <div className="hero-actions flex items-center">
              <QuoteButton className="action-yellow" />
              <Button asChild variant="outline" className="action action-outline group">
                <a href="#paket">
                  Lihat Paket
                  <ArrowDown className="size-[18px] transition-transform motion-safe:group-hover:translate-y-0.5" aria-hidden />
                </a>
              </Button>
            </div>
          </div>
          <div className="premium-note">
            <BrandLogo standalone />
            <p>Premi mulai dari
              <strong>{rupiah(plans[0].price)}<span> /tahun</span></strong>
            </p>
          </div>
        </div>
      </section>
      <ul className="wrap services" aria-label="Keunggulan layanan">
        {services.map(([icon, title, text]) => (
          <li key={title}>
            <ServiceIcon name={icon} />
            <div>
              <p className="service-title">{title}</p>
              <p className="service-detail">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}

function Packages() {
  const planIcons = { tlo: Shield, comprehensive: ShieldCheck, "all-risk": ShieldPlus };
  return (
    <section id="paket" aria-labelledby="judul-paket" className="wrap section-pad">
      <div className="section-title text-center">
        <p className="eyebrow">Paket Asuransi</p>
        <h2 id="judul-paket">Pilih perlindungan Anda</h2>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {plans.map(plan => {
          const featured = plan.id === "comprehensive";
          const Icon = planIcons[plan.id];
          return (
            <article key={plan.id} id={`paket-${plan.id}`} tabIndex={-1} className={featured ? "plan-card featured" : "plan-card"}>
              <div className="flex items-center justify-between gap-2">
                <span className="plan-icon"><Icon strokeWidth={1.85} aria-hidden /></span>
                {featured && <span className="popular"><Star className="size-3.5 fill-current" aria-hidden />Paling Populer</span>}
              </div>
              <h3>{plan.name}</h3>
              <p className="plan-description">{plan.description}</p>
              <p className="plan-price">
                <span className="mb-1 block">Mulai dari</span>
                <strong>{rupiah(plan.price)}</strong> /tahun
              </p>
              <ul className="grid gap-3">
                {plan.features.map(item => (
                  <li className="flex gap-2.5" key={item}>
                    <Check className="mt-0.5 size-4 shrink-0" strokeWidth={2.6} aria-hidden /> {item}
                  </li>
                ))}
              </ul>
              <QuoteButton plan={plan.id} className={featured ? "action-yellow" : "action-outline"} />
            </article>
          );
        })}
      </div>
      <p className="text-muted-foreground mx-auto mt-6 max-w-3xl text-center text-sm leading-relaxed">
        Premi akhir bergantung pada nilai, usia, dan wilayah kendaraan serta perluasan yang dipilih.
        Manfaat dan pengecualian mengikuti polis yang diterbitkan perusahaan asuransi.
      </p>
    </section>
  );
}

const extensions = [
  { icon: CloudRain, name: "Banjir", detail: "Kerusakan mobil akibat banjir atau genangan air." },
  { icon: Construction, name: "Huru-hara", detail: "Kerusakan akibat kerusuhan atau huru-hara." },
  { icon: House, name: "Gempa bumi", detail: "Kerusakan kendaraan akibat gempa bumi dan tsunami." },
  { icon: Scale, name: "Tanggung jawab pihak ketiga", detail: "Tanggung jawab hukum atas cedera atau kerusakan harta benda orang lain." },
  { icon: HeartPulse, name: "Kecelakaan diri", detail: "Perlindungan bagi pengemudi dan penumpang saat mengalami kecelakaan." },
  { icon: Wrench, name: "Bengkel resmi", detail: "Akses perbaikan di bengkel resmi yang termasuk dalam jaringan polis Anda." },
];

function Extensions() {
  return (
    <section id="perluasan" aria-labelledby="judul-perluasan" className="bg-muted">
      <div className="wrap section-pad">
        <div className="section-title">
          <p className="eyebrow">Perluasan</p>
          <h2 id="judul-perluasan">Perlindungan tambahan</h2>
          <p className="section-lead">Sesuaikan manfaat dengan risiko yang Anda hadapi. Ketersediaan mengikuti ketentuan polis.</p>
        </div>
        <ul className="extension-list grid sm:grid-cols-2 lg:grid-cols-3">
          {extensions.map(({ icon: Icon, name, detail }) => (
            <li key={name} className="flex items-start gap-4">
              <span className="extension-icon"><Icon aria-hidden /></span>
              <div>
                <h3 className="mb-1 font-semibold tracking-tight">{name}</h3>
                <p className="text-muted-foreground text-[0.9375rem] leading-relaxed">{detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const steps = [
  ["Laporkan kejadian", "Hubungi perusahaan asuransi sesegera mungkin sesuai batas waktu di polis. Tim kami bisa mendampingi Anda."],
  ["Siapkan dokumen", "Siapkan polis, SIM, STNK, foto kerusakan, dan kronologi kejadian. Kami bantu memeriksa kelengkapannya."],
  ["Ikuti arahan perbaikan", "Setelah survei dan persetujuan asuransi, kami bantu mencari bengkel rekanan sesuai polis."],
];

function Claims() {
  return (
    <section id="klaim" aria-labelledby="judul-klaim" className="wrap section-pad split-section">
      <div className="claim-photo">
        <Image src="/pendampingan-klaim.webp" alt="Pengemudi menghubungi tim pendamping klaim melalui ponsel"
          fill className="object-cover" sizes="(min-width: 1280px) 570px, (min-width: 900px) 45vw, 92vw" />
      </div>
      <div>
        <div className="section-title">
          <p className="eyebrow">Cara Klaim</p>
          <h2 id="judul-klaim">Kami dampingi klaim Anda</h2>
        </div>
        <ol className="steps">
          {steps.map(([title, detail], index) => (
            <li key={title}>
              <span aria-hidden>{index + 1}</span>
              <div>
                <h3 className="mb-1 text-lg font-semibold tracking-tight">{title}</h3>
                <p className="text-muted-foreground text-[0.9375rem] leading-relaxed">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <ContactButton href={claimHelp} className="action-yellow">Minta Bantuan Klaim</ContactButton>
      </div>
    </section>
  );
}

const questions = [
  ["Apa bedanya TLO, Comprehensive, dan All Risk?",
    "TLO menanggung kerugian total sesuai batas dalam polis. Comprehensive juga mencakup kerusakan sebagian, misalnya penyok akibat tabrakan. Istilah All Risk sering dipakai untuk Comprehensive. Di Berkat Proteksi, nama paket All Risk digunakan untuk perlindungan komprehensif dengan tambahan manfaat tertentu. Tetap ada pengecualian dalam polis."],
  ["Bagaimana cara mengetahui premi mobil saya?",
    "Pilih Cek Premi, lalu pilih paket. Isi merek, tipe, tahun mobil, dan kota atau kabupaten sesuai STNK agar tim kami bisa membantu memeriksa penawaran lewat WhatsApp. Anda juga bisa berkonsultasi tanpa mengisi data mobil."],
  ["Apakah banjir otomatis ditanggung?",
    "Periksa apakah perluasan banjir tercantum dalam polis. Paket All Risk di sini mencantumkan perluasan banjir. Untuk paket lain, tanyakan ketersediaan dan biaya tambahannya saat konsultasi."],
  ["Apa saja dokumen yang diperlukan untuk klaim?",
    "Biasanya Anda perlu menyiapkan formulir klaim, salinan polis, SIM pengemudi, STNK, foto kerusakan, dan kronologi kejadian. Perusahaan asuransi dapat meminta laporan polisi atau dokumen tambahan sesuai jenis kejadian."],
  ["Berapa lama proses klaim?",
    "Waktunya bergantung pada kelengkapan dokumen, hasil survei, dan penilaian perusahaan asuransi. Tim kami dapat membantu Anda memeriksa perkembangan klaim dan langkah berikutnya."],
  ["Apakah saya bisa memilih bengkel resmi?",
    "Bisa jika polis mencakup fasilitas tersebut dan bengkel yang Anda pilih masuk dalam jaringan asuransi. Hubungi kami untuk memeriksa pilihan bengkel sebelum memulai perbaikan."],
];

function FAQ() {
  return (
    <section id="faq" aria-labelledby="judul-faq" className="wrap section-pad split-section faq">
      <div>
        <p className="eyebrow">FAQ</p>
        <h2 id="judul-faq">Pertanyaan yang sering diajukan</h2>
        <a className="text-link" href={consultation} rel="noopener noreferrer" target="_blank">
          <Headset className="size-5" aria-hidden /> Tanya tim kami <ArrowUpRight className="size-4" aria-hidden />
        </a>
      </div>
      <Accordion type="single" collapsible>
        {questions.map(([question, answer], index) => (
          <AccordionItem key={question} value={String(index)}>
            <AccordionTrigger className="items-center py-5 text-base font-semibold tracking-tight hover:no-underline sm:text-lg">
              {question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground pr-5 pb-6 text-[0.9375rem] leading-relaxed">
              {answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Brand />
            <p className="mt-4 max-w-sm">
              Berkat Proteksi adalah layanan pemasaran dan konsultasi asuransi mobil.
              Kami membantu Anda memilih perlindungan, mengecek premi, dan mengurus administrasi klaim.
            </p>
          </div>
          <div>
            <h2>Layanan</h2>
            <a href="#paket">Paket Asuransi</a>
            <a href="#perluasan">Perluasan</a>
            <a href="#klaim">Cara Klaim</a>
            <a href="#faq">FAQ</a>
          </div>
          <div>
            <h2>Hubungi kami</h2>
            <a href={consultation} target="_blank" rel="noopener noreferrer">
              <Phone aria-hidden /> +62 878-3881-7889
            </a>
            <a href={`mailto:${email}`}><Mail aria-hidden /> {email}</a>
          </div>
          <div>
            <h2>Jam operasional</h2>
            <dl>
              <div><dt>Senin – Jumat</dt><dd>08.00 – 21.00</dd></div>
              <div><dt>Sabtu</dt><dd>08.00 – 18.00</dd></div>
              <div><dt>Minggu</dt><dd>09.00 – 17.00</dd></div>
            </dl>
          </div>
        </div>
        <div className="footer-bottom flex items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Berkat Proteksi</p>
          <a className="back-top" href="#beranda" aria-label="Kembali ke atas"><ArrowUp className="size-5" aria-hidden /></a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#konten">Lewati ke konten utama</a>
      <SiteHeader />
      <PageEffects />
      <main id="konten">
        <Hero />
        <Packages />
        <Extensions />
        <Claims />
        <FAQ />
      </main>
      <Footer />
    </>
  );
}
