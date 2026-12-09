// Arabic for product names, descriptions and categories in data/products.js. Keys are the exact English strings.
const arProducts = {
  // Categories
  Ventilation: 'التهوية',
  'Cooking Equipment': 'معدات الطهي',
  'Food Service': 'خدمات الطعام',
  'Storage & Handling': 'التخزين والنقل',
  Refrigeration: 'التبريد',
  'Turnkey Projects': 'مشاريع متكاملة',

  'Exhaust Hood': 'شفاط العادم',
  'Wall-mounted and island exhaust hoods in stainless steel with removable baffle filters, built to the size of your cooking line.':
    'شفاطات عادم جدارية ووسطية من الستانلس ستيل بفلاتر قابلة للفك، تُصنَّع بمقاس خط الطهي لديك.',
  'Washing Sinks': 'مغاسل',
  'Single and double bowl sink units, sink cabinets with drawers and knee-operated hand wash basins for hygienic prep and wash areas.':
    'وحدات مغاسل بحوض واحد أو حوضين، وخزائن مغاسل بأدراج، ومغاسل أيدٍ تعمل بالركبة لمناطق تحضير وغسيل صحية.',
  'Tables, Over Shelf & Base Cabinet': 'طاولات ورفوف علوية وخزائن سفلية',
  'Work tables with under shelves, pass-through counters with over shelves, and base cabinets with drawers or sliding doors.':
    'طاولات عمل برفوف سفلية، وكاونترات تمرير برفوف علوية، وخزائن سفلية بأدراج أو أبواب منزلقة.',
  'Wall Shelf & Wall Cabinet': 'رفوف وخزائن جدارية',
  'Solid and slatted wall shelves and wall-hung cabinets with sliding or hinged doors that keep storage off the worktop.':
    'رفوف جدارية مصمتة ومشبكة، وخزائن معلقة بأبواب منزلقة أو مفصلية تُبقي سطح العمل خالياً.',
  'Cooking Range': 'مواقد الطهي',
  'Heavy-duty gas cooking ranges in two, three and four burner layouts, including Chinese ranges, on stainless steel frames with under shelves.':
    'مواقد غاز للخدمة الشاقة بشعلتين أو ثلاث أو أربع شعلات، بما فيها المواقد الصينية، على هياكل من الستانلس ستيل برفوف سفلية.',
  'Parata Tawa & Buffers': 'صاج البراتا والسخانات',
  'Gas-fired parata tawas and hot plates with thick cooking tops, available as fixed counters or on castors.':
    'صاجات براتا وألواح تسخين تعمل بالغاز بأسطح طهي سميكة، متوفرة ككاونترات ثابتة أو على عجلات.',
  'Shawarma, Tandoor & Griller': 'الشاورما والتنور والشوّايات',
  'Shawarma machines, stainless steel clad tandoors and rotisserie chicken grillers for restaurants and cafeterias.':
    'آلات شاورما، وتنانير مكسوة بالستانلس ستيل، وشوّايات دجاج دوّارة للمطاعم والكافتيريات.',
  'Upright Shelves & Upright Cabinets': 'رفوف وخزائن عمودية',
  'Tall storage cabinets with sliding or hinged doors and four-tier solid or slatted shelving racks for dry stores and cold rooms.':
    'خزائن تخزين طويلة بأبواب منزلقة أو مفصلية، ووحدات رفوف من أربعة طوابق مصمتة أو مشبكة للمخازن الجافة وغرف التبريد.',
  'Bain Marie (Hot Food Storage)': 'بان ماري (حفظ الطعام الساخن)',
  'Hot food holding counters with gastronorm wells, in table-top, cabinet-base and overhead-lamp models for service lines and buffets.':
    'كاونترات لحفظ الطعام الساخن بأحواض جاسترونورم، بطرازات للطاولات أو على خزائن أو بمصابيح تسخين علوية لخطوط التقديم والبوفيهات.',
  'Oven Trolley & Service Trolleys': 'عربات الأفران وعربات الخدمة',
  'Tray rack trolleys for ovens, two and three tier service trolleys and platform trolleys on heavy-duty castors.':
    'عربات صواني للأفران، وعربات خدمة بطابقين أو ثلاثة، وعربات نقل مسطحة على عجلات للخدمة الشاقة.',
  'Floor Grating & Grease Trap': 'شبكات الأرضيات ومصائد الدهون',
  'Stainless steel floor drain channels with removable gratings, and grease traps sized for commercial kitchen drainage.':
    'قنوات تصريف أرضية من الستانلس ستيل بشبكات قابلة للفك، ومصائد دهون بأحجام تناسب تصريف المطابخ التجارية.',
  'BBQ Unit': 'وحدات الشواء',
  'Charcoal barbecue counters with built-in hoods, portable grills and mobile barbecue units for indoor and outdoor cooking.':
    'كاونترات شواء بالفحم مع شفاطات مدمجة، وشوّايات محمولة، ووحدات شواء متنقلة للطهي الداخلي والخارجي.',
  'Gas Mandi & Pizza Oven': 'أفران المندي والبيتزا بالغاز',
  'Gas mandi ovens, deck ovens and pizza ovens on stainless steel stands for restaurants, bakeries and catering kitchens.':
    'أفران مندي بالغاز، وأفران طوابق، وأفران بيتزا على قواعد من الستانلس ستيل للمطاعم والمخابز ومطابخ التموين.',
  'Bakery Items': 'مستلزمات المخابز',
  'Baking trays, perforated trays, bread tins, cake rings and moulds made for bakeries and pastry kitchens.':
    'صواني خبز، وصواني مثقبة، وقوالب خبز، وحلقات وقوالب كيك مصنوعة للمخابز ومطابخ الحلويات.',
  'Banquet Trolley': 'عربات الولائم',
  'Insulated and heated banquet trolleys that keep plated meals at serving temperature between the kitchen and the hall.':
    'عربات ولائم معزولة ومُدفأة تحافظ على الوجبات بدرجة حرارة التقديم بين المطبخ وقاعة الطعام.',
  'Work Top Chiller': 'ثلاجة سطح العمل',
  'Under-counter chillers with doors or drawers and a stainless steel worktop, plus refrigerated salad and buffet counters.':
    'ثلاجات أسفل الكاونتر بأبواب أو أدراج وسطح عمل من الستانلس ستيل، إضافة إلى كاونترات سلطات وبوفيه مبرّدة.',
  'Upright Chiller & Freezer': 'ثلاجات وفريزرات عمودية',
  'Single, double and four-door upright chillers and freezers, glass-door display chillers and back-bar coolers.':
    'ثلاجات وفريزرات عمودية بباب واحد أو بابين أو أربعة أبواب، وثلاجات عرض بأبواب زجاجية، ومبرّدات خلف الكاونتر.',
  'Glass Display Counters, Chiller & Hot Warmer': 'كاونترات عرض زجاجية مبرّدة وساخنة',
  'Chilled and heated glass display counters for cakes, pastries, juices and ready food, with straight or curved glass.':
    'كاونترات عرض زجاجية مبرّدة ومُدفأة للكيك والمعجنات والعصائر والأطعمة الجاهزة، بزجاج مستقيم أو مقوّس.',
  'Wall Cladding, Hand Railing & Corner Work': 'تكسية الجدران والدرابزين وأعمال الزوايا',
  'Stainless steel wall and lift cladding, staircase handrails, glass balustrades, corner guards, trims and chequered plate.':
    'تكسية الجدران والمصاعد بالستانلس ستيل، ودرابزين السلالم، والحواجز الزجاجية، وواقيات الزوايا، والحواف، والألواح المضلعة.',
  'Ecological & Ducting Work': 'وحدات الإيكولوجي وأعمال مجاري الهواء',
  'Ecology units for kitchen exhaust filtration, with fabrication and installation of exhaust and fresh air ducting.':
    'وحدات إيكولوجي لفلترة عادم المطابخ، مع تصنيع وتركيب مجاري هواء العادم والهواء النقي.',
  'Mobile Truck & Kitchen Set Up': 'تجهيز شاحنات الطعام والمطابخ',
  'Food trucks and trailers fitted out with complete stainless steel kitchens, and full kitchen set up for new outlets.':
    'شاحنات ومقطورات طعام مجهزة بمطابخ متكاملة من الستانلس ستيل، وتجهيز كامل للمطابخ في المنافذ الجديدة.',
};

export default arProducts;
