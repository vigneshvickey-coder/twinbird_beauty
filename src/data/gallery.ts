import { images } from "@/data/images";
import type { GalleryCategory, GalleryItem } from "@/types/demo";

export const galleryCategories: Array<"All" | GalleryCategory> = [
  "All",
  "Bridal Makeup",
  "Engagement Makeup",
  "Party Makeup",
  "Hair Styling",
  "Skincare",
  "Nail Art",
  "Academy Training",
];

export const galleryItems: GalleryItem[] = [
  { id: "g1", title: "Traditional bridal reference", category: "Bridal Makeup", image: images.bridalRed, orientation: "portrait" },
  { id: "g2", title: "Engagement styling reference", category: "Engagement Makeup", image: images.engagement, orientation: "portrait" },
  { id: "g3", title: "Makeup application reference", category: "Party Makeup", image: images.makeupApplication, orientation: "landscape" },
  { id: "g4", title: "Occasion hair reference", category: "Hair Styling", image: images.hairCurling, orientation: "portrait" },
  { id: "g5", title: "Facial ritual reference", category: "Skincare", image: images.facial, orientation: "portrait" },
  { id: "g6", title: "Gold detail nail reference", category: "Nail Art", image: images.nailGold, orientation: "portrait" },
  { id: "g7", title: "Artist practice reference", category: "Academy Training", image: images.academyMakeup, orientation: "landscape" },
  { id: "g8", title: "Bridal veil reference", category: "Bridal Makeup", image: images.bridalVeil, orientation: "portrait" },
  { id: "g9", title: "Salon styling reference", category: "Hair Styling", image: images.hairTreatment, orientation: "landscape" },
  { id: "g10", title: "Mehendi artistry reference", category: "Bridal Makeup", image: images.bridalMehendi, orientation: "landscape" },
  { id: "g11", title: "Manicure detail reference", category: "Nail Art", image: images.manicurePink, orientation: "portrait" },
  { id: "g12", title: "Professional tools reference", category: "Academy Training", image: images.academyTools, orientation: "portrait" },
  { id: "g13", title: "Outdoor bridal reference", category: "Bridal Makeup", image: images.bridalOutdoor, orientation: "landscape" },
  { id: "g14", title: "Studio makeup reference", category: "Party Makeup", image: images.partyMakeup, orientation: "landscape" },
];
