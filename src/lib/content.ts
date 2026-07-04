// ============================================================================
// GYM CONTENT — EDIT THIS FILE to change text/data shown across the site.
// Photos are separate (see /public/images and each page's <Image> tags).
// ============================================================================

export const gymInfo = {
  name: "PowerHouse Gym",
  tagline: "Move. Breathe. Belong.",
  address: "123 MG Road, Sector 14, Gurugram, Haryana 122001",
  phone: "+91 98765 43210",
  email: "hello@powerhousegym.example",
  instagram: "https://instagram.com/powerhousegym",
  facebook: "https://facebook.com/powerhousegym",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.9!2d77.0266!3d28.4595!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjjCsDI3JzM0LjIiTiA3N8KwMDEnMzYuMCJF!5e0!3m2!1sen!2sin!4v1234567890",
};

export const openingHours = [
  { day: "Monday", hours: "6:00 AM – 10:00 PM" },
  { day: "Tuesday", hours: "6:00 AM – 10:00 PM" },
  { day: "Wednesday", hours: "6:00 AM – 10:00 PM" },
  { day: "Thursday", hours: "6:00 AM – 10:00 PM" },
  { day: "Friday", hours: "6:00 AM – 10:00 PM" },
  { day: "Saturday", hours: "7:00 AM – 9:00 PM" },
  { day: "Sunday", hours: "7:00 AM – 1:00 PM" },
];

export const activities = [
  {
    slug: "yoga",
    name: "Yoga",
    description:
      "Gentle to advanced flows that build strength, flexibility, and calm.",
    image:
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&q=80",
  },
  {
    slug: "bhangra",
    name: "Bhangra",
    description:
      "High-energy Punjabi folk dance workout — great cardio, pure fun.",
    image:
      "https://images.unsplash.com/photo-1519925610903-381054cc2a1c?w=800&q=80",
  },
  {
    slug: "zumba",
    name: "Zumba",
    description: "Dance-fitness party that burns calories without feeling like a workout.",
    image:
      "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80",
  },
  {
    slug: "sound-therapy",
    name: "Sound Therapy",
    description:
      "Deep relaxation sessions using singing bowls and resonant sound.",
    image:
      "https://images.unsplash.com/photo-1591228127791-8e2eaef098d3?w=800&q=80",
  },
  {
    slug: "sauna",
    name: "Sauna",
    description: "Unwind and recover in our heated sauna room after any class.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
  },
  {
    slug: "group-classes",
    name: "Other Group Classes",
    description: "Strength circuits, HIIT, and more — ask us what's running this week.",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80",
  },
];

export const facilities = [
  {
    name: "Coffee Machine",
    description: "Fresh coffee on the house — fuel up before or after class.",
    image:
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80",
  },
  {
    name: "Personal Lockers",
    description: "Secure lockers for your belongings during every visit.",
    image:
      "https://images.unsplash.com/photo-1621886292650-520f76c747d6?w=800&q=80",
  },
  {
    name: "Sauna Room",
    description: "A heated space to relax and recover post-workout.",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=800&q=80",
  },
  {
    name: "Shower Rooms",
    description: "Clean, private showers available for all members.",
    image:
      "https://images.unsplash.com/photo-1584622781564-1d987f7333c1?w=800&q=80",
  },
];

export const trainers = [
  {
    name: "Trainer Name 1",
    specialty: "Yoga & Sound Therapy",
    bio: "Placeholder bio — add years of experience, certifications, and style here.",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80",
  },
  {
    name: "Trainer Name 2",
    specialty: "Zumba & Bhangra",
    bio: "Placeholder bio — add years of experience, certifications, and style here.",
    image:
      "https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600&q=80",
  },
  {
    name: "Trainer Name 3",
    specialty: "Strength & HIIT",
    bio: "Placeholder bio — add years of experience, certifications, and style here.",
    image:
      "https://images.unsplash.com/photo-1548690312-e3b507d8c110?w=600&q=80",
  },
];

// Weekly class schedule — shown on the Schedule page and used for booking.
export const schedule = [
  { id: "sch-1", activity: "Yoga", day: "Monday", time: "7:00 AM", trainer: "Trainer Name 1" },
  { id: "sch-2", activity: "Zumba", day: "Monday", time: "6:00 PM", trainer: "Trainer Name 2" },
  { id: "sch-3", activity: "Bhangra", day: "Tuesday", time: "6:00 PM", trainer: "Trainer Name 2" },
  { id: "sch-4", activity: "Sound Therapy", day: "Wednesday", time: "8:00 PM", trainer: "Trainer Name 1" },
  { id: "sch-5", activity: "Yoga", day: "Thursday", time: "7:00 AM", trainer: "Trainer Name 1" },
  { id: "sch-6", activity: "Zumba", day: "Friday", time: "6:00 PM", trainer: "Trainer Name 2" },
  { id: "sch-7", activity: "Bhangra", day: "Saturday", time: "10:00 AM", trainer: "Trainer Name 2" },
  { id: "sch-8", activity: "Sauna (open session)", day: "Every day", time: "6:00 AM – 10:00 PM", trainer: "—" },
];

export const membershipPlans = [
  {
    name: "Basic",
    price: "₹1,499 / month",
    features: ["Gym floor access", "1 group class / week", "Locker access"],
  },
  {
    name: "Standard",
    price: "₹2,499 / month",
    features: ["Gym floor access", "Unlimited group classes", "Locker + Sauna access"],
  },
  {
    name: "Premium",
    price: "₹3,999 / month",
    features: [
      "Everything in Standard",
      "1-on-1 trainer session / month",
      "Sound therapy sessions included",
      "Guest passes (2/month)",
    ],
  },
];

export const testimonials = [
  {
    name: "Member Name 1",
    quote: "Placeholder testimonial — replace with a real member quote.",
  },
  {
    name: "Member Name 2",
    quote: "Placeholder testimonial — replace with a real member quote.",
  },
  {
    name: "Member Name 3",
    quote: "Placeholder testimonial — replace with a real member quote.",
  },
];

export const faqs = [
  {
    question: "Do I need to book classes in advance?",
    answer: "Yes, we recommend booking your spot through the Schedule page since class sizes are limited.",
  },
  {
    question: "Is there a trial class?",
    answer: "Yes! Contact us or request a callback and we'll set up a trial session for you.",
  },
  {
    question: "How do I renew my membership?",
    answer: "Membership renewals are currently handled in person or over phone/WhatsApp — online payments are coming soon.",
  },
  {
    question: "Do you provide mats and equipment?",
    answer: "Yes, all equipment for Yoga, Zumba, and Bhangra classes is provided.",
  },
];
