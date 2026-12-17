import React, { createContext, useContext, useEffect, useState } from 'react';

export interface MediaPhotoEntry {
  src: string;
  alt: string;
  caption?: string;
}

export interface MediaLeadershipEntry extends MediaPhotoEntry {
  letterScanSrc?: string;
}

export interface MediaFolderSection {
  slug: string;
  label: string;
  description: string;
  photos: MediaPhotoEntry[];
}

export interface MediaConfig {
  heroSlides: MediaPhotoEntry[];
  birthdayCard: MediaPhotoEntry;
  campusInfrastructure: {
    buildingCollage: MediaPhotoEntry;
    outdoorLawn: MediaPhotoEntry;
    plantation: MediaPhotoEntry;
    natureObservation: MediaPhotoEntry;
  };
  classes: {
    playgroup: { photos: MediaPhotoEntry[] };
    nursery: { photos: MediaPhotoEntry[] };
    kg: { photos: MediaPhotoEntry[] };
    prep: { photos: MediaPhotoEntry[] };
  };
  gallery: {
    celebrations: { photos: MediaPhotoEntry[] };
    'active-learning': { photos: MediaPhotoEntry[] };
    visits: { photos: MediaPhotoEntry[] };
  };
  messages: {
    vc: MediaLeadershipEntry;
    president: MediaLeadershipEntry;
    director: MediaLeadershipEntry;
  };
  staff: Record<string, MediaPhotoEntry>;
  council: Record<string, MediaPhotoEntry>;
  voices: Record<string, MediaPhotoEntry>;
  dbFolders?: Record<string, MediaFolderSection>;
}

/**
 * Default configuration identical to /public/media-config.json so the UI
 * renders immediately with zero flicker, and then automatically applies any
 * server-side edits from ./media-config.json at runtime.
 */
