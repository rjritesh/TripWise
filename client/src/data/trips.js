
export const trips = [
  {
    id: 1,
    name: "Paris Getaway",
    location: "Paris, France",
    dates: "12 – 18 Dec, 2026",
    duration: "6 Days",
    travelers: 3,
    status: "Upcoming",
    budget: "$2,400",
    image:
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=1200",
    initials: ["R", "A", "S"],
    description:
      "Experience the charm of Paris with iconic landmarks, beautiful streets, French cuisine and unforgettable moments.",
    currency: "USD",
    spent: 850,
    itinerary: [
      {
        day: 1,
        title: "Arrival in Paris",
        date: "12 December",
        activities: ["Hotel check-in", "Explore local cafes", "Evening walk near Eiffel Tower"],
      },
      {
        day: 2,
        title: "Iconic Paris",
        date: "13 December",
        activities: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
      },
      {
        day: 3,
        title: "Art & Culture",
        date: "14 December",
        activities: ["Notre-Dame Cathedral", "Montmartre", "Local French dinner"],
      },
    ],
  },
  {
    id: 2,
    name: "Bali Adventure",
    location: "Bali, Indonesia",
    dates: "05 – 12 Jan, 2027",
    duration: "7 Days",
    travelers: 2,
    status: "Planning",
    budget: "$1,800",
    image:
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=1200",
    initials: ["R", "A"],
    description:
      "Discover tropical beaches, beautiful temples, lush landscapes and the peaceful atmosphere of Bali.",
    currency: "USD",
    spent: 0,
    itinerary: [
      {
        day: 1,
        title: "Arrival in Bali",
        date: "05 January",
        activities: ["Airport transfer", "Hotel check-in", "Relax at the beach"],
      },
      {
        day: 2,
        title: "Explore Ubud",
        date: "06 January",
        activities: ["Tegallalang Rice Terrace", "Ubud Palace", "Local market"],
      },
    ],
  },
  {
    id: 3,
    name: "Kyoto Exploration",
    location: "Kyoto, Japan",
    dates: "20 – 26 Mar, 2027",
    duration: "6 Days",
    travelers: 2,
    status: "Planning",
    budget: "$2,100",
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1200",
    initials: ["R", "M"],
    description:
      "Explore traditional Japanese culture, temples, gardens and the beautiful streets of Kyoto.",
    currency: "USD",
    spent: 0,
    itinerary: [],
  },
  {
    id: 4,
    name: "New York Escape",
    location: "New York, USA",
    dates: "10 – 15 Oct, 2026",
    duration: "5 Days",
    travelers: 1,
    status: "Completed",
    budget: "$1,600",
    image:
      "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=1200",
    initials: ["R"],
    description:
      "A memorable city escape exploring the landmarks, neighbourhoods and energy of New York.",
    currency: "USD",
    spent: 1500,
    itinerary: [],
  },
];
