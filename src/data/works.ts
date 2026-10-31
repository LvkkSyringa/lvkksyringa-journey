/* ══════════════════════════════════════════════════════════
   数据模型 & 作品
   摄影条目由 scripts/ingest-photo.mjs 追加；此文件为当前数据源
   ══════════════════════════════════════════════════════════ */

export interface Work {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image?: string;
  itchUrl?: string;
  availability?: string;
  metadata?: Record<string, string>;
}

export interface Constellation {
  id: string;
  name: string;
  nameCN: string;
  works: Work[];
  cx: number;
  cy: number;
}

/* ── 摄影作品 ── */
const photoWorks: Work[] = 
[
  {
    "id": "photo-202406201",
    "title": "Sweat and Iron 汗与钢铁",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202406201.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/400",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202406202",
    "title": "Golden Brocade 金锦缎",
    "description": "Shanghai, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202406202.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/640",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202406203",
    "title": "Bustling Canvas 画中繁华",
    "description": "Shanghai, China",
    "tags": [
      "Landscape",
      "Street",
      "Portrait"
    ],
    "image": "/images/202406203.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/3.2",
      "Shutter": "1/125",
      "ISO": "800",
      "Focal": "39mm"
    }
  },
  {
    "id": "photo-202407291",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202407291.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/500",
      "ISO": "3200",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202408161",
    "title": "Rising 上升的",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202408161.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/500",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202408191",
    "title": "Finality 终末",
    "description": "Japan",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202408191.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071"
    }
  },
  {
    "id": "photo-202408201",
    "title": "",
    "description": "Japan",
    "tags": [
      "Street",
      "Landscape"
    ],
    "image": "/images/202408201.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/8",
      "Shutter": "1/500",
      "ISO": "100",
      "Focal": "145mm"
    }
  },
  {
    "id": "photo-202408202",
    "title": "",
    "description": "Japan",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202408202.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/400",
      "ISO": "400",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202408211",
    "title": "",
    "description": "Japan",
    "tags": [
      "Landscape",
      "Architecture"
    ],
    "image": "/images/202408211.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/500",
      "ISO": "200",
      "Focal": "169mm"
    }
  },
  {
    "id": "photo-202408221",
    "title": "",
    "description": "Japan",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202408221.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/640",
      "ISO": "100",
      "Focal": "148mm"
    }
  },
  {
    "id": "photo-202408222",
    "title": "",
    "description": "Japan",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202408222.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/320",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202408271",
    "title": "Voyager 远行的孤舟",
    "description": "Japan",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202408271.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071"
    }
  },
  {
    "id": "photo-202408272",
    "title": "",
    "description": "Japan",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202408272.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/4.5",
      "Shutter": "1/100",
      "ISO": "100",
      "Focal": "89mm"
    }
  },
  {
    "id": "photo-202410031",
    "title": "Origin 原初",
    "description": "Ningbo, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202410031.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/2.8",
      "Shutter": "1/800",
      "ISO": "100",
      "Focal": "28mm"
    }
  },
  {
    "id": "photo-202411211",
    "title": "The Last Bird I 最后的飞鸟 I",
    "description": "Shanghai, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202411211.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/2000",
      "ISO": "100",
      "Focal": "191mm"
    }
  },
  {
    "id": "photo-202411212",
    "title": "The Last Bird II 最后的飞鸟 II",
    "description": "Shanghai, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202411212.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/1600",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202411213",
    "title": "The Last Bird III 最后的飞鸟 III",
    "description": "Shanghai, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202411213.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/10",
      "Shutter": "1/640",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202501301",
    "title": "Reflection 折光溢彩",
    "description": "Shanghai, China",
    "tags": [
      "Architecture",
      "Street"
    ],
    "image": "/images/202501301.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/125",
      "ISO": "640",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202502101",
    "title": "",
    "description": "Guangdong, China",
    "tags": [
      "Landscape",
      "Street",
      "Architecture"
    ],
    "image": "/images/202502101.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/80",
      "ISO": "100",
      "Focal": "59mm"
    }
  },
  {
    "id": "photo-202503201",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202503201.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/320",
      "ISO": "100",
      "Focal": "175mm"
    }
  },
  {
    "id": "photo-202503202",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202503202.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202504041",
    "title": "Shape of Wind 风之形",
    "description": "",
    "tags": [
      "Street"
    ],
    "image": "/images/202504041.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/6",
      "ISO": "800",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202505171",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202505171.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/500",
      "ISO": "400",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202505172",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202505172.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/200",
      "ISO": "800",
      "Focal": "162mm"
    }
  },
  {
    "id": "photo-202505173",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202505173.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "28-200mm F2.8-5.6 A071",
      "Aperture": "f/5.6",
      "Shutter": "1/200",
      "ISO": "800",
      "Focal": "189mm"
    }
  },
  {
    "id": "photo-202506051",
    "title": "The Sky Sea 倒悬之海",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506051.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/250",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506131",
    "title": "Pulse 脉搏",
    "description": "Chongqing, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202506131.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/80",
      "ISO": "800",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506132",
    "title": "",
    "description": "Chongqing, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202506132.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/125",
      "ISO": "1000",
      "Focal": "128mm"
    }
  },
  {
    "id": "photo-202506141",
    "title": "Edge of Sunset I 暮色一线之间 I",
    "description": "Paris, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506141.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/200",
      "ISO": "500",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506142",
    "title": "Edge of Sunset II 暮色一线之间 II",
    "description": "Paris, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506142.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/200",
      "ISO": "800",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506143",
    "title": "Edge of Sunset III 暮色一线之间 III",
    "description": "Paris, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506143.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/250",
      "ISO": "800",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506144",
    "title": "",
    "description": "Paris, France",
    "tags": [
      "Street"
    ],
    "image": "/images/202506144.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/320",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506151",
    "title": "",
    "description": "Manche, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506151.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/8",
      "Shutter": "1/500",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506152",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506152.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/320",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506153",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506153.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/800",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506154",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506154.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/4",
      "Shutter": "1/1600",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506155",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506155.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/6.3",
      "Shutter": "1/80",
      "ISO": "100",
      "Focal": "127mm"
    }
  },
  {
    "id": "photo-202506156",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506156.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/800",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506157",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506157.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/320",
      "ISO": "640",
      "Focal": "87mm"
    }
  },
  {
    "id": "photo-202506158",
    "title": "",
    "description": "Etretat, France",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506158.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/200",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506161",
    "title": "",
    "description": "",
    "tags": [
      "Portrait",
      "Street"
    ],
    "image": "/images/202506161.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202506182",
    "title": "Belief on the Peak 山巅的信仰",
    "description": "",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202506182.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G",
      "Aperture": "f/6.3",
      "Shutter": "1/320",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506190",
    "title": "Eternal Parting 鹊桥",
    "description": "St. Wolfgang, Austria",
    "tags": [
      "Astro"
    ],
    "image": "/images/202506190.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202506191",
    "title": "Twilight 暮光",
    "description": "Vienna, Austria",
    "tags": [
      "Portrait",
      "Street"
    ],
    "image": "/images/202506191.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202506192",
    "title": "Across the Horizon 落九天",
    "description": "St. Wolfgang, Austria",
    "tags": [
      "Astro"
    ],
    "image": "/images/202506192.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202506193",
    "title": "",
    "description": "",
    "tags": [
      "Architecture",
      "Street"
    ],
    "image": "/images/202506193.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/80",
      "ISO": "1250",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506194",
    "title": "",
    "description": "",
    "tags": [
      "Street",
      "Wildlife"
    ],
    "image": "/images/202506194.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/2000",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506195",
    "title": "Falling Destiny 陨落",
    "description": "Vienna, Austria",
    "tags": [
      "Landscape",
      "Street",
      "Architecture"
    ],
    "image": "/images/202506195.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/10",
      "Shutter": "1/2000",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506196",
    "title": "",
    "description": "",
    "tags": [
      "Architecture"
    ],
    "image": "/images/202506196.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/160",
      "ISO": "2000",
      "Focal": "118mm"
    }
  },
  {
    "id": "photo-202506197",
    "title": "",
    "description": "",
    "tags": [
      "Architecture"
    ],
    "image": "/images/202506197.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/800",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202506201",
    "title": "",
    "description": "Budapest, Hungary",
    "tags": [
      "Street",
      "Architecture"
    ],
    "image": "/images/202506201.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/2.8",
      "Shutter": "1/2500",
      "ISO": "100",
      "Focal": "147mm"
    }
  },
  {
    "id": "photo-202506241",
    "title": "",
    "description": "Cologne, Germany",
    "tags": [
      "Street"
    ],
    "image": "/images/202506241.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G",
      "Aperture": "f/4",
      "Shutter": "1/1000",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202506242",
    "title": "",
    "description": "Cologne, Germany",
    "tags": [
      "Architecture",
      "Street"
    ],
    "image": "/images/202506242.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G",
      "Aperture": "f/5.6",
      "Shutter": "1/100",
      "ISO": "100",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202508241",
    "title": "Night City 夜之城",
    "description": "Hong Kong, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202508241.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202508261",
    "title": "Dolphin 海豚",
    "description": "Guangdong, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202508261.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G",
      "Aperture": "f/4",
      "Shutter": "1/80",
      "ISO": "400",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202508271",
    "title": "Breath of the Sky 天空的呼吸",
    "description": "Guangdong, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202508271.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202509081",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202509081.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "SIGMA 150-600mm F5-6.3 DG DN OS",
      "Focal": "600mm"
    }
  },
  {
    "id": "photo-202509082",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202509082.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202509083",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202509083.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202509221",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202509221.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/10",
      "Shutter": "1/320",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202509222",
    "title": "Last Light 末光",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202509222.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Aperture": "f/10",
      "Shutter": "1/8000",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202512151",
    "title": "Orion 猎户座",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202512151.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202512152",
    "title": "Pleiades 昴星团",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202512152.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202512153",
    "title": "Orion Nebula with a Shooting Star 猎户座大星云和流星",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202512153.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202512154",
    "title": "Geminids I 双子座流星雨 I",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202512154.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202512155",
    "title": "Orion Nebula  猎户座大星云",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202512155.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202512156",
    "title": "Geminids II 双子座流星雨 II",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202512156.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202602231",
    "title": "Vast and Vague 浩渺晚舟",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602231.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602232",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602232.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602233",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602233.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602234",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602234.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602235",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Street",
      "Portrait"
    ],
    "image": "/images/202602235.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602236",
    "title": "Journey to the Stars 通向群星的旅途",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602236.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202602237",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602237.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202602238",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602238.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602239",
    "title": "Arrow 箭矢",
    "description": "Fujian, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202602239.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602241",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Street",
      "Portrait"
    ],
    "image": "/images/202602241.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602242",
    "title": "Sea of Memories 记忆的海",
    "description": "Fujian, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202602242.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202602243",
    "title": "",
    "description": "Fujian, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202602243.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202603151",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202603151.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202603152",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202603152.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603153",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202603153.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603154",
    "title": "Through 穿越",
    "description": "Macao, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202603154.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603155",
    "title": "Circle of Life1 轮回1",
    "description": "Macao, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202603155.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603156",
    "title": "Circle of Life2 轮回2",
    "description": "Macao, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202603156.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603157",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202603157.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202603158",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202603158.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603159",
    "title": "Sing of Life 生之歌",
    "description": "Macao, China",
    "tags": [
      "Wildlife"
    ],
    "image": "/images/202603159.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202603161",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Landscape",
      "Street"
    ],
    "image": "/images/202603161.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202603162",
    "title": "Crossed Space 交错的空间",
    "description": "Macao, China",
    "tags": [
      "Architecture",
      "Street"
    ],
    "image": "/images/202603162.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Main 24mm",
      "Aperture": "f/1.8",
      "Shutter": "1/64",
      "ISO": "100",
      "Focal": "24mm"
    }
  },
  {
    "id": "photo-202604011",
    "title": "Glassy Blossom 琉璃花",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202604011.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM II"
    }
  },
  {
    "id": "photo-202605031",
    "title": "",
    "description": "Jiangsu, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202605031.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/639",
      "ISO": "25",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202605032",
    "title": "",
    "description": "Jiangsu, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202605032.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/638",
      "ISO": "32",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202605033",
    "title": "",
    "description": "Jiangsu, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202605033.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/573",
      "ISO": "50",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202605034",
    "title": "",
    "description": "Jiangsu, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202605034.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Ultra Wide 14mm",
      "Aperture": "f/2.2",
      "Shutter": "1/481",
      "ISO": "16",
      "Focal": "14mm"
    }
  },
  {
    "id": "photo-202605061",
    "title": "Waves 波浪",
    "description": "Shanghai, China",
    "tags": [
      "Architecture",
      "Street"
    ],
    "image": "/images/202605061.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/129",
      "ISO": "50",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202605111",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202605111.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Main 24mm",
      "Aperture": "f/1.8",
      "Shutter": "1/664",
      "ISO": "64",
      "Focal": "24mm"
    }
  },
  {
    "id": "photo-202605151",
    "title": "Desolate 荒萋旧殿",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202605151.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Ultra Wide 14mm",
      "Aperture": "f/2.2",
      "Shutter": "1/700",
      "ISO": "16",
      "Focal": "14mm"
    }
  },
  {
    "id": "photo-202606071",
    "title": "Night Fair 夜市",
    "description": "Liaoning, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202606071.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/25",
      "ISO": "320",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202606091",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street",
      "Architecture"
    ],
    "image": "/images/202606091.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/1730",
      "ISO": "16",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202606051",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202606051.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Main 48mm",
      "Aperture": "f/1.8",
      "Shutter": "1/40",
      "ISO": "500",
      "Focal": "48mm"
    }
  },
  {
    "id": "photo-202606151",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202606151.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/93",
      "ISO": "400",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202609051",
    "title": "",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202609051.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 70-200mm F2.8 GM OSS II",
      "Aperture": "f/8",
      "Shutter": "1/400",
      "ISO": "100",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202609052",
    "title": "Burning Sky 炽烈之天",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202609052.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G",
      "Aperture": "f/4",
      "Shutter": "1/100",
      "ISO": "100",
      "Focal": "31mm"
    }
  },
  {
    "id": "photo-202609053",
    "title": "Far Light 远光",
    "description": "Shanghai, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202609053.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G",
      "Aperture": "f/4",
      "Shutter": "1/50",
      "ISO": "160",
      "Focal": "70mm"
    }
  },
  {
    "id": "photo-202609061",
    "title": "Deep Sky Objects 深空天体",
    "description": "Shanghai, China",
    "tags": [
      "Astro"
    ],
    "image": "/images/202609061.jpg",
    "metadata": {
      "Camera": "Sony ILCE-7M4",
      "Lens": "FE 20-70mm F4 G"
    }
  },
  {
    "id": "photo-202606201",
    "title": "",
    "description": "Jiangsu, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202606201.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Main 48mm",
      "Aperture": "f/1.8",
      "Shutter": "1/272",
      "ISO": "64",
      "Focal": "48mm"
    }
  },
  {
    "id": "photo-202606211",
    "title": "",
    "description": "Jiangsu, China",
    "tags": [
      "Street",
      "Architecture"
    ],
    "image": "/images/202606211.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/121",
      "ISO": "100",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202606251",
    "title": "",
    "description": "Incheon, Korea",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202606251.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/691",
      "ISO": "20",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202607021",
    "title": "",
    "description": "LA, US",
    "tags": [
      "Street",
      "Architecture"
    ],
    "image": "/images/202607021.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/121",
      "ISO": "50",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202607241",
    "title": "The Empyrean 长空",
    "description": "LA, US",
    "tags": [
      "Street",
      "Landscape"
    ],
    "image": "/images/202607241.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/125",
      "ISO": "40",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202608091",
    "title": "",
    "description": "Hong Kong, China",
    "tags": [
      "Street",
      "Landscape"
    ],
    "image": "/images/202608091.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Main 24mm",
      "Aperture": "f/1.8",
      "Shutter": "1/1541",
      "ISO": "64",
      "Focal": "24mm"
    }
  },
  {
    "id": "photo-202608092",
    "title": "Nostalgia 我所怀念的",
    "description": "Hong Kong, China",
    "tags": [
      "Street"
    ],
    "image": "/images/202608092.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/500",
      "ISO": "50",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202608211",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Landscape"
    ],
    "image": "/images/202608211.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/92",
      "ISO": "32",
      "Focal": "200mm"
    }
  },
  {
    "id": "photo-202608231",
    "title": "",
    "description": "Macao, China",
    "tags": [
      "Street",
      "Architecture"
    ],
    "image": "/images/202608231.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/490",
      "ISO": "50",
      "Focal": "100mm"
    }
  },
  {
    "id": "photo-202608232",
    "title": "Enthroned 众星捧月",
    "description": "Macao, China",
    "tags": [
      "Portrait"
    ],
    "image": "/images/202608232.jpg",
    "metadata": {
      "Camera": "iPhone 17 Pro",
      "Lens": "Tele 100mm",
      "Aperture": "f/2.8",
      "Shutter": "1/121",
      "ISO": "200",
      "Focal": "100mm"
    }
  }
];

