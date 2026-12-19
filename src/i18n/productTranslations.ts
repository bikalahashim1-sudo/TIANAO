import { Product } from '../data/products';

export type Language = 'en' | 'zh' | 'ar';

export interface ProductLocaleCopy {
  name: string;
  categoryLabel: string;
  tagline?: string;
  description: string;
  materials?: string[];
  colors?: string[];
  features?: string[];
  matchingItems?: string;
  frameSpec?: string;
  breakdown?: string;
}

export const SERIES_TRANSLATIONS: Record<Language, Record<Product['series'], string>> = {
  en: {
    'Modern Luxury Series': 'Modern Luxury Series',
    'High-End Minimalist Series': 'High-End Minimalist Series',
    'High-End Simple Luxury Series': 'High-End Simple Luxury Series',
  },
  zh: {
    'Modern Luxury Series': '现代豪华系列',
    'High-End Minimalist Series': '高端极简系列',
    'High-End Simple Luxury Series': '高端简奢系列',
  },
  ar: {
    'Modern Luxury Series': 'سلسلة الفخامة الحديثة',
    'High-End Minimalist Series': 'سلسلة البساطة الراقية',
    'High-End Simple Luxury Series': 'سلسلة الفخامة البسيطة الراقية',
  },
};

export const PRODUCT_AR_TRANSLATIONS: Record<string, ProductLocaleCopy> = {
  'ta-minimalist-walnut-boucle-sofa': {
    name: 'أريكة 3 مقاعد',
    categoryLabel: 'أريكة معيشة',
    tagline: 'إنشاء بيئة منزلية مثالية لا يعني بالضرورة التكلف والتعقيد.',
    description: 'أريكة بثلاثة مقاعد بذراعين منحنيتين بخطوط عضوية أنيقة، مصممة لراحة سلسة وتوازن معماري راقٍ.',
    matchingItems: 'تنسجم مع كرسي الصالة المنفرد (9844)',
  },
  'ta-executive-reception-suite': {
    name: 'طقم أريكة تنفيذي 1+1+3',
    categoryLabel: 'طقم 1+1+3',
    tagline: 'ريادة واستكشاف قمة الصناعة — مصممة للمنازل وصالات الاستقبال التنفيذية.',
    description: 'طقم جلوس متكامل 1+1+3 مع مساند ذراعين عريضة مبطنة ووسائد دعم قطني مصممة بعناية وقاعدة منخفضة أنيقة.',
    matchingItems: 'يتناسق بأناقة مع طاولات القهوة المعاصرة',
  },
  'ta-ex02-office-reception-suite': {
    name: 'طقم أريكة مميز 1+1+3',
    categoryLabel: 'طقم 1+1+3',
    tagline: 'حرفية متقنة مصممة لصالات المكاتب التنفيذية والاستقبال الراقي.',
    description: 'طقم جلوس متكامل 1+1+3 يتميز بخياطة أفقية مزدوجة على المساند وأذرع مائلة برفق وأرجل مرتفعة أنيقة.',
    matchingItems: 'يتناسق مع طاولة قهوة مستديرة تنفيذية',
  },
  'ta-minimalist-walnut-boucle-chair': {
    name: 'كرسي صالة بذراعين',
    categoryLabel: 'كرسي صالة',
    tagline: 'بسيط، أنيق، منعش وطبيعي — ملاذ هادئ للراحة وتجديد النشاط.',
    description: 'كرسي استرخاء مفرد عميق يجمع بين الانحناءات الدائرية المريحة ودعامات الزاوية المنحوتة مع وسادة ظهر سخية.',
    matchingItems: 'تتوفر أريكة 3 مقاعد مطابقة (TA-9844)',
  },
  'taq106-sugar-cube-sofa': {
    name: 'أريكة مكعب السكر',
    categoryLabel: 'أريكة زاوية وخطية',
    tagline: 'خطوط هندسية نقية متوازنة مع وسائد عميقة مرحبة.',
    description: 'مجموعة جلوس راقية بتصميم مكعب مع مساند ذراعين مربعة مميزة ومقاعد عميقة مريحة للاسترخاء.',
  },
  'taq070-olive-modular-sofa': {
    name: 'أريكة هورايزون منخفضة',
    categoryLabel: 'أريكة معيارية',
    tagline: 'الالتزام بفلسفة تصميم بسيطة وأنيقة ومنعشة وطبيعية.',
    description: 'أريكة عصرية واسعة من وحدتين مع قاعدة محيطية منخفضة بتأثير عائم ووسائد ظهر مريحة للحياة العصرية.',
  },
  'taq103-piano-key-sofa': {
    name: 'أريكة مفاتيح البيانو المعيارية',
    categoryLabel: 'أريكة مقسمة',
    tagline: 'اجعل المنزل ملاذاً دافئاً، وزيّن كل زاوية بالحب.',
    description: 'أريكة مميزة بتطريزها العمودي الإيقاعي المستوحى من مفاتيح البيانو، مزودة بوحدة تخزين جانبية مدمجة ومساند قطنية مريحة.',
  },
  'taq078-big-black-bull-sofa': {
    name: 'أريكة سوفرين الكبرى',
    categoryLabel: 'أريكة تنفيذية كبرى',
    tagline: 'ليست مجرد قطع أثاث، بل أعمال فنية تنسجم مع أسلوب حياتك.',
    description: 'أريكة فاخرة واسعة بتصميم منخفض ومريح مع وسائد جانبية عريضة ومقاعد أفقية عميقة.',
  },
  'taq080-earth-tone-modular-sofa': {
    name: 'أريكة معيارية ومقعد قدم',
    categoryLabel: 'أريكة معيارية',
    tagline: 'دفء المنزل — نسعى للجمع المثالي بين الوظيفة والجمال.',
    description: 'مجموعة جلوس معيارية متناغمة مع أذرع منحوتة ووحدات وسطية مريحة ومقعد قدم منفصل متناسق.',
    matchingItems: 'تتضمن مقعد قدم متناسقاً',
  },
  'taq082-blazer-sofa': {
    name: 'أريكة بليزر',
    categoryLabel: 'أريكة فاخرة',
    tagline: 'تفاصيل خياطة دقيقة تعكس الفخامة الهادئة.',
    description: 'أريكة استرخاء مميزة بمساند ذراعين مبطنة وسخية ودعم مرتفع للظهر وتقسيم متوازن متعدد المقاعد.',
  },
  'taq086-adjustable-headrest-sofa': {
    name: 'أريكة بمساند رأس قابلة للتعديل',
    categoryLabel: 'أريكة مريحة',
    tagline: 'دعم مخصص للرأس والرقبة في كل وضعية جلوس.',
    description: 'أريكة حديثة مزودة بمساند رأس مفصلية متعددة الزوايا وقاعدة هندسية أنيقة لراحة يومية متكاملة.',
  },
  'taq090-petrol-blue-sofa': {
    name: 'أريكة مميزة بأذرع منحنية',
    categoryLabel: 'أريكة عصرية',
    tagline: 'حضور راقٍ وخطوط هيكلية متناغمة.',
    description: 'أريكة منحوتة مميزة بأذرع دائرية انسيابية وتناسب متوازن ووسائد دعم قطني مزخرفة.',
  },
  'taq100-espresso-leather-sofa': {
    name: 'أريكة ميلانو الخطية',
    categoryLabel: 'أريكة خطية',
    tagline: 'بساطة معمارية وأناقة خالدة للمجالس والصالونات.',
    description: 'تصميم خطي مستوحى من الطراز الإيطالي يرتكز على أرجل معمارية رشيقة مع أذرع أنيقة ووسائد ظهر قابلة للإزالة.',
  },
  'taq111-vitality-leather-sofa': {
    name: 'أريكة بوسائد مزدوجة',
    categoryLabel: 'أريكة فاخرة',
    tagline: 'سكينة منعشة وتوازن أنيق في تفاصيل الحياة اليومية.',
    description: 'أريكة راقية بمساند ذراعين مبطنة من طبقتين وظهر متصل وقاعدة محيطية منخفضة أنيقة.',
  },
  'ta9801-corner-chaise-sectional': {
    name: 'أريكة زاوية تشيزلونغ مع كرسي',
    categoryLabel: 'أريكة زاوية',
    tagline: 'استرخاء واسع للعائلة مع استغلال أمثل لزوايا الغرفة.',
    description: 'أريكة زاوية تشيزلونغ بتصميم بسيط وأنيق مع وسائد ظهر واسعة منخفضة وكرسي مفرد اختياري متناغم.',
  },
  'taq102-power-motion-sofa': {
    name: 'أريكة استرخاء كهربائية',
    categoryLabel: 'أريكة كهربائية',
    tagline: 'حركة كهربائية سلسة وصامتة بلمسة زر واحدة.',
    description: 'أريكة استرخاء حديثة بمساند قدمين كهربائية مزدوجة وآلية إمالة سلسة لراحة تامة.',
  },
  'taq810-dual-recliner-console-sofa': {
    name: 'طقم سينما كهربائي للاسترخاء',
    categoryLabel: 'طقم أريكة كهربائية',
    tagline: 'راحة السينما المنزلية مع كونسول وسطي وإصدار 3 مقاعد متناسق.',
    description: 'مجموعة TA-9810 الكهربائية الفاخرة المتوفرة بكونسول وسطي وحاملات أكواب أو بثلاثة مقاعد متصلة مع حركة صامتة ودعم مريح للرقبة.',
  },
  'ta9818-corner-recliner-sectional': {
    name: 'أريكة زاوية كهربائية مع كونسول',
    categoryLabel: 'أريكة زاوية كهربائية',
    tagline: 'مع إشراقة المساء الدافئة، انغمس في راحة شاملة لكامل غرفة المعيشة.',
    description: 'أريكة زاوية رحبة مزودة بمقاعد استرخاء كهربائية وكونسول وسطي للتخزين وحاملات أكواب مزدوجة.',
  },
  'ta9804-sage-tufted-power-suite': {
    name: 'طقم أرائك كهربائية 3+2',
    categoryLabel: 'طقم استرخاء (3+2)',
    tagline: 'تناسب أنيق مع أزرار تطريز مزدوجة وحركة إمالة كهربائية صامتة.',
    description: 'طقم متكامل 3+2 بتطريز مزدوج لوسائد الظهر وأذرع منحوتة بحواف متقنة وأزرار تحكم كهربائية جانبية.',
  },
  'chair-9808-swivel': {
    name: 'كرسي صالة دوّار',
    categoryLabel: 'كرسي دوّار',
    tagline: 'دوران سلس 360 درجة واحتضان مريح للاستجمام.',
    description: 'كرسي صالة دوّار منخفض بظهر دائري ملتف ودوران سلس مع وسادة دعم قطني متناسقة.',
  },
  'chair-9806-ergonomic': {
    name: 'كرسي بذراعين',
    categoryLabel: 'كرسي بذراعين',
    tagline: 'انحناءة مدروسة تدعم الظهر والكتفين برشاقة.',
    description: 'كرسي مفرد منحوت بدعم مريح للظهر وتفصيل متقن وأرجل معمارية رشيقة.',
  },
  'chair-9807-lounge': {
    name: 'كرسي بذراعين منحني',
    categoryLabel: 'كرسي صالة',
    tagline: 'خطوط منحوتة تجمع بين الخفة البصرية والراحة العميقة.',
    description: 'كرسي صالة حديث بمسند ظهر منحني يحيط بالجسم مع قاعدة دوّارة أنيقة ومتينة.',
  },
  'chair-9809-highback': {
    name: 'كرسي استرخاء بظهر مرتفع',
    categoryLabel: 'كرسي استرخاء',
    tagline: 'دعم كامل للظهر والرأس لأوقات الراحة الطويلة.',
    description: 'كرسي استرخاء بظهر مرتفع متعدد الطبقات مع مسند قدم قابل للتمديد لراحة عميقة.',
  },
  'chair-x15-sled': {
    name: 'كرسي صالة بقاعدة زلاجة',
    categoryLabel: 'كرسي صالة',
    tagline: 'خطوط معمارية نقية مع ميل مريح مدروس.',
    description: 'كرسي معماري بتصميم متوازن وقاعدة زلاجة منحوتة ومقعد مريح بزاوية جلوس مائلة.',
  },
  'cabinet-01-no3-sage': {
    name: 'طاولة سرير No.3 بدرجين',
    categoryLabel: 'طاولة سرير',
    tagline: 'بساطة هادئة مع سطح عملي مقاوم للخدش.',
    description: 'خزانة سرير بسيطة بدرجين بإغلاق هادئ وسطح أملس أنيق وأرجل مرتفعة رشيقة.',
  },
  'cabinet-02-s56-walnut': {
    name: 'طاولة سرير S-56 بدرجين',
    categoryLabel: 'طاولة سرير',
    tagline: 'حرفية أنيقة مزينة بمقابض حلقية منحوتة.',
    description: 'طاولة سرير عصرية بدرجين تبرز بمقابض حلقية مميزة وقاعدة مرتفعة أنيقة.',
  },
  'cabinet-03-no4-taupe': {
    name: 'طاولة سرير No.4 بدرجين',
    categoryLabel: 'طاولة سرير',
    tagline: 'إطلالة ناعمة متقنة مع مقابض خطية أنيقة.',
    description: 'خزانة سرير أنيقة بدرجين ومقابض خطية رشيقة وقاعدة دعم ثابتة.',
  },
  'dining-01-marble-suite': {
    name: 'طقم طعام فاخر (6 مقاعد)',
    categoryLabel: 'طقم طعام',
    tagline: 'حيث تتحول التجمعات اليومية إلى لحظات احتفالية.',
    description: 'طاولة طعام حديثة بقاعدة معمارية متينة مصحوبة بستة كراسي طعام مريحة ومصممة بعناية.',
  },
  'dining-02-pedestal-suite': {
    name: 'طقم طعام بقاعدة مركزية (6 مقاعد)',
    categoryLabel: 'طقم طعام',
    tagline: 'توازن بصري متقن ومساحة رحبة للأرجل.',
    description: 'طاولة طعام إيطالية التصميم بقاعدة ركيزة مركزية مضلعة وحواف دائرية آمنة مع كراسي منحنية متناسقة.',
  },
  'dining-03-walnut-suite': {
    name: 'طقم طعام ميلانو',
    categoryLabel: 'طقم طعام',
    tagline: 'تناغم معماري خالد مصمم لاستضافة مريحة.',
    description: 'مجموعة طعام عصرية بحواف متناسقة وسعة رحبة للضيافة مع كراسي طعام مريحة بذراعين.',
  },
  'dining-04-host-suite': {
    name: 'طقم طعام إمبريال (12 مقعداً)',
    categoryLabel: 'طقم طعام 12 مقعداً',
    tagline: 'مائدة ضيافة كبرى للفلل والولائم ترتكز على عمودين معماريين مضلعين.',
    description: 'طقم طعام فاخر 12 مقعداً يرتكز على عمودين مضلعين، مع 10 كراسي جانبية أنيقة وكرسيين رئيسيين للضيافة.',
  },
  'dining-05-executive-suite': {
    name: 'طاولة طعام خارجية (6-8 مقاعد)',
    categoryLabel: 'طقم طعام',
    tagline: 'حجم رحب للولائم العائلية وقاعات الاجتماعات الراقية.',
    description: 'طاولة طعام تنفيذية واسعة بقاعدة متينة وسطح عملي أنيق مع مقاعد متناسقة للتجمعات الكبيرة.',
  },
  'bed-01-architectural-soft': {
    name: 'سرير رئيسي منجد',
    categoryLabel: 'سرير منجد',
    tagline: 'هدوء بصري وراحة فندقية فائقة في غرفة النوم الرئيسية.',
    description: 'سرير رئيسي منجد بإطار مبطن ووسائد ظهر مزدوجة وهيكل منصة مقوّى.',
  },
  'ta2397-terracotta-wing-bed': {
    name: 'سرير مجنّح منحوت',
    categoryLabel: 'سرير مجنّح',
    tagline: 'أجنحة جانبية محيطة تمنح شعوراً بالدفء والخصوصية.',
    description: 'سرير رئيسي مميز بمسند رأس مجنّح مائل وتطريز عمودي متقن على قاعدة منصة أنيقة.',
  },
  'ta2573-curved-wing-bed': {
    name: 'سرير بأجنحة منحنية',
    categoryLabel: 'سرير مجنّح',
    tagline: 'انحناءات ناعمة وإحساس احتضاني مريح.',
    description: 'سرير رئيسي أنيق بمسند رأس مجنّح منحنٍ وأطراف جانبية مبطنة متصلة مع قاعدة شرائح مقواة.',
  },
  'ta2576-luxury-upholstered-bed': {
    name: 'سرير منصة مميز',
    categoryLabel: 'سرير منصة',
    tagline: 'دفء معماري وأناقة متقنة مع طاولة سرير وكرسي دوّار متناسقين.',
    description: 'سرير منصة فاخر بلوح رأس منحنٍ وتبطين داخلي وثير وأرجل رفيعة عائمة مع تنسيق متكامل لغرفة النوم.',
    matchingItems: 'طقم متكامل مع السرير وطاولة السرير والكرسي الدوّار',
  },
  'taa2186-fashionable-soft-bed': {
    name: 'سرير ناعم مفصّل',
    categoryLabel: 'سرير منجد',
    tagline: 'السرير الناعم العصري يأخذك إلى نوم هانئ وعميق.',
    description: 'سرير رئيسي راقٍ بلوح رأس مزدوج الوسائد وخياطة عمودية دقيقة على الحواف.',
    matchingItems: 'طاولة السرير المتناسقة: S-36',
  },
  'taa2188-tufted-wingback-bed': {
    name: 'سرير مجنّح مطرّز',
    categoryLabel: 'سرير مجنّح',
    tagline: 'حضور ملكي في الجناح الرئيسي مع تطريز شبكي متقن.',
    description: 'تحفة غرفة النوم الرئيسية بلوح رأس واسع مطرّز بنمط شبكي وأجنحة جانبية محتضنة.',
    matchingItems: 'طاولة السرير المتناسقة: K21 مع مقعد متناسق',
  },
  'taq003-pistachio-sage-bed': {
    name: 'سرير آريا المنحني',
    categoryLabel: 'سرير منجد',
    tagline: 'فلسفة تصميم منعشة وطبيعية تواكب أحدث الصيحات العالمية.',
    description: 'سرير هادئ بقمة لوح رأس منحنية وخياطة مزدوجة أنيقة مع خزانة سرير منحنية متناسقة.',
  },
  'taq004-memory-foam-two-tone-bed': {
    name: 'سرير كلاود المبطن',
    categoryLabel: 'سرير مبطن',
    tagline: 'دفء المنزل — راحة داعمة تتكيّف برفق مع منحنيات جسمك.',
    description: 'سرير مبطن بلوح رأس وثير مع دعم قطني مزدوج وطبقات راحة فائقة دون ضغط.',
  },
  'taq007-burnt-orange-leather-bed': {
    name: 'سرير بتطريز معيني',
    categoryLabel: 'سرير رئيسي مميز',
    tagline: 'طابع أنيق يمنح غرفة النوم شخصية متألقة.',
    description: 'سرير منصة أنيق بلوح رأس مرتفع مزين بتطريز هندسي معيني وأرجل رشيقة مرتفعة.',
  },
  'taq008-olive-floating-platform-bed': {
    name: 'سرير منصة عائم',
    categoryLabel: 'سرير منصة',
    tagline: 'ريادة واستكشاف قمة الجودة في صناعة غرف النوم.',
    description: 'سرير منصة عصري متوازن بلوح رأس مبطن سلس وتصميم طاولة سرير بدرجين متناسقة.',
    matchingItems: 'تتوفر طاولة سرير بدرجين متناسقة',
  },
  'taq9001-slate-geometric-bed': {
    name: 'سرير منصة هندسي',
    categoryLabel: 'سرير منصة',
    tagline: 'السرير الناعم العصري يأخذك إلى نوم مريح.',
    description: 'سرير عصري بخطوط مستقيمة أنيقة ولوح رأس هندسي نظيف مع طاولة سرير بدرجين متناسقة.',
  },
};

