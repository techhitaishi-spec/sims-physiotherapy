import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";

const pages = ["", "/about", "/programs/bpt", "/programs/mpt", "/admissions", "/infrastructure", "/clinical-training", "/research", "/results", "/partnerships", "/placements", "/news", "/gallery", "/contact"];
export default function sitemap(): MetadataRoute.Sitemap { return pages.map((p) => ({ url: siteUrl + p })); }
