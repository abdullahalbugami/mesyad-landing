/*
 * الصور — الملف الوحيد الذي تُعدَّل فيه صور الصفحة.
 *
 * ضع الملف في `public/media/` ثم اكتب مساره هنا. الصفحة فيها 25 إطارًا،
 * ولست مضطرًا لتوفير 25 صورة: كل مجموعة تدور على نفسها لتملأ إطاراتها،
 * والمجموعة الفارغة تُبقي اللوحة المزخرفة بالهوية — لا مربع رمادي ولا
 * صورة مكسورة.
 *
 * الصورة تُقصّ من المنتصف (object-cover)، فأي نسبة تعمل، لكن الأقرب لنسبة
 * الإطار يفقد أقل من أطرافه.
 *
 * النص البديل (alt): يُكتب للصورة التي تحمل معنى لا يذكره النص المجاور.
 * أما بلاطات الكولاج فهي زخرفية، وتركها بلا نص هو الصحيح لا التقصير —
 * قارئ الشاشة يتخطّاها بدل أن يقرأ 25 وصفًا لا تفيد.
 */

export type MediaItem = string | { src: string; alt: string };

export type Media = {
  hero: MediaItem[];
  about: MediaItem[];
  approach: MediaItem[];
  services: MediaItem[][];
  audiences: MediaItem[];
};

export const media: Media = {
  /*
   * الهيرو — إطار واحد داخل القوس، نسبته 4:5 طولية.
   * الصورة الرأسية الوحيدة في المجموعة، ولذلك تقع هنا: القوس طويل ضيّق،
   * وأي صورة أفقية فيه تفقد أطرافها كاملة.
   */
  hero: [
    { src: '/media/corniche-aerial-tall.jpg', alt: 'لقطة جوية لواجهة جدة البحرية' },
  ],

  /* «من نحن» — إطاران: كبير 5:4 وصغير فوقه 4:3. الفريق أولًا، فالسؤال عنه. */
  about: [
    /* مقصوصة بنفس إطار ملف العميل — الصورة المضمّنة كانت أوسع من المعروض فيه. */
    { src: '/media/office-meeting.jpg', alt: 'مكتب مسياد العقارية' },
    { src: '/media/building-balconies.jpg', alt: 'واجهة مبنى سكني حديث' },
  ],

  /* «منهجنا» — إطاران معكوسا الاتجاه: قراءة السوق، ثم الوصول إليه. */
  approach: [
    { src: '/media/coastal-road-aerial.jpg', alt: 'لقطة جوية لطريق ساحلي وتطوير عمراني في جدة' },
    { src: '/media/jeddah-sign.jpg', alt: 'لوحة جدة على الواجهة البحرية' },
  ],

  /*
   * «خدماتنا» — مجموعة لكل بطاقة، بترتيب البطاقات في `ar.ts`:
   * [0] التسويق المرئي · [1] التسويق العقاري · [2] إدارة الأملاك
   * أربعة إطارات لكل بطاقة: 4:3 · 3:4 (طولية) · 3:2 · مربع.
   * الطولية في الموضع الثاني، فوُضعت فيها الصورة الرأسية الوحيدة حيث أمكن.
   */
  services: [
    // التسويق المرئي — أدوات المهنة ومخرجاتها.
    [
      '/media/studio-editing.jpg',
      '/media/studio-drone.jpg',
      '/media/print-collateral.jpg',
      '/media/albalad-sunset.jpg',
    ],
    // التسويق العقاري — العقار نفسه والسوق حوله.
    [
      '/media/building-balconies.jpg',
      '/media/corniche-aerial-tall.jpg',
      '/media/corniche-mosque.jpg',
      '/media/jeddah-sign.jpg',
    ],
    // إدارة الأملاك — الأصل المُدار والمتابعة خلفه.
    [
      '/media/albalad-rawasheen.jpg',
      '/media/corniche-aerial-tall.jpg',
      '/media/coastal-road-aerial.jpg',
      '/media/office-meeting.jpg',
    ],
  ],

  /*
   * «حلول حسب احتياجك» — تسع بلاطات مربعة داخل المعيّن.
   * رُتِّبت لتتجاور المتباينات: حديث بجانب تاريخي، مبنى بجانب مدى مفتوح.
   */
  audiences: [
    '/media/building-balconies.jpg',
    '/media/albalad-sunset.jpg',
    '/media/coastal-road-aerial.jpg',
    '/media/corniche-mosque.jpg',
    '/media/albalad-rawasheen.jpg',
    '/media/jeddah-sign.jpg',
    '/media/office-meeting.jpg',
    '/media/corniche-aerial-tall.jpg',
    '/media/studio-drone.jpg',
  ],
};

/**
 * الصورة رقم `index` من المجموعة، بالدوران عليها عند نفادها.
 * تُرجع undefined للمجموعة الفارغة، فيعود الإطار إلى لوحة الهوية.
 */
export function pick(
  pool: MediaItem[] | undefined,
  index: number,
): { src: string; alt: string } | undefined {
  if (!pool || pool.length === 0) return undefined;
  const item = pool[index % pool.length];
  if (item === undefined) return undefined;
  return typeof item === 'string' ? { src: item, alt: '' } : item;
}