photoWorks.sort((a, b) => a.id.localeCompare(b.id));

/* ── 游戏作品 ── */
const gameWorks: Work[] = [
  {
    id: "game-1",
    title: "Vafi",
    description: "Vafi is a short, first-person story game about a garden, three childhood friends, and a world without color.\n\nThe garden is entirely gray. Ten years after a summer morning spent there, Charles returns to the overgrown garden, finds a letter left by his old friends, and carries a lantern that brings back color to whatever falls inside its glow. The friends hid three messages in that garden, painted so that they vanish into the gray. Light them, line them up, and follow them to what was buried for him.\n\n• Soft-toy, faceless figures in a hand-built garden\n• Puzzles built on one idea: some things can only be seen in color\n• English and Chinese, switchable at any time",
    tags: ["3D", "Narrative", "Puzzle"],
    image: "/covers/vafi-itch-20261101.png",
    itchUrl: "https://lvkksyringa.itch.io/vafi",
    metadata: {
      Engine: "Godot",
      Role: "Sole writer and designer: original story and dialogue, game concept, puzzle and level design, creative direction, development and iteration.",
      Innovation: "Different colors are matched to the same grayscale brightness using BT.601 weights, hiding messages in plain sight. A lantern restores color within a local sphere; lens matching, perspective alignment and flower counting turn three friendships into three ways of observing the same garden. The final color reveal resolves both the mechanic and the friends' promise. This is a fictional perceptual constraint, not a medical simulation of color-vision deficiency.",
    },
  },
  {
    id: "game-4",
    title: "Infinity",
    description: "A short, quiet first-person sci-fi puzzle game, inspired by Interstellar.\n\nFall through a black hole into a gilded archive of time where a childhood bedroom floats. A watch is the only thing that travels with you: turn its crown to switch between a morning in the past and the same room a hundred years later. What you change in the past stays changed. Open the room, cross the bridges of books, and keep a promise.\n\nNo failure state, about 10 minutes. Best with headphones. English and Simplified Chinese.\n\nUnofficial, non-commercial fan work, not affiliated with the film’s makers.",
    tags: ["3D", "Narrative", "Puzzle", "Sci-Fi"],
    image: "/covers/infinity-itch-20261101.png",
    itchUrl: "https://lvkksyringa.itch.io/infinity",
    metadata: {
      Engine: "Godot",
      Role: "Sole game writer and designer: scenario and narrative adaptation, concept, puzzle and level design, creative direction, development and iteration. Interstellar's characters and world remain the original creators' IP.",
      Innovation: "Only the watch travels between two eras: objects stay behind, but changes made in the past persist in the future. Puzzles carry knowledge and consequences across time, while procedurally assembled book bridges grow along authored routes. The 3.0 redesign removes fuel and failure to focus on causality, exploration and keeping a promise.",
    },
  },
  {
    id: "game-5",
    title: "Safe Harbor",
    description: "Safe Harbor is a fan-made digital adaptation of the tabletop board game Up the River — a local hot-seat race down a shifting river, for 2 to 3 players (any seat human or AI).\n\nGuide three pieces past sandbanks and reefs toward the harbor, but the river never plays the same way twice. Each round rolls its own weather: Clear Skies lets a lucky roll be split between two of your pieces, Feeding Frenzy turns a shared tile into a dice-off duel, Easy Chartering hands you two rolls and lets you choose. Abilities you pick up along the way — Ignore Sandbank, Disrupt Reroll, Reroll Weather, Roll -1 — let you bend a bad round in your favor, or someone else's against you. Linger too close to the falls when the tide turns, and you're swept back.\n\nEvery roll, every choice, every clash is something you trigger yourself — nothing resolves automatically, whether you're playing against friends or AI opponents.\n\nFully playable in English and Chinese, with pixel art, a custom-built UI, and its own soundtrack.\n\nThis is an unofficial, non-commercial fan project, adapting the original tabletop ruleset for solo and local play. All credit for the original game design goes to its creators.",
    tags: ["2D", "Tabletop", "Strategy"],
    image: "/covers/safeharbor-itch-20261101.png",
    itchUrl: "https://lvkksyringa.itch.io/safeharbor",
    metadata: {
      Engine: "Godot",
      Role: "Co-designer of the tabletop adaptation with Jiaqi Zhang, Zean Zhou and Ewon Suh: shared design, playtesting and iteration in USC SCA Summer Program, 18355 Essentials of Game Design. I independently digitized and refined the game in Godot.",
      Innovation: "Shared weather, limited-use abilities and a withdrawing tide create tactical choices around a simple race. The digital adaptation makes rolls, split movement and duels explicit player actions, with contextual guidance, human or AI seats and a bilingual interface.",
    },
  },
  {
    id: "game-2",
    title: "Under the Mask",
    description: "Under the Mask is a colorful puzzle game about curiosity, matching pairs, and choosing how much to reveal.\n\nMove your mask across a playful toy board to uncover hidden shapes. Keep it open while you search, or close it to save energy and trust your memory—the choice is yours.\n\nSwitch between a small, energy-saving mask and a wide view that reveals more but drains faster. Explore four short stages, collect little keepsakes, and unlock Endless Mode, where matching pairs restores HP and the drain grows stronger every six pairs.\n\nTake a peek. Find a pair. Play your way.\n\nFeatures\n• Colorful toy boards with varied layouts\n• Two mask sizes for different search strategies\n• Four introductory stages and a replayable Endless Mode\n• English and Simplified Chinese",
    tags: ["2D", "Puzzle", "Memory"],
    image: "/covers/underthemask-itch-20261101.jpg",
    itchUrl: "https://lvkksyringa.itch.io/underthemask",
    metadata: {
      Engine: "Godot",
      Role: "Project lead throughout development: original gameplay and paired-block generation design, game planning, programming, level design, balance and iteration.",
      Innovation: "An original pair-first generation rule creates matched tiles in two unused positions, preserving pairs as layouts vary. The reveal mask turns information into a resource: opening it and choosing its size trade visibility against energy. The idea evolved from the January Global Game Jam 1.x prototype through April's 2.x to the 3.0 toy-board release, keeping the memory mechanic while rebuilding its presentation and progression.",
    },
  },
  {
    id: "game-3",
    title: "AfterLight",
    description: "Five mementos. Room for four.\n\nA candle lights the way into a house that feels familiar, though you cannot remember why. Search its rooms, examine the small things left behind, and carry fragments of a life into a corridor of unfinished paintings.\n\nYou can hold only two mementos at a time, and one must remain behind forever. What you keep shapes the memories you recover; how you face the gaps shapes what comes next.\n\nAfterLight is a short pixel-art narrative game about memory, absence, and staying beside someone.\n\nEnglish and Simplified Chinese / Keyboard exploration / Two narrative endings",
    tags: ["2D", "Narrative", "Pixel Art"],
    image: "/covers/afterlight-itch-20261101.png",
    itchUrl: "https://lvkksyringa.itch.io/afterlight",
    metadata: {
      Engine: "Godot",
      Role: "Sole writer and designer: original story, dialogue, game concept, narrative and level design, creative direction, development and iteration.",
      Innovation: "Five mementos, four spaces and a two-item carrying limit make an unavoidable absence part of play. The omitted object determines the missing memory; two earlier choices about the diary and a familiar voice shape separate warm and bittersweet endings. The outcome grows from exploration and attitude, not a last-minute ending-selection button.",
    },
  },
  {
    id: "game-6",
    title: "Abyssky",
    description: "A rescue robot. A shattered research campus. One person he refuses to leave behind.\n\nAbyssky is a narrative action game set among buildings suspended by a gravity disaster. As Nefos, cross the broken campus to reach Aurora, the scientist who created him. Change gravity, time your grapples and find a path through structures that no longer agree on which way is down.\n\nThe damage carried through the journey becomes part of the final rescue. Interactive cinematic sequences lead to two authored endings, connecting the cost of traversal to a story about care, sacrifice and returning together.",
    tags: ["3D", "Narrative", "Sci-Fi", "Action"],
    image: "/covers/abyssky-flower-20261101.png",
    availability: "Portfolio showcase · No public download",
    metadata: {
      Engine: "Unreal Engine 5.8.1",
      Role: "Sole writer and designer: original concept, game planning, worldbuilding, story and dialogue, storyboards, cinematics, mechanics, level and map design, and creative direction.",
      Innovation: "Four-direction gravity and a timed grapple turn floating architecture into a traversal problem. Accumulated damage makes the physical cost of rescue matter to the ending. A rising, narrowing distribution of buildings shapes the large-scale route, while authored camera movement, dialogue and player input connect action to character-driven cinematics.",
    },
  },
];


/* ── 星座定义 ── */
export const constellations: Constellation[] = [
  {
    id: "photo",
    name: "Photography",
    nameCN: "摄影",
    works: photoWorks,
    cx: 0.28,
    cy: 0.45,
  },
  {
    id: "game",
    name: "Game Design",
    nameCN: "游戏设计",
    works: gameWorks,
    cx: 0.72,
    cy: 0.52,
  },
];

export function getTags(constellationId: string): string[] {
  const c = constellations.find((c) => c.id === constellationId);
  if (!c) return [];
  return [...new Set(c.works.flatMap((w) => w.tags))];
}
