import type { DemoImage } from "@/types/demo";

const pexels = (id: number, alt: string): DemoImage => ({
  src: `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1400`,
  alt,
  source: "https://www.pexels.com/",
});

// Verified, freely available Pexels reference photography. None of these images
// represents Twin Bird's premises, staff, students, or customer work.
export const images = {
  bridalHero: pexels(28210874, "Indian bride in an ivory saree and traditional gold jewellery"),
  bridalRed: pexels(31832648, "Indian bride in a red silk saree seated for a bridal portrait"),
  bridalVeil: pexels(27212066, "Indian bride looking through a red embroidered wedding veil"),
  bridalOutdoor: pexels(20736212, "Bride in a red lehenga photographed outdoors"),
  engagement: pexels(38796463, "Indian woman in a blue saree with traditional bridal jewellery"),
  makeupApplication: pexels(4287397, "Makeup artist applying eye makeup to a client"),
  partyMakeup: pexels(4287637, "Makeup artist working with a client in a studio"),
  salonWork: pexels(31285153, "Beauty professional working at a salon mirror"),
  hairCurling: pexels(28863315, "Stylist curling a client's hair in a salon"),
  hairBlowdry: pexels(4783330, "Hair stylist blow-drying a client's hair"),
  hairCutting: pexels(4783348, "Hair professional working with a salon client"),
  hairTreatment: pexels(29546550, "Hair colourist applying foil highlights"),
  facial: pexels(30809950, "Beauty professional performing a facial treatment"),
  cleanup: pexels(29189944, "Client relaxing during a skincare treatment"),
  skinTreatment: pexels(7446657, "Skincare professional performing a facial"),
  manicure: pexels(22668324, "Detailed professional nail art"),
  nailGold: pexels(36207029, "Natural nails with a delicate gold design"),
  manicurePink: pexels(16363470, "Hands with a pink manicure"),
  salonInterior: pexels(7750092, "Warm contemporary beauty salon interior"),
  mehendi: pexels(12606670, "Intricate floral mehendi patterns on two hands"),
  mehendiPortrait: pexels(14694820, "Traditional mehendi on a woman's hands"),
  bridalMehendi: pexels(7802182, "Bride displaying detailed mehendi on her hands"),
  academyMakeup: pexels(7446910, "Makeup artist practising an application in a studio"),
  academyArtist: pexels(7984906, "Professional makeup artist working with a client"),
  academyTools: pexels(29692112, "Makeup artist preparing brushes and cosmetics"),
  artistPortrait: pexels(15692698, "Makeup artist holding a set of professional brushes"),
} satisfies Record<string, DemoImage>;
