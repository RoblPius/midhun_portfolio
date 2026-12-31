// Generated from the "Portfolio stuff" Google Drive folder.
// Fill in `year`, `role` and `tools` for each project; empty ones are hidden on the page.

/** cutout: transparent PNG shown with padding and object-fit: contain, on a light or dark backdrop. */
export type Img = { src: string; thumb: string; w: number; h: number; cutout?: 'light' | 'dark' };
export type Preset = 'ring' | 'roll' | 'grid' | 'field' | 'trail' | 'reveal';
export type Project = {
  id: string;
  title: string;
  category: string;
  year: string;
  preset: Preset;
  description: string;
  role: string;
  tools: string[];
  cover: Img;
  images: Img[];
  /** Shown nested under this project in the Work list */
  parent?: string;
  /** Front and back renders, shown as a turnable 3D piece above the gallery */
  model?: { front: string; back: string; w: number; h: number };
};

export const projects: Project[] = [
  {
    "id": "branding",
    "title": "Brand Campaigns",
    "category": "Social & ad creatives",
    "year": "",
    "preset": "grid",
    "description": "Social and ad creatives for food, fashion and lifestyle brands, made to stop the scroll.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/branding/03.webp",
      "thumb": "/images/projects/branding/03-t.webp",
      "w": 1452,
      "h": 1800
    },
    "images": [
      {
        "src": "/images/projects/branding/01.webp",
        "thumb": "/images/projects/branding/01-t.webp",
        "w": 1800,
        "h": 1350
      },
      {
        "src": "/images/projects/branding/02.webp",
        "thumb": "/images/projects/branding/02-t.webp",
        "w": 1536,
        "h": 1536
      },
      {
        "src": "/images/projects/branding/03.webp",
        "thumb": "/images/projects/branding/03-t.webp",
        "w": 1452,
        "h": 1800
      },
      {
        "src": "/images/projects/branding/04.webp",
        "thumb": "/images/projects/branding/04-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/branding/05.webp",
        "thumb": "/images/projects/branding/05-t.webp",
        "w": 1452,
        "h": 1800
      },
      {
        "src": "/images/projects/branding/06.webp",
        "thumb": "/images/projects/branding/06-t.webp",
        "w": 1024,
        "h": 1220
      },
      {
        "src": "/images/projects/branding/07.webp",
        "thumb": "/images/projects/branding/07-t.webp",
        "w": 1440,
        "h": 1800
      }
    ]
  },
  {
    "id": "alpha-dox",
    "title": "Alpha Dox",
    "category": "Pet food campaign",
    "year": "",
    "preset": "ring",
    "description": "A poster campaign for Alpha Dox, a premium dog food brand: bold headlines, cinematic dog portraits and a vintage-label identity.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/alpha-sox/07.webp",
      "thumb": "/images/projects/alpha-sox/07-t.webp",
      "w": 1450,
      "h": 1800
    },
    "images": [
      {
        "src": "/images/projects/alpha-sox/01.webp",
        "thumb": "/images/projects/alpha-sox/01-t.webp",
        "w": 1080,
        "h": 1350
      },
      {
        "src": "/images/projects/alpha-sox/02.webp",
        "thumb": "/images/projects/alpha-sox/02-t.webp",
        "w": 1079,
        "h": 1350
      },
      {
        "src": "/images/projects/alpha-sox/03.webp",
        "thumb": "/images/projects/alpha-sox/03-t.webp",
        "w": 1080,
        "h": 1350
      },
      {
        "src": "/images/projects/alpha-sox/04.webp",
        "thumb": "/images/projects/alpha-sox/04-t.webp",
        "w": 1080,
        "h": 1350
      },
      {
        "src": "/images/projects/alpha-sox/05.webp",
        "thumb": "/images/projects/alpha-sox/05-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/06.webp",
        "thumb": "/images/projects/alpha-sox/06-t.webp",
        "w": 1441,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/07.webp",
        "thumb": "/images/projects/alpha-sox/07-t.webp",
        "w": 1450,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/08.webp",
        "thumb": "/images/projects/alpha-sox/08-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/09.webp",
        "thumb": "/images/projects/alpha-sox/09-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/10.webp",
        "thumb": "/images/projects/alpha-sox/10-t.webp",
        "w": 1350,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/11.webp",
        "thumb": "/images/projects/alpha-sox/11-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/12.webp",
        "thumb": "/images/projects/alpha-sox/12-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/alpha-sox/13.webp",
        "thumb": "/images/projects/alpha-sox/13-t.webp",
        "w": 1344,
        "h": 1800
      }
    ],
    "parent": "branding"
  },
  {
    "id": "camp-brew-coffee",
    "title": "Camp Brew Coffee",
    "category": "Café identity",
    "year": "",
    "preset": "reveal",
    "description": "Identity for a campfire-inspired café: emblem logo, cup and packaging mockups and storefront signage.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/camp-brew-coffee/03.webp",
      "thumb": "/images/projects/camp-brew-coffee/03-t.webp",
      "w": 1800,
      "h": 1800,
      "cutout": "dark"
    },
    "images": [
      {
        "src": "/images/projects/camp-brew-coffee/01.webp",
        "thumb": "/images/projects/camp-brew-coffee/01-t.webp",
        "w": 1200,
        "h": 1800
      },
      {
        "src": "/images/projects/camp-brew-coffee/02.webp",
        "thumb": "/images/projects/camp-brew-coffee/02-t.webp",
        "w": 1800,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/camp-brew-coffee/03.webp",
        "thumb": "/images/projects/camp-brew-coffee/03-t.webp",
        "w": 1800,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/camp-brew-coffee/04.webp",
        "thumb": "/images/projects/camp-brew-coffee/04-t.webp",
        "w": 1800,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/camp-brew-coffee/05.webp",
        "thumb": "/images/projects/camp-brew-coffee/05-t.webp",
        "w": 1800,
        "h": 1350,
        "cutout": "light"
      },
      {
        "src": "/images/projects/camp-brew-coffee/06.webp",
        "thumb": "/images/projects/camp-brew-coffee/06-t.webp",
        "w": 1800,
        "h": 1350
      },
      {
        "src": "/images/projects/camp-brew-coffee/07.webp",
        "thumb": "/images/projects/camp-brew-coffee/07-t.webp",
        "w": 1800,
        "h": 1800,
        "cutout": "light"
      }
    ],
    "parent": "branding"
  },
  {
    "id": "holo",
    "title": "Holo",
    "category": "Streetwear branding",
    "year": "",
    "preset": "trail",
    "description": "Streetwear branding carried across caps, bucket hats, tees, tags and packaging.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/holo/07.webp",
      "thumb": "/images/projects/holo/07-t.webp",
      "w": 1800,
      "h": 1507
    },
    "images": [
      {
        "src": "/images/projects/holo/01.webp",
        "thumb": "/images/projects/holo/01-t.webp",
        "w": 1800,
        "h": 1200,
        "cutout": "light"
      },
      {
        "src": "/images/projects/holo/02.webp",
        "thumb": "/images/projects/holo/02-t.webp",
        "w": 1800,
        "h": 1013
      },
      {
        "src": "/images/projects/holo/03.webp",
        "thumb": "/images/projects/holo/03-t.webp",
        "w": 1800,
        "h": 1200,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/holo/04.webp",
        "thumb": "/images/projects/holo/04-t.webp",
        "w": 1800,
        "h": 1200
      },
      {
        "src": "/images/projects/holo/05.webp",
        "thumb": "/images/projects/holo/05-t.webp",
        "w": 1800,
        "h": 1200,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/holo/06.webp",
        "thumb": "/images/projects/holo/06-t.webp",
        "w": 1800,
        "h": 1390,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/holo/07.webp",
        "thumb": "/images/projects/holo/07-t.webp",
        "w": 1800,
        "h": 1507
      },
      {
        "src": "/images/projects/holo/08.webp",
        "thumb": "/images/projects/holo/08-t.webp",
        "w": 1800,
        "h": 1507,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/holo/09.webp",
        "thumb": "/images/projects/holo/09-t.webp",
        "w": 1800,
        "h": 1507,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/holo/10.webp",
        "thumb": "/images/projects/holo/10-t.webp",
        "w": 1800,
        "h": 1507,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/holo/11.webp",
        "thumb": "/images/projects/holo/11-t.webp",
        "w": 1800,
        "h": 1507,
        "cutout": "light"
      },
      {
        "src": "/images/projects/holo/12.webp",
        "thumb": "/images/projects/holo/12-t.webp",
        "w": 1800,
        "h": 1543
      }
    ],
    "parent": "branding"
  },
  {
    "id": "backtrack",
    "title": "Backtrack",
    "category": "Apparel branding",
    "year": "",
    "preset": "reveal",
    "description": "A lettering-led identity for an apparel label, carried across stickers, woven labels, bags and caps.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/backtrack/01.webp",
      "thumb": "/images/projects/backtrack/01-t.webp",
      "w": 1800,
      "h": 1800
    },
    "images": [
      {
        "src": "/images/projects/backtrack/01.webp",
        "thumb": "/images/projects/backtrack/01-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/02.webp",
        "thumb": "/images/projects/backtrack/02-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/03.webp",
        "thumb": "/images/projects/backtrack/03-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/04.webp",
        "thumb": "/images/projects/backtrack/04-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/05.webp",
        "thumb": "/images/projects/backtrack/05-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/06.webp",
        "thumb": "/images/projects/backtrack/06-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/07.webp",
        "thumb": "/images/projects/backtrack/07-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/backtrack/08.webp",
        "thumb": "/images/projects/backtrack/08-t.webp",
        "w": 1800,
        "h": 1800
      }
    ],
    "parent": "branding"
  },
  {
    "id": "avira",
    "title": "Avira Hotels",
    "category": "Hospitality identity",
    "year": "",
    "preset": "field",
    "description": "Gold-foil identity for a luxury hotel brand, carried across robes, slippers, cutlery, napkins and door hangers.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/avira/brand-04.webp",
      "thumb": "/images/projects/avira/brand-04-t.webp",
      "w": 1800,
      "h": 1800
    },
    "images": [
      {
        "src": "/images/projects/avira/brand-01.webp",
        "thumb": "/images/projects/avira/brand-01-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-03.webp",
        "thumb": "/images/projects/avira/brand-03-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-02.webp",
        "thumb": "/images/projects/avira/brand-02-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-04.webp",
        "thumb": "/images/projects/avira/brand-04-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-05.webp",
        "thumb": "/images/projects/avira/brand-05-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-06.webp",
        "thumb": "/images/projects/avira/brand-06-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-07.webp",
        "thumb": "/images/projects/avira/brand-07-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/avira/brand-08.webp",
        "thumb": "/images/projects/avira/brand-08-t.webp",
        "w": 1800,
        "h": 1800
      }
    ],
    "parent": "branding"
  },
  {
    "id": "logos",
    "title": "Logofolio",
    "category": "Logo design",
    "year": "",
    "preset": "reveal",
    "description": "A selection of logos designed for clients and side projects.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/logos/02.webp",
      "thumb": "/images/projects/logos/02-t.webp",
      "w": 1800,
      "h": 1800,
      "cutout": "dark"
    },
    "images": [
      {
        "src": "/images/projects/logos/01.webp",
        "thumb": "/images/projects/logos/01-t.webp",
        "w": 1800,
        "h": 1528,
        "cutout": "light"
      },
      {
        "src": "/images/projects/logos/02.webp",
        "thumb": "/images/projects/logos/02-t.webp",
        "w": 1800,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/logos/03.webp",
        "thumb": "/images/projects/logos/03-t.webp",
        "w": 1372,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/logos/04.webp",
        "thumb": "/images/projects/logos/04-t.webp",
        "w": 1800,
        "h": 1052,
        "cutout": "light"
      },
      {
        "src": "/images/projects/logos/05.webp",
        "thumb": "/images/projects/logos/05-t.webp",
        "w": 1800,
        "h": 677,
        "cutout": "light"
      },
      {
        "src": "/images/projects/logos/06.webp",
        "thumb": "/images/projects/logos/06-t.webp",
        "w": 1800,
        "h": 1036,
        "cutout": "dark"
      }
    ]
  },
  {
    "id": "movie",
    "title": "Movie Posters",
    "category": "Film key art",
    "year": "",
    "preset": "roll",
    "description": "Key art and title treatments for films, from moody character portraits to bold typographic one-sheets.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/movie/13.webp",
      "thumb": "/images/projects/movie/13-t.webp",
      "w": 1440,
      "h": 1800
    },
    "images": [
      {
        "src": "/images/projects/movie/01.webp",
        "thumb": "/images/projects/movie/01-t.webp",
        "w": 1293,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/02.webp",
        "thumb": "/images/projects/movie/02-t.webp",
        "w": 1225,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/03.webp",
        "thumb": "/images/projects/movie/03-t.webp",
        "w": 1200,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/04.webp",
        "thumb": "/images/projects/movie/04-t.webp",
        "w": 1800,
        "h": 1200
      },
      {
        "src": "/images/projects/movie/05.webp",
        "thumb": "/images/projects/movie/05-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/06.webp",
        "thumb": "/images/projects/movie/06-t.webp",
        "w": 1295,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/07.webp",
        "thumb": "/images/projects/movie/07-t.webp",
        "w": 1285,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/08.webp",
        "thumb": "/images/projects/movie/08-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/09.webp",
        "thumb": "/images/projects/movie/09-t.webp",
        "w": 1200,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/10.webp",
        "thumb": "/images/projects/movie/10-t.webp",
        "w": 1200,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/11.webp",
        "thumb": "/images/projects/movie/11-t.webp",
        "w": 1285,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/12.webp",
        "thumb": "/images/projects/movie/12-t.webp",
        "w": 1350,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/13.webp",
        "thumb": "/images/projects/movie/13-t.webp",
        "w": 1440,
        "h": 1800
      },
      {
        "src": "/images/projects/movie/14.webp",
        "thumb": "/images/projects/movie/14-t.webp",
        "w": 1440,
        "h": 1800
      }
    ]
  },
  {
    "id": "t-shirt",
    "title": "T-Shirt Graphics",
    "category": "Apparel design",
    "year": "",
    "preset": "ring",
    "description": "Graphic tees and apparel artwork, from type-led prints to illustrated back pieces.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/t-shirt/13.webp",
      "thumb": "/images/projects/t-shirt/13-t.webp",
      "w": 1012,
      "h": 1800,
      "cutout": "dark"
    },
    "images": [
      {
        "src": "/images/projects/t-shirt/01.webp",
        "thumb": "/images/projects/t-shirt/01-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/t-shirt/02.webp",
        "thumb": "/images/projects/t-shirt/02-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/t-shirt/03.webp",
        "thumb": "/images/projects/t-shirt/03-t.webp",
        "w": 864,
        "h": 1152
      },
      {
        "src": "/images/projects/t-shirt/04.webp",
        "thumb": "/images/projects/t-shirt/04-t.webp",
        "w": 1221,
        "h": 1800
      },
      {
        "src": "/images/projects/t-shirt/05.webp",
        "thumb": "/images/projects/t-shirt/05-t.webp",
        "w": 1221,
        "h": 1800
      },
      {
        "src": "/images/projects/t-shirt/06.webp",
        "thumb": "/images/projects/t-shirt/06-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/t-shirt/07.webp",
        "thumb": "/images/projects/t-shirt/07-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/t-shirt/08.webp",
        "thumb": "/images/projects/t-shirt/08-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/t-shirt/09.webp",
        "thumb": "/images/projects/t-shirt/09-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/t-shirt/10.webp",
        "thumb": "/images/projects/t-shirt/10-t.webp",
        "w": 1800,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/t-shirt/11.webp",
        "thumb": "/images/projects/t-shirt/11-t.webp",
        "w": 1800,
        "h": 1440,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/t-shirt/12.webp",
        "thumb": "/images/projects/t-shirt/12-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "light"
      },
      {
        "src": "/images/projects/t-shirt/13.webp",
        "thumb": "/images/projects/t-shirt/13-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "dark"
      },
      {
        "src": "/images/projects/t-shirt/14.webp",
        "thumb": "/images/projects/t-shirt/14-t.webp",
        "w": 1012,
        "h": 1800,
        "cutout": "dark"
      }
    ],
    "model": {
      "front": "/images/tee/front.webp",
      "back": "/images/tee/back.webp",
      "w": 1025,
      "h": 1200
    }
  },
  {
    "id": "artwork",
    "title": "Artwork",
    "category": "Digital illustration",
    "year": "",
    "preset": "field",
    "description": "Personal digital illustrations exploring faith, music and pop culture through texture, light and colour.",
    "role": "",
    "tools": [],
    "cover": {
      "src": "/images/projects/artwork/01.webp",
      "thumb": "/images/projects/artwork/01-t.webp",
      "w": 1800,
      "h": 1800
    },
    "images": [
      // {
      //   "src": "/images/projects/artwork/02.webp",
      //   "thumb": "/images/projects/artwork/02-t.webp",
      //   "w": 1012,
      //   "h": 1800
      // },
      {
        "src": "/images/projects/artwork/03.webp",
        "thumb": "/images/projects/artwork/03-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/artwork/04.webp",
        "thumb": "/images/projects/artwork/04-t.webp",
        "w": 1200,
        "h": 1200
      },
      {
        "src": "/images/projects/artwork/05.webp",
        "thumb": "/images/projects/artwork/05-t.webp",
        "w": 1080,
        "h": 1080
      },
      {
        "src": "/images/projects/artwork/06.webp",
        "thumb": "/images/projects/artwork/06-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/artwork/07.webp",
        "thumb": "/images/projects/artwork/07-t.webp",
        "w": 1080,
        "h": 1080
      },
      {
        "src": "/images/projects/artwork/08.webp",
        "thumb": "/images/projects/artwork/08-t.webp",
        "w": 1800,
        "h": 1200
      },
      {
        "src": "/images/projects/artwork/09.webp",
        "thumb": "/images/projects/artwork/09-t.webp",
        "w": 1800,
        "h": 1800
      },
      // {
      //   "src": "/images/projects/artwork/10.webp",
      //   "thumb": "/images/projects/artwork/10-t.webp",
      //   "w": 1440,
      //   "h": 1800
      // },
      {
        "src": "/images/projects/artwork/11.webp",
        "thumb": "/images/projects/artwork/11-t.webp",
        "w": 1800,
        "h": 1800
      },
      // {
      //   "src": "/images/projects/artwork/12.webp",
      //   "thumb": "/images/projects/artwork/12-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      // {
      //   "src": "/images/projects/artwork/13.webp",
      //   "thumb": "/images/projects/artwork/13-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      // {
      //   "src": "/images/projects/artwork/14.webp",
      //   "thumb": "/images/projects/artwork/14-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      // {
      //   "src": "/images/projects/artwork/15.webp",
      //   "thumb": "/images/projects/artwork/15-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      // {
      //   "src": "/images/projects/artwork/16.webp",
      //   "thumb": "/images/projects/artwork/16-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      // {
      //   "src": "/images/projects/artwork/17.webp",
      //   "thumb": "/images/projects/artwork/17-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      // {
      //   "src": "/images/projects/artwork/18.webp",
      //   "thumb": "/images/projects/artwork/18-t.webp",
      //   "w": 1080,
      //   "h": 1380
      // },
      {
        "src": "/images/projects/artwork/19.webp",
        "thumb": "/images/projects/artwork/19-t.webp",
        "w": 1080,
        "h": 1380
      },
      // {
      //   "src": "/images/projects/artwork/20.webp",
      //   "thumb": "/images/projects/artwork/20-t.webp",
      //   "w": 1000,
      //   "h": 1000
      // },
      {
        "src": "/images/projects/artwork/21.webp",
        "thumb": "/images/projects/artwork/21-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/artwork/22.webp",
        "thumb": "/images/projects/artwork/22-t.webp",
        "w": 1200,
        "h": 1500
      },
      // {
      //   "src": "/images/projects/artwork/23.webp",
      //   "thumb": "/images/projects/artwork/23-t.webp",
      //   "w": 1350,
      //   "h": 1800,
      //   "cutout": "dark"
      // },
      {
        "src": "/images/projects/artwork/24.webp",
        "thumb": "/images/projects/artwork/24-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/artwork/25.webp",
        "thumb": "/images/projects/artwork/25-t.webp",
        "w": 1800,
        "h": 1251
      },
      {
        "src": "/images/projects/artwork/26.webp",
        "thumb": "/images/projects/artwork/26-t.webp",
        "w": 1080,
        "h": 1080
      },
      {
        "src": "/images/projects/artwork/27.webp",
        "thumb": "/images/projects/artwork/27-t.webp",
        "w": 1800,
        "h": 1800
      },
      {
        "src": "/images/projects/artwork/28.webp",
        "thumb": "/images/projects/artwork/28-t.webp",
        "w": 1800,
        "h": 1800
      }
      //   {
      //     "src": "/images/projects/artwork/29.webp",
      //     "thumb": "/images/projects/artwork/29-t.webp",
      //     "w": 1080,
      //     "h": 1380
      //   }
    ]
  }
];