export const DEFAULT_MEDIA_CONFIG: MediaConfig = {
  heroSlides: [
    {
      src: './assets/images/gallery/celebrations-1.jpg',
      alt: 'Children performing on stage during the Campus Nursery School Annual Function',
      caption: 'Annual Function & Cultural Showcase',
    },
    {
      src: './assets/images/hero/campus-building-collage.jpg',
      alt: 'Campus Nursery School building exterior, jungle gym, and swings at University of Rajasthan Campus',
      caption: 'School Building, Jungle Gym & Outdoor Swings',
    },
    {
      src: './assets/images/hero/outdoor-hula-hoops.jpg',
      alt: 'Children playing with hula hoops on the lush green Campus Nursery School lawn with swings and slides',
      caption: 'Open Green Lawn & Outdoor Play Area',
    },
    {
      src: '/assets/aistudio/DSC_7907_ebc53116.JPG',
      alt: 'Children practicing guided yoga and meditation on mats inside the school activity hall',
      caption: 'Indoor Yoga, Meditation & Mindfulness Session',
    },
    {
      src: '/assets/aistudio/CNS-0-2023-11-05-21-08-33_4d391f0f.jpg',
      alt: 'Campus Nursery School faculty and staff gathered on stage during the Annual Function',
      caption: 'Annual Function Faculty & Staff Group',
    },
    {
      src: '/assets/aistudio/DSC_7840_30106712.JPG',
      alt: 'Children and teachers gathered on the lawn outside Campus Nursery School for morning assembly',
      caption: 'Morning Assembly & Prayer on Campus Lawn',
    },
    {
      src: '/assets/aistudio/NUR6-min_ed885655.jpg',
      alt: 'Young students standing beside a vibrant floral rangoli and ceremonial lamp in the school hall',
      caption: 'Festive Floral Rangoli & Celebration in Hall',
    },
    {
      src: '/assets/aistudio/DSC_7939_41f46587.JPG',
      alt: 'Students playing with colourful red and yellow tyres in front of the Campus Nursery School building',
      caption: 'Outdoor Tyre Play in Front of School Building',
    },
    {
      src: '/assets/aistudio/DSC_8259_ac3c65ac.JPG',
      alt: 'Director Dr. Ritu Dak and Campus Nursery School faculty standing at the school entrance',
      caption: 'Director & Faculty Team at Campus Entrance',
    },
    {
      src: '/assets/aistudio/WhatsApp_Image_2026-12-15_at_20.23.37_38d77657.jpeg',
      alt: 'Dr. Ritu Dak guiding young children with fresh tomatoes and herbs on a traditional grinding stone',
      caption: 'Hands-On Sensory & Culinary Activity Outdoors',
    },
  ],
  birthdayCard: {
    src: './assets/images/hero/birthday-playgroup.jpg',
    alt: 'Play Group (Phulwari) children standing beside a colourful rangoli in the school hall',
  },
  campusInfrastructure: {
    buildingCollage: {
      src: './assets/images/campus/campus-building-collage.jpg',
      alt: 'Campus Nursery School stone building and outdoor jungle gym and swings',
    },
    outdoorLawn: {
      src: './assets/images/campus/outdoor-hula-hoops.jpg',
      alt: 'Children engaged in outdoor physical play with hula hoops on the school lawn',
    },
    plantation: {
      src: './assets/images/campus/plantation-garden.jpg',
      alt: 'Children standing beside potted saplings during a campus plantation activity',
    },
    natureObservation: {
      src: './assets/images/campus/magnifying-nature.jpg',
      alt: 'Children exploring plants and soil on the campus lawn using magnifying glasses',
    },
  },
  classes: {
    playgroup: {
      photos: [
        {
          src: './assets/images/classes/class-playgroup.jpg',
          alt: 'Play Group (Phulwari) children standing beside a colourful rangoli in the school hall',
          caption: 'Play Group (Phulwari) Classroom & Activity Space',
        },
      ],
    },
    nursery: {
      photos: [
        {
          src: './assets/images/classes/class-nursery.jpg',
          alt: 'Nursery children sorting colourful balls into baskets during pre-arithmetic activity',
          caption: 'Nursery Pre-Arithmetic & Motor Readiness',
        },
      ],
    },
    kg: {
      photos: [
        {
          src: './assets/images/classes/class-kg.jpg',
          alt: 'KG students floating origami paper boats in the campus splash pool',
          caption: 'KG Active Learning & Splash Pool Activity',
        },
      ],
    },
    prep: {
      photos: [
        {
          src: './assets/images/classes/class-prep.jpg',
          alt: 'Prep students displaying craft sketchbooks in a spacious well-ventilated classroom',
          caption: 'Prep Classroom Readiness & Craft Work',
        },
      ],
    },
  },
  gallery: {
    celebrations: {
      photos: [
        {
          src: './assets/images/gallery/celebrations-1.jpg',
          alt: 'Children performing on stage in blue costumes during the Annual Function',
          caption: 'Annual Function Stage Performance',
        },
        {
          src: './assets/images/gallery/celebrations-2.jpg',
          alt: 'Students dancing in colourful outfits at the school Annual Function',
          caption: 'Cultural Group Showcase',
        },
        {
          src: './assets/images/gallery/celebrations-3.jpg',
          alt: 'Children dressed in traditional attire celebrating Janmashtami inside the Campus Nursery School hall',
          caption: 'Janmashtami Celebration in School Hall',
        },
      ],
    },
    'active-learning': {
      photos: [
        {
          src: './assets/images/gallery/active-1.jpg',
          alt: 'Young child holding colourful pink and green sorting baskets in the classroom',
          caption: 'Sorting & Motor Readiness Activity',
        },
        {
          src: './assets/images/gallery/active-2.jpg',
          alt: 'Children colouring thick-line alphabet worksheets with soft crayons at red tables',
          caption: 'Thick Soft Colour & Alphabet Practice',
        },
        {
          src: './assets/images/gallery/active-3-hula-hoops.jpg',
          alt: 'Children playing with hula hoops on the green playground lawn',
          caption: 'Outdoor Lawn & Movement Games',
        },
      ],
    },
    visits: {
      photos: [
        {
          src: './assets/images/gallery/visits-1.jpg',
          alt: 'Children standing beside a red Jaipur Fire Service engine during a safety visit',
          caption: 'Jaipur Fire Service Engine Visit',
        },
        {
          src: './assets/images/gallery/visits-2.jpg',
          alt: 'Fire safety officer showing protective gear to children and teachers',
          caption: 'Fire Safety Gear Demonstration',
        },
        {
          src: './assets/images/gallery/visits-3.jpg',
          alt: 'Children seated on mats observing a 108 Ambulance demonstration on school grounds',
          caption: '108 Emergency Ambulance Orientation',
        },
      ],
    },
  },
  messages: {
    vc: {
      src: './assets/images/messages/vc-letter-2026.jpg',
      letterScanSrc: './assets/images/messages/vc-letter-2026.jpg',
      alt: 'Official signed message letter from Prof. (Dr.) Bhagwati Prasad Saraswat',
    },
    president: {
      src: './assets/images/messages/president-ranju-mehta.jpg',
      alt: 'Mrs. Ranju Mehta, President, Campus School Society',
    },
    director: {
      src: '/assets/aistudio/desk_b9b220c9.png',
      alt: 'Dr. Ritu Dak, Director, Campus Nursery School',
    },
  },
  staff: {
    'ritu-dak': { src: '/assets/aistudio/desk_b9b220c9.png', alt: 'Dr. Ritu Dak' },
    'pooja-sharma': { src: './assets/images/staff/staff-pooja-sharma.jpg', alt: 'Mrs. Pooja Sharma' },
    'shabana-khan': { src: './assets/images/staff/staff-shabana-khan.jpg', alt: 'Mrs. Shabana Zafar Khan' },
    'pooja-charan': { src: './assets/images/staff/staff-pooja-charan.jpg', alt: 'Mrs. Pooja Charan' },
    'archna-tiwari': { src: './assets/images/staff/staff-archna-tiwari.jpg', alt: 'Mrs. Archna Tiwari' },
    'pratibha-dhakad': { src: './assets/images/staff/staff-pratibha-dhakad.jpg', alt: 'Mrs. Pratibha Dhakad' },
    'priya-daga': { src: './assets/images/staff/staff-priya-daga.jpg', alt: 'Mrs. Priya Daga' },
    'ramji-lal-sharma': { src: '', alt: 'Mr. Ramji Lal Sharma' },
  },
  council: {
    'alpana-kateja': { src: './assets/images/council/council-alpana-kateja.jpg', alt: 'Prof. Alpana Kateja' },
    'gj-unnithan': { src: './assets/images/council/council-gj-unnithan.jpg', alt: 'Mrs. G. J. Unnithan' },
    'ranju-mehta': { src: './assets/images/council/council-ranju-mehta.jpg', alt: 'Mrs. Ranju Mehta' },
    'rajesh-sharma': { src: './assets/images/council/council-rajesh-sharma.jpg', alt: 'Dr. Rajesh K. Sharma' },
    'darshan-narang': { src: './assets/images/council/council-darshan-narang.jpg', alt: 'Dr. Darshan Kaur Narang' },
    'girish-goyal': { src: './assets/images/council/council-girish-goyal.jpg', alt: 'Dr. Girish Goyal' },
    'ritu-dak': { src: '/assets/aistudio/desk_b9b220c9.png', alt: 'Dr. Ritu Dak' },
    'hc-bhartiya': { src: './assets/images/council/council-hc-bhartiya.jpg', alt: 'Prof. H. C. Bhartiya' },
    'kl-kamal': { src: './assets/images/council/council-kl-kamal.jpg', alt: 'Prof. K. L. Kamal' },
    'sk-pokharna': { src: './assets/images/council/council-sk-pokharna.jpg', alt: 'Mr. S. K. Pokharna' },
    'pj-john': { src: './assets/images/council/council-pj-john.jpg', alt: 'Prof. P. J. John' },
    'deepak-mahan': { src: './assets/images/council/council-deepak-mahan.jpg', alt: 'Mr. Deepak Mahan' },
    'shailendra-gupta': { src: './assets/images/council/council-shailendra-gupta.jpg', alt: 'Prof. Shailendra K. Gupta' },
    'pooja-sharma': { src: './assets/images/council/council-pooja-sharma.jpg', alt: 'Mrs. Pooja Sharma' },
    'teachers-rep-slot': { src: '', alt: "Teachers' Representative Slot" },
    'parents-rep-1': { src: '', alt: "Parents' Representative Slot 1" },
    'parents-rep-2': { src: '', alt: "Parents' Representative Slot 2" },
    'parents-rep-3': { src: '', alt: "Parents' Representative Slot 3" },
    'parents-rep-4': { src: '', alt: "Parents' Representative Slot 4" },
  },
  voices: {
    'agroneel-mandal': { src: './assets/images/voices/alumni-agroneel-mandal.jpg', alt: 'Agroneel Mandal' },
    'parangat-mittal': { src: './assets/images/voices/alumni-parangat-mittal.jpg', alt: 'Parangat Mittal' },
    vidushi: { src: './assets/images/voices/alumni-vidushi.jpg', alt: 'Vidushi' },
    'aditi-singh': { src: './assets/images/voices/alumni-aditi-singh.jpg', alt: 'Aditi Singh' },
    's-parimala': { src: './assets/images/voices/parent-s-parimala.jpg', alt: 'S Parimala IPS' },
    'rohit-jhalani': { src: './assets/images/voices/parent-rohit-jhalani.jpg', alt: 'Rohit Jhalani' },
  },
};

