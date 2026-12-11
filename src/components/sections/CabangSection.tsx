import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

import agungSumiartoAsset from "@/assets/cabang/agung-sumiarto.webp.asset.json";
import alwiFatoniAsset from "@/assets/cabang/alwi-fatoni.webp.asset.json";
import andriYantoAsset from "@/assets/cabang/andri-yanto.webp.asset.json";
import andriyanAsset from "@/assets/cabang/andriyan.webp.asset.json";
import awalludinAsset from "@/assets/cabang/awalludin.webp.asset.json";
import didikSusantoAsset from "@/assets/cabang/didik-susanto.webp.asset.json";
import gatotSantosoAsset from "@/assets/cabang/gatot-santoso.webp.asset.json";
import khoiriyantoAsset from "@/assets/cabang/khoiriyanto.webp.asset.json";
import langgengSupraptoAsset from "@/assets/cabang/langgeng-suprapto.webp.asset.json";
import ervansyahAsset from "@/assets/cabang/m-ervansyah.webp.asset.json";
import nurCahyoAsset from "@/assets/cabang/nur-cahyo.png.asset.json";
import slametWahyudiAsset from "@/assets/cabang/slamet-wahyudi.png.asset.json";
import subhanZenAsset from "@/assets/cabang/subhan-zen.png.asset.json";
import sudarmajiAsset from "@/assets/cabang/sudarmaji.png.asset.json";
import suwarnoAsset from "@/assets/cabang/suwarno.png.asset.json";
import suwartoAsset from "@/assets/cabang/suwarto.png.asset.json";
import yohanesSudiyantoAsset from "@/assets/cabang/yohanes-sudiyanto.png.asset.json";

interface Cabang {
  wilayah: string;
  ketua: string;
}

const assetHost = "https://ikspi-sumsel-hub.lovable.app";
const portraitByName = new Map([
  ["agung sumiarto", new URL(agungSumiartoAsset.url, assetHost).toString()],
  ["alwi fatoni", new URL(alwiFatoniAsset.url, assetHost).toString()],
  ["andri yanto", new URL(andriYantoAsset.url, assetHost).toString()],
  ["andriyan", new URL(andriyanAsset.url, assetHost).toString()],
  ["awalludin", new URL(awalludinAsset.url, assetHost).toString()],
  ["didik susanto", new URL(didikSusantoAsset.url, assetHost).toString()],
  ["gatot santoso", new URL(gatotSantosoAsset.url, assetHost).toString()],
  ["khoiriyanto", new URL(khoiriyantoAsset.url, assetHost).toString()],
  ["langgeng suprapto", new URL(langgengSupraptoAsset.url, assetHost).toString()],
  ["ervansyah", new URL(ervansyahAsset.url, assetHost).toString()],
  ["nur cahyo", new URL(nurCahyoAsset.url, assetHost).toString()],
  ["slamet wahyudi", new URL(slametWahyudiAsset.url, assetHost).toString()],
  ["subhan zen", new URL(subhanZenAsset.url, assetHost).toString()],
  ["sudarmaji", new URL(sudarmajiAsset.url, assetHost).toString()],
  ["suwarno", new URL(suwarnoAsset.url, assetHost).toString()],
  ["suwarto", new URL(suwartoAsset.url, assetHost).toString()],
  ["yohanes sudiyanto", new URL(yohanesSudiyantoAsset.url, assetHost).toString()],
]);

const normalizeName = (name: string) =>
  name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const getPortrait = (name: string) => {
  const normalizedName = normalizeName(name);
  return Array.from(portraitByName.entries()).find(
    ([knownName]) => normalizedName === knownName || normalizedName.endsWith(` ${knownName}`),
  )?.[1];
};

const getInitials = (name: string) => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts.length > 1
    ? parts.slice(0, 2).map((part) => part.charAt(0)).join("").toUpperCase()
    : (parts[0]?.slice(0, 2) ?? "?").toUpperCase();
};

const defaultCabangList: Cabang[] = [
  { wilayah: "Banyuasin", ketua: "Sudarmaji" },
  { wilayah: "Empat Lawang", ketua: "Ervansyah" },
  { wilayah: "Lahat", ketua: "Nur Cahyo" },
  { wilayah: "Lubuk Linggau", ketua: "Andriyan" },
  { wilayah: "Muara Enim", ketua: "Suwarno" },
  { wilayah: "Musi Rawas", ketua: "Alwi Fatoni" },
  { wilayah: "Musi Rawas Utara", ketua: "Agung Sumiarto" },
  { wilayah: "Musi Banyuasin", ketua: "Khoiriyanto" },
  { wilayah: "Ogan Ilir", ketua: "Awalludin" },
  { wilayah: "Ogan Komering Ilir", ketua: "Slamet Wahyudi" },
  { wilayah: "Ogan Komering Ulu", ketua: "Gatot Santoso" },
  { wilayah: "Ogan Komering Ulu Timur", ketua: "Yohanes Sudiyanto" },
  { wilayah: "Ogan Komering Ulu Selatan", ketua: "Subhan Zen" },
  { wilayah: "Palembang", ketua: "Langgeng Suprapto" },
  { wilayah: "Pagaralam", ketua: "Suwarto" },
  { wilayah: "Penukal Abab Lematang Ilir", ketua: "Didik Susanto" },
  { wilayah: "Prabumulih", ketua: "Andri Yanto" },
];

export function CabangSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [cabangList, setCabangList] = useState<Cabang[]>(defaultCabangList);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("site_content")
        .select("value")
        .eq("section", "cabang")
        .eq("key", "daftar")
        .single();
      if (data?.value && Array.isArray(data.value)) {
        setCabangList(data.value as unknown as Cabang[]);
      }
    };
    load();
  }, []);

  return (
    <section id="cabang" className="relative py-24 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-card/50 via-background to-card/30" />

      <div ref={ref} className="relative container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-gold text-sm uppercase tracking-widest mb-4 block">
            Pengurus Cabang
          </span>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground section-title">
            Ketua Cabang Se-Sumatera Selatan
          </h2>
          <p className="text-muted-foreground mt-8 max-w-2xl mx-auto">
            Daftar Ketua Pengurus Cabang IKS PI Kera Sakti di seluruh wilayah 
            Kabupaten dan Kota di Provinsi Sumatera Selatan.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {cabangList.map((cabang, index) => (
            <motion.div
              key={cabang.wilayah}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + index * 0.05 }}
              className="member-card p-4 flex items-center gap-3 group"
            >
              <div className="w-16 h-16 rounded-full overflow-hidden border border-gold/40 flex-shrink-0 group-hover:scale-105 transition-transform">
                {getPortrait(cabang.ketua) ? (
                  <img
                    src={getPortrait(cabang.ketua)}
                    alt={`Foto ${cabang.ketua}`}
                    className="w-full h-full object-cover object-top"
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-crimson flex items-center justify-center font-heading font-bold text-foreground" aria-label={`Inisial ${cabang.ketua}`}>
                    {getInitials(cabang.ketua)}
                  </div>
                )}
              </div>
              <div className="min-w-0">
                <h4 className="font-heading text-sm font-semibold text-gold truncate">
                  {cabang.wilayah}
                </h4>
                <p className="text-foreground text-base font-medium mt-0.5 truncate">
                  {cabang.ketua}
                </p>
                <span className="text-muted-foreground text-xs">Ketua Cabang</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
