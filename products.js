/* Product catalogue for The Purple Gifts.
   Images are generated as inline SVG placeholders so the site works with
   zero external image files. Swap `img` for a real photo path
   (e.g. "images/candle1.jpg") once you have real product photos. */

function placeholderImg(label, c1, c2) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='500' height='500'>
    <defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
      <stop offset='0' stop-color='${c1}'/><stop offset='1' stop-color='${c2}'/>
    </linearGradient></defs>
    <rect width='500' height='500' fill='url(#g)'/>
    <text x='50%' y='50%' font-family='Poppins, sans-serif' font-size='24' fill='rgba(255,255,255,0.92)' text-anchor='middle' dominant-baseline='middle'>${label}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

const PRODUCTS = [
  { id: "p1", name: "Amethyst Glow Candle", category: "Candles", price: 699,
    img: placeholderImg("Amethyst Candle", "#6C4AB6", "#47DAFF"),
    desc: "A hand-poured soy candle in a violet-tinted glass jar, lightly scented with lavender and fig." },
  { id: "p2", name: "Dusk Rose Candle", category: "Candles", price: 699,
    img: placeholderImg("Dusk Rose Candle", "#ff523b", "#6C4AB6"),
    desc: "Warm rose and sandalwood in a matte blush jar — a soft, cozy gift for any occasion." },
  { id: "p3", name: "Orchid Drop Earrings", category: "Jewelry", price: 850,
    img: placeholderImg("Orchid Earrings", "#8A5FD1", "#ff523b"),
    desc: "Delicate lilac stone drop earrings on gold-plated hooks, packaged in a keepsake box." },
  { id: "p4", name: "Violet Beaded Bracelet", category: "Jewelry", price: 520,
    img: placeholderImg("Beaded Bracelet", "#47DAFF", "#6C4AB6"),
    desc: "Hand-strung amethyst-tone beads on an adjustable cord — simple, everyday elegance." },
  { id: "p5", name: "Lavender Fields Gift Box", category: "Gift Boxes", price: 1899,
    img: placeholderImg("Lavender Gift Box", "#6C4AB6", "#8A5FD1"),
    desc: "A curated box with a candle, herbal tea, a small journal, and a handwritten note card." },
  { id: "p6", name: "Sunset Bloom Gift Box", category: "Gift Boxes", price: 1899,
    img: placeholderImg("Sunset Gift Box", "#ff523b", "#8A5FD1"),
    desc: "The same thoughtful gift box in warm coral tones, with a mini succulent in place of the candle." },
  { id: "p7", name: "Ceramic Bloom Vase", category: "Home Decor", price: 1050,
    img: placeholderImg("Ceramic Vase", "#47DAFF", "#8A5FD1"),
    desc: "A hand-glazed ceramic vase in a soft lilac finish, perfect for a single stem or dried flowers." },
  { id: "p8", name: "Woven Table Runner", category: "Home Decor", price: 780,
    img: placeholderImg("Table Runner", "#8A5FD1", "#ff523b"),
    desc: "A soft, hand-woven table runner in violet and coral tones to brighten any dining table." }
];