function mergeMediaConfig(remote: Partial<MediaConfig> | null | undefined): MediaConfig {
  if (!remote || typeof remote !== 'object') return DEFAULT_MEDIA_CONFIG;
  return {
    heroSlides:
      Array.isArray(remote.heroSlides) && remote.heroSlides.length > 0
        ? remote.heroSlides
        : DEFAULT_MEDIA_CONFIG.heroSlides,
    birthdayCard: remote.birthdayCard?.src ? remote.birthdayCard : DEFAULT_MEDIA_CONFIG.birthdayCard,
    campusInfrastructure: {
      ...DEFAULT_MEDIA_CONFIG.campusInfrastructure,
      ...(remote.campusInfrastructure ?? {}),
    },
    classes: {
      playgroup:
        remote.classes?.playgroup?.photos?.length
          ? remote.classes.playgroup
          : DEFAULT_MEDIA_CONFIG.classes.playgroup,
      nursery:
        remote.classes?.nursery?.photos?.length
          ? remote.classes.nursery
          : DEFAULT_MEDIA_CONFIG.classes.nursery,
      kg:
        remote.classes?.kg?.photos?.length
          ? remote.classes.kg
          : DEFAULT_MEDIA_CONFIG.classes.kg,
      prep:
        remote.classes?.prep?.photos?.length
          ? remote.classes.prep
          : DEFAULT_MEDIA_CONFIG.classes.prep,
    },
    gallery: {
      celebrations:
        remote.gallery?.celebrations?.photos?.length
          ? remote.gallery.celebrations
          : DEFAULT_MEDIA_CONFIG.gallery.celebrations,
      'active-learning':
        remote.gallery?.['active-learning']?.photos?.length
          ? remote.gallery['active-learning']
          : DEFAULT_MEDIA_CONFIG.gallery['active-learning'],
      visits:
        remote.gallery?.visits?.photos?.length
          ? remote.gallery.visits
          : DEFAULT_MEDIA_CONFIG.gallery.visits,
    },
    messages: {
      vc: { ...DEFAULT_MEDIA_CONFIG.messages.vc, ...(remote.messages?.vc ?? {}) },
      president: { ...DEFAULT_MEDIA_CONFIG.messages.president, ...(remote.messages?.president ?? {}) },
      director: { ...DEFAULT_MEDIA_CONFIG.messages.director, ...(remote.messages?.director ?? {}) },
    },
    staff: { ...DEFAULT_MEDIA_CONFIG.staff, ...(remote.staff ?? {}) },
    council: { ...DEFAULT_MEDIA_CONFIG.council, ...(remote.council ?? {}) },
    voices: { ...DEFAULT_MEDIA_CONFIG.voices, ...(remote.voices ?? {}) },
  };
}