const MATERIAL_ZH: Record<string, string> = {
  'Textured Ivory Bouclé Fabric': '肌理感象牙白羊羔绒面料',
  'Sculpted Solid Walnut Wood Legs': '精雕实木胡桃木支撑脚',
  'High-Density Rebound Sponge': '高密度高回弹海绵',
  'Top-Grain Espresso Leather': '头层意式深咖皮革',
  'Kiln-Dried Solid Hardwood Frame': '烘干实木内框架',
  'Solid Walnut Sculpted Base': '实木胡桃木雕刻底座',
  'High-Resilience Molded Sponge': '高回弹定型海绵',
  'Italian Saddle Leather': '意大利进口马鞍皮',
  'Top-Grain Leather': '头层牛皮',
  'Semi-Aniline Leather': '半苯胺牛皮',
  'Sintered Stone Top': '意式高硬度岩板台面',
  'Natural Walnut Veneer': '天然胡桃木饰面',
  'Zero-Pressure Memory Foam': '零压记忆舒压棉',
};

const MATERIAL_AR: Record<string, string> = {
  'Textured Ivory Bouclé Fabric': 'قماش بوكليه عاجي بارز الملمس',
  'Sculpted Solid Walnut Wood Legs': 'أرجل منحوتة من خشب الجوز الصلب',
  'High-Density Rebound Sponge': 'إسفنج عالي الكثافة والارتداد',
  'Top-Grain Espresso Leather': 'جلد إسبريسو طبقة أولى',
  'Kiln-Dried Solid Hardwood Frame': 'هيكل خشب صلب مجفف بالفرن',
  'Solid Walnut Sculpted Base': 'قاعدة منحوتة من خشب الجوز الصلب',
  'High-Resilience Molded Sponge': 'إسفنج مقولب عالي المرونة',
  'Italian Saddle Leather': 'جلد السرج الإيطالي الفاخر',
  'Sintered Stone Top': 'سطح من الحجر الملبد المقاوم للخدش',
  'Natural Walnut Veneer': 'قشرة خشب الجوز الطبيعي',
  'Zero-Pressure Memory Foam': 'إسفنج الذاكرة عديم الضغط',
  'Top-Grain Leather': 'جلد طبقة أولى',
  'Semi-Aniline Leather': 'جلد شبه أنيلين',
  'Silent Electric Actuators': 'محركات كهربائية صامتة عالية الدقة',
  'Motorized Heavy-Duty Steel Mechanism': 'آلية إمالة كهربائية فولاذية متينة',
  'Reinforced Solid Pine Slats': 'شرائح خشب صنوبر صلب مقواة',
  'Soft-Close Hardware': 'مفصلات وسكك إغلاق هادئ',
};

