var FB_LINK = "https://www.facebook.com/jenkathotspringresort";

// ---------- DATA ----------
// all the info of the website is here (photos, rooms, amenities)

// description of every photo (alt text)
var ALT = {
  1: "Balcony sitting area with a view",
  3: "Bathroom with yellow and black checkered tiles",
  4: "Bathroom with patterned floor tiles and a framed mirror",
  5: "Bathroom with striped walls and patterned tiles",
  6: "Room 1 with bunk beds",
  7: "Pool with a colorful painted edge and slide",
  8: "Covered lounge with rattan chairs",
  9: "Wooden wheel bench and table in the garden",
  10: "Garden sofa under a pergola with hanging lanterns",
  11: "Darts board on a bamboo wall",
  12: "Bathroom with a shower and mirror",
  14: "Painted rock planter with a small pond",
  16: "Rooftop basketball court above the resort",
  17: "Shower Area",
  18: "Kitchen and dining area with tables",
  19: "Room 3 with a double bed and wardrobe",
  20: "Aerial view of the pool and slide",
  21: "Pool table in the hallway",
  22: "Bathroom with pink fixtures and patterned tiles",
  23: "Long dining area with tables and chairs",
  24: "Spiral staircase and upper landing",
  25: "Hallway with benches and a pool table",
  26: "Pergola lounge with a garden sofa",
  27: "Room 5 with bunk beds and a writing desk",
  28: "Room 2 with bunk beds and a desk",
  29: "Tiled bench in a shaded corner",
  30: "Outdoor kitchen with stove and cookware",
  31: "Pool with umbrellas and loungers",
  32: "Walk-in shower with gray brick tiles",
  33: "Bathroom with striped walls",
  34: "Pool seen from above with its slide",
  35: "Garden sofa under a lantern-lit pergola",
  36: "Adult pool with a slide beside the rooms",
  37: "Kiddie pool with a painted walkway",
  38: "Bathroom with teal accent tiles",
  39: "Parking area at the resort gate",
  40: "Piano and guitar in front of the resort mural",
  42: "Loungers and umbrellas beside the pool",
  43: "Pool with a planted island",
  44: "Pool with the rooms behind it",
  45: "Pool beneath a shade structure",
  46: "Refrigerator and water dispenser",
  47: "Umbrellas and loungers by the pool",
  48: "Pool under a large tree",
  49: "Room 4 with bunk beds and a balcony",
  50: "Lounge with a sofa, piano and jungle mural",
  51: "Ground floor room with bunk beds and a sofa",
  52: "Billiards table",
  53: "Table tennis",
  60: "Shower Area",
  70: "Dining and lounge area with a long table, piano, mural wall, refrigerator and water dispenser",
  62: "Bathroom of Room 1 with gray and white brick tiles and a rain shower",
  63: "Bathroom of Room 2 with yellow and black checkered tiles",
  64: "Bathroom of Room 3 with mosaic wall tiles and wood-slat paneling",
  65: "Second floor common bathroom for men with striped walls and patterned floor tiles",
  66: "Second floor common bathroom for women with striped walls and patterned floor tiles",
  67: "Ground floor common bathroom for women with pink fixtures and patterned accent tiles",
  68: "Ground floor common bathroom for men with teal accent tiles and a patterned floor"
};

// the 6 rooms
var ROOMS = [
  { img: 6,  title: "Room 1", meta: "6 Guests", sub: "Private Toilet & Bath", priv: true, balcony: false,
    text: "Air-conditioned room with bunk beds, a vanity room, private toilet and a bath." },
  { img: 28, title: "Room 2", meta: "8 Guests", sub: "Private Toilet & Bath", priv: true, balcony: "pool",
    text: "Air-conditioned room for up to 8 guests with bunk beds, a vanity room, a private toilet, bath, and a balcony overlooking the swimming pool and resort grounds." },
  { img: 19, title: "Room 3", meta: "6 Guests", sub: "Private Toilet & Bath", priv: true, balcony: "pool",
    text: "Air-conditioned room with a double bed, wardrobe, vanity room, a private toilet, bath, and a balcony overlooking the swimming pool and resort grounds." },
  { img: 49, title: "Room 4", meta: "8 Guests", sub: "Shared Toilets & Baths", priv: false, balcony: "pool",
    text: "Air-conditioned room for up to 8 guests with bunk beds and a balcony overlooking the swimming pool and resort grounds. Access to shared toilets and baths." },
  { img: 27, title: "Room 5", meta: "8 Guests", sub: "Shared Toilets & Baths", priv: false, balcony: "only",
    text: "Air-conditioned room for up to 8 guests with bunk beds and a balcony for fresh air and a quiet break. Access to shared toilets and baths." },
  { img: 51, title: "Ground-Floor Room", meta: "Up to 16 Guests", sub: "Shared Toilets & Baths", priv: false, balcony: false,
    text: "Spacious air-conditioned room with no stairs to climb, ideal for senior citizens and persons with disabilities (PWD). Access to shared toilets and baths." }
];