interface ApiMediaResponse {
  sections?: { slug: string; label: string; description: string }[];
  folders?: Record<
    string,
    { id: number; section_folder: string; image_url: string; caption: string }[]
  >;
}

function mergeDatabaseMedia(base: MediaConfig, apiData: ApiMediaResponse | null): MediaConfig {
  if (!apiData || !apiData.folders) return base;
  const toEntries = (slug: string): MediaPhotoEntry[] => {
    const rows = apiData.folders?.[slug] ?? [];
    return rows.map((row) => ({
      src: row.image_url,
      alt: row.caption || `Campus Nursery School (${slug})`,
      caption: row.caption || undefined,
    }));
  };

  const frontPagePhotos = toEntries('front-page');
  const playgroupPhotos = toEntries('playgroup');
  const nurseryPhotos = toEntries('nursery');
  const kgPhotos = toEntries('kg');
  const prepPhotos = toEntries('prep');

  const dbFolders: Record<string, MediaFolderSection> = {};
  for (const sec of apiData.sections ?? []) {
    dbFolders[sec.slug] = {
      slug: sec.slug,
      label: sec.label,
      description: sec.description,
      photos: toEntries(sec.slug),
    };
  }
  for (const slug of Object.keys(apiData.folders)) {
    if (!dbFolders[slug]) {
      dbFolders[slug] = {
        slug,
        label: slug,
        description: '',
        photos: toEntries(slug),
      };
    }
  }

  return {
    ...base,
    heroSlides: frontPagePhotos.length > 0 ? frontPagePhotos : base.heroSlides,
    classes: {
      playgroup: playgroupPhotos.length > 0 ? { photos: playgroupPhotos } : base.classes.playgroup,
      nursery: nurseryPhotos.length > 0 ? { photos: nurseryPhotos } : base.classes.nursery,
      kg: kgPhotos.length > 0 ? { photos: kgPhotos } : base.classes.kg,
      prep: prepPhotos.length > 0 ? { photos: prepPhotos } : base.classes.prep,
    },
    dbFolders,
  };
}

