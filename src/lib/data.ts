import {
  Stethoscope, Activity, PersonStanding, Baby, Smile,
  Hospital, PlusSquare, BusFront, Truck, Landmark, TreePine,
  Home, DoorOpen, Droplet, TriangleAlert, FireExtinguisher
} from 'lucide-react';

export const subCategoryMap: Record<string, { id: string, bn: string, en: string, icon: any }[]> = {
  doctor: [
    { id: "medicine", bn: "মেডিসিন বিশেষজ্ঞ", en: "Medicine Specialist", icon: Stethoscope },
    { id: "cardiology", bn: "হৃদরোগ (কার্ডিওলজি)", en: "Cardiologist", icon: Activity },
    { id: "gynae", bn: "গাইনী ও স্ত্রী রোগ", en: "Gynecologist", icon: PersonStanding },
    { id: "pediatrics", bn: "শিশু রোগ বিশেষজ্ঞ", en: "Pediatrics", icon: Baby },
    { id: "dental", bn: "দাঁতের ডাক্তার (ডেন্টাল)", en: "Dental Surgeon", icon: Smile }
  ],
  hospital: [
    { id: "govt", bn: "সরকারি হাসপাতাল", en: "Govt Hospitals", icon: Hospital },
    { id: "private", bn: "প্রাইভেট ক্লিনিক ও ডায়াগনস্টিক", en: "Private Clinics", icon: PlusSquare }
  ],
  bus: [
    { id: "dhaka", bn: "কালকিনি - ঢাকা রুট", en: "Kalkini to Dhaka", icon: BusFront },
    { id: "local", bn: "আঞ্চলিক ও লোকাল বাস", en: "Regional Routes", icon: Truck }
  ],
  places: [
    { id: "historical", bn: "ঐতিহাসিক স্থান", en: "Historical Places", icon: Landmark },
    { id: "parks", bn: "পার্ক ও বিনোদন কেন্দ্র", en: "Parks & Resorts", icon: TreePine }
  ],
  rent: [
    { id: "family", bn: "ফ্যামিলি বাসা ভাড়া", en: "Family House", icon: Home },
    { id: "mess", bn: "ছাত্র/ব্যাচেলর মেস", en: "Bachelor Mess", icon: DoorOpen }
  ],
  blood: [
    { id: "apos", bn: "A+ (এ পজিটিভ)", en: "A+ Donor", icon: Droplet },
    { id: "bpos", bn: "B+ (বি পজিটিভ)", en: "B+ Donor", icon: Droplet },
    { id: "opos", bn: "O+ (ও পজিটিভ)", en: "O+ Donor", icon: Droplet },
    { id: "neg", bn: "নেগেটিভ ব্লাড গ্রুপ", en: "Negative Groups", icon: TriangleAlert }
  ],
  fire: [
    { id: "station", bn: "ফায়ার স্টেশন কন্ট্রোল", en: "Fire Station", icon: FireExtinguisher }
  ]
};

export const defaultData: Record<string, Record<string, any[]>> = {
  doctor: {
    medicine: [
      {
        img: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150",
        title_bn: "ডাঃ মোঃ আনিসুর রহমান",
        title_en: "Dr. Anisur Rahman",
        degree_bn: "এমবিবিএস, এফসিপিএস (মেডিসিন)",
        degree_en: "MBBS, FCPS (Medicine)",
        location_bn: "কালকিনি জেনারেল হাসপাতাল, মাদারীপুর",
        location_en: "Kalkini General Hospital, Madaripur",
        map_url: "https://maps.google.com",
        contact: "01711000000"
      }
    ],
    cardiology: [], gynae: [], pediatrics: [], dental: []
  },
  hospital: {
    govt: [
      {
        img: "https://images.unsplash.com/photo-1587351021759-3e566b6af7cc?w=150",
        title_bn: "উপজেলা স্বাস্থ্য কমপ্লেক্স",
        title_en: "Upazila Health Complex",
        degree_bn: "৫০ শয্যা বিশিষ্ট উপজেলা হাসপাতাল",
        degree_en: "50 Bedded Govt Hospital",
        location_bn: "হাসপাতাল রোড, কালকিনি",
        location_en: "Hospital Road, Kalkini",
        map_url: "https://maps.google.com",
        contact: "01521000000"
      }
    ],
    private: []
  },
  bus: { dhaka: [], local: [] },
  places: { historical: [], parks: [] },
  rent: { family: [], mess: [] },
  blood: { apos: [], bpos: [], opos: [], neg: [] },
  fire: { station: [] }
};