var AMEN_PAGE = [
  { icon: "wave", title: "Pools & Outdoor Facilities", items: ["Two (2) swimming pools with natural spring water", "Adult pool with slide (3\u20136 ft depth)", "Kiddie pool (3 ft depth)", "Freshly cleaned pools before every stay", "Spacious outdoor shower area", "Rooftop area with a view of Mount Makiling", "Lounge area with tables and chairs"] },
  { icon: "bed", title: "Rooms & Accommodation", items: ["Six (6) air-conditioned rooms", "Three (3) rooms with private toilets and baths (Rooms 1, 2 & 3)", "Two (2) rooms with shared toilets and baths (Rooms 4 & 5)", "Balconies overlooking the swimming pool and resort grounds (Rooms 2, 3 & 4), plus a balcony in Room 5", "One (1) ground-floor room, ideal for senior citizens and persons with disabilities (PWD)"] },
  { icon: "game", title: "Entertainment & Recreation", items: ["Videoke with LED Smart TV", "Piano and guitar", "Billiards", "Pool table", "Darts", "Table tennis for adults and kids", "Basketball court"] },
  { icon: "fork", title: "Kitchen & Guest Conveniences", items: ["Kitchen area with basic cooking utensils", "Complimentary use of the BBQ griller", "Refrigerator", "Hot and cold water dispenser", "Gas stove (LPG available for an additional fee)", "Wi-Fi access", "Secure parking for 6 to 8 vehicles", "Pet-friendly (subject to additional charge and resort policies)", "Designated smoking area"] }
];

var AMEN_ABOUT = [
  { icon: "wave", title: "Pools & Outdoor Facilities", items: ["Two (2) natural spring water swimming pools", "Adult pool with slide (3 to 6 ft deep)", "Kiddie pool (3 ft deep)", "Freshly cleaned pools before every stay", "Spacious outdoor shower area", "Rooftop with a view of Mount Makiling", "Lounge area with tables and chairs"] },
  { icon: "bed", title: "Rooms & Accommodation", items: ["Six (6) air-conditioned rooms", "Three (3) rooms with private toilets and baths (Rooms 1, 2 & 3)", "Two (2) rooms with shared common toilets and baths (Rooms 4 & 5)", "Balconies overlooking the pool and resort grounds (Rooms 2, 3 & 4), plus a balcony in Room 5", "One (1) ground-floor room ideal for senior citizens and persons with disabilities (PWD)"] },
  AMEN_PAGE[2],
  { icon: "fork", title: "Kitchen & Guest Conveniences", items: ["Kitchen area with basic cooking utensils", "Complimentary use of the BBQ griller", "Refrigerator", "Hot and cold water dispenser", "Gas stove (LPG available for an additional fee)", "Wi-Fi access", "Secure parking for 6 to 8 vehicles", "Pet-friendly (with additional charge; subject to resort policies)", "Designated smoking area"] }
];

var WHY = [
  ["lock", "Exclusive Private Resort", "Enjoy the resort facilities exclusively with your group."],
  ["drop", "Natural Spring Water", "Experience naturally sourced underground spring water."],
  ["mountain", "Scenic Mountain View", "Relax and enjoy the view of Mount Makiling from our rooftop."],
  ["people", "Perfect for Group Gatherings", "Ideal for reunions, birthdays, team-building events, and family celebrations."],
  ["sparkle", "Clean & Well-Prepared Facilities", "Resort facilities are cleaned and prepared before your group\u2019s arrival."],
  ["ball", "All-in-One Recreation", "Swimming, music, sports, games and dining in one destination."]
];

var POOLS = [34, 37, 60, 7];                                    // photo numbers for the pools page
var BATHS = [62, 63, 64, 65, 66, 67, 68];
var BATH_LABELS = [
  "Bathroom Room 1",
  "Bathroom Room 2",
  "Bathroom Room 3",
  "Common Bathroom 2nd Floor - Men",
  "Common Bathroom 2nd Floor - Women",
  "Common Bathroom Ground Floor - Women",
  "Common Bathroom Ground Floor - Men"
];
var HERO_PHOTOS = [31, 36, 34, 42];

var ACTIVITIES = [
  { img: 50, cap: "Videoke, lounge and piano", cls: "w2 h2" },
  { img: 52, cap: "Billiards", cls: "h2" },
  { img: 16, cap: "Rooftop basketball court", cls: "h2" },
  { img: 40, cap: "Piano and guitar", cls: "" },
  { img: 11, cap: "Darts", cls: "" },
  { img: 53, cap: "Table tennis for adults and kids", cls: "" },
  { img: 21, cap: "Pool table", cls: "" }
];

var GALLERY = [20,36,34,43,7,31,42,37,47,45,44,48,10,26,35,9,14,39,1,16,50,40,8,11,52,53,6,28,19,49,27,51,23,18,30,46,21,25,24,29,17,3,4,5,12,22,32,33,38,64];