const MediaConfigContext = createContext<MediaConfig>(DEFAULT_MEDIA_CONFIG);
const MediaRefreshContext = createContext<() => Promise<void>>(async () => {});

export const MediaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [media, setMedia] = useState<MediaConfig>(DEFAULT_MEDIA_CONFIG);

  const loadAllMedia = async () => {
    let baseConfig = DEFAULT_MEDIA_CONFIG;
    try {
      const staticRes = await fetch('/media-config.json', { cache: 'no-store' });
      if (staticRes.ok) {
        const json = (await staticRes.json()) as Partial<MediaConfig>;
        baseConfig = mergeMediaConfig(json);
      }
    } catch {
      // keep bundled defaults
    }

    try {
      const apiRes = await fetch('/api/media', { cache: 'no-store' });
      if (apiRes.ok) {
        const apiJson = (await apiRes.json()) as ApiMediaResponse;
        baseConfig = mergeDatabaseMedia(baseConfig, apiJson);
      }
    } catch {
      // keep static fallback if API unavailable
    }

    setMedia(baseConfig);
  };

  useEffect(() => {
    void loadAllMedia();
  }, []);

  return React.createElement(
    MediaRefreshContext.Provider,
    { value: loadAllMedia },
    React.createElement(MediaConfigContext.Provider, { value: media }, children)
  );
};

export function useMediaConfig(): MediaConfig {
  return useContext(MediaConfigContext);
}

export function useRefreshMedia(): () => Promise<void> {
  return useContext(MediaRefreshContext);
}