const SERIES_CATEGORY_ZH: Record<Product['category'], string> = {
  sofas: '现代豪华与极简沙发',
  recliners: '电动功能与影院沙发',
  beds: '皮革与舒眠软床系列',
  'chairs-tables': '休闲单椅、餐桌椅与床头柜',
};

export function getLocalizedProduct(product: Product, lang: Language): {
  model: string;
  name: string;
  categoryLabel: string;
  series: string;
  tagline: string;
  description: string;
  matchingItems?: string;
  frameSpec?: string;
  materials: string[];
  breakdown?: string;
} {
  if (lang === 'zh') {
    return {
      model: product.model,
      name: product.nameCn || product.name,
      categoryLabel: SERIES_CATEGORY_ZH[product.category],
      series: product.seriesCn || SERIES_TRANSLATIONS.zh[product.series],
      tagline: product.taglineCn || product.tagline || '',
      description: product.description,
      matchingItems: product.matchingItems,
      frameSpec: product.frameSpec ? '加强型实木排骨架结构' : undefined,
      materials: product.materials.map((m) => MATERIAL_ZH[m] || m),
      breakdown: product.dimensions.breakdown,
    };
  }

  if (lang === 'ar') {
    const ar = PRODUCT_AR_TRANSLATIONS[product.id];
    return {
      model: product.model,
      name: ar?.name || product.name,
      categoryLabel: ar?.categoryLabel || product.categoryLabel,
      series: SERIES_TRANSLATIONS.ar[product.series],
      tagline: ar?.tagline || product.tagline || '',
      description: ar?.description || product.description,
      matchingItems: ar?.matchingItems || product.matchingItems,
      frameSpec: product.frameSpec ? 'هيكل شرائح خشبية مضلّعة مقوّى' : undefined,
      materials: product.materials.map((m) => MATERIAL_AR[m] || m),
      breakdown: ar?.breakdown || product.dimensions.breakdown,
    };
  }

  return {
    model: product.model,
    name: product.name,
    categoryLabel: product.categoryLabel,
    series: SERIES_TRANSLATIONS.en[product.series],
    tagline: product.tagline || '',
    description: product.description,
    matchingItems: product.matchingItems,
    frameSpec: product.frameSpec,
    materials: product.materials,
    breakdown: product.dimensions.breakdown,
  };
}
