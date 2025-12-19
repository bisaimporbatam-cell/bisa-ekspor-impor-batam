import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@bisaekspor.com' },
    update: {},
    create: {
      email: 'admin@bisaekspor.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN'
    }
  });

  console.log('✅ Admin user created:', admin.email);

  const products = [
    {
      key: 'coffee',
      nameEn: 'Premium Indonesian Coffee Beans',
      nameId: 'Biji Kopi Premium Indonesia',
      nameAr: 'حبوب البن الإندونيسية الفاخرة',
      nameJp: 'プレミアムインドネシアコーヒー豆',
      nameZh: '印尼优质咖啡豆',
      descEn: 'Arabica and Robusta coffee beans from Sumatra, Java, and Sulawesi with distinct flavor profiles and rich aroma.',
      descId: 'Biji kopi Arabika dan Robusta dari Sumatera, Jawa, dan Sulawesi dengan profil rasa yang khas dan aroma yang kaya.',
      descAr: 'حبوب البن أرابيكا وروبوستا من سومطرة وجاوة وسولاويزي بنكهات مميزة ورائحة غنية.',
      descJp: 'スマトラ、ジャワ、スラウェシ産の独特な風味と豊かな香りを持つアラビカとロブスタコーヒー豆。',
      descZh: '来自苏门答腊、爪哇和苏拉威西的阿拉比卡和罗布斯塔咖啡豆，具有独特的风味特征和浓郁香气。',
      types: 'Arabica, Robusta, Green Beans, Roasted',
      packaging: 'Vacuum-sealed bags, bulk containers',
      market: 'Global - All continents',
      image: '/ekspor/products/coffee.webp',
      order: 1
    },
    {
      key: 'pepper',
      nameEn: 'Indonesian Black & White Pepper',
      nameId: 'Lada Hitam & Putih Indonesia',
      nameAr: 'الفلفل الأسود والأبيض الإندونيسي',
      nameJp: 'インドネシア産黒胡椒と白胡椒',
      nameZh: '印尼黑胡椒和白胡椒',
      descEn: 'Premium quality black and white pepper from Bangka and Lampung with strong pungent flavor and aroma.',
      descId: 'Lada hitam dan putih berkualitas premium dari Bangka dan Lampung dengan rasa dan aroma pedas yang kuat.',
      descAr: 'الفلفل الأسود والأبيض عالي الجودة من بانجكا ولامبونج بنكهة ورائحة حادة قوية.',
      descJp: 'バンカとランプン産の強い辛味と香りを持つ高品質の黒胡椒と白胡椒。',
      descZh: '来自邦加和楠榜的优质黑胡椒和白胡椒，具有强烈的辛辣味道和香气。',
      types: 'Black Pepper, White Pepper, Ground, Whole',
      packaging: 'Sealed bags, bulk containers',
      market: 'Global - All markets',
      image: '/ekspor/products/pepper.jpg',
      order: 2
    },
    {
      key: 'clove',
      nameEn: 'Indonesian Cloves',
      nameId: 'Cengkeh Indonesia',
      nameAr: 'القرنفل الإندونيسي',
      nameJp: 'インドネシア産クローブ',
      nameZh: '印尼丁香',
      descEn: 'Premium quality cloves from Maluku and Sulawesi with strong aromatic properties and essential oil content.',
      descId: 'Cengkeh berkualitas premium dari Maluku dan Sulawesi dengan sifat aromatik yang kuat dan kandungan minyak atsiri.',
      descAr: 'القرنفل عالي الجودة من مالوكو وسولاويزي بخصائص عطرية قوية ومحتوى زيت أساسي.',
      descJp: 'マルクとスラウェシ産の強い芳香特性とエッセンシャルオイル含有量を持つ高品質クローブ。',
      descZh: '来自马鲁古和苏拉威西的优质丁香，具有强烈的芳香特性和精油含量。',
      types: 'Whole Cloves, Clove Stems, Ground',
      packaging: 'Sealed bags, moisture-controlled',
      market: 'Asia, Middle East, Europe, Americas',
      image: '/ekspor/products/clove.jpeg',
      order: 3
    },
    {
      key: 'nutmeg',
      nameEn: 'Indonesian Nutmeg & Mace',
      nameId: 'Pala & Fuli Indonesia',
      nameAr: 'جوزة الطيب والصولجان الإندونيسي',
      nameJp: 'インドネシア産ナツメグとメース',
      nameZh: '印尼肉豆蔻和肉豆蔻皮',
      descEn: 'Premium nutmeg and mace from Banda Islands with distinctive warm, sweet, and aromatic flavor profile.',
      descId: 'Pala dan fuli premium dari Kepulauan Banda dengan profil rasa hangat, manis, dan aromatik yang khas.',
      descAr: 'جوزة الطيب والصولجان الممتازة من جزر باندا بنكهة دافئة وحلوة وعطرية مميزة.',
      descJp: 'バンダ諸島産の独特な温かく甘い芳香風味を持つ高品質ナツメグとメース。',
      descZh: '来自班达群岛的优质肉豆蔻和肉豆蔻皮，具有独特的温暖、甜美和芳香风味。',
      types: 'Whole Nutmeg, Ground Nutmeg, Mace',
      packaging: 'Vacuum-sealed, moisture-controlled',
      market: 'Global - All continents',
      image: '/ekspor/products/nutmeg.jpg',
      order: 4
    },
    {
      key: 'cinnamon',
      nameEn: 'Indonesian Cinnamon',
      nameId: 'Kayu Manis Indonesia',
      nameAr: 'القرفة الإندونيسية',
      nameJp: 'インドネシア産シナモン',
      nameZh: '印尼肉桂',
      descEn: 'High-quality cinnamon bark and powder from Sumatra with distinctive sweet aroma and warm flavor.',
      descId: 'Kulit kayu manis dan bubuk berkualitas tinggi dari Sumatera dengan aroma manis yang khas dan rasa hangat.',
      descAr: 'لحاء ومسحوق القرفة عالي الجودة من سومطرة برائحة حلوة مميزة ونكهة دافئة.',
      descJp: 'スマトラ産の独特な甘い香りと温かい風味を持つ高品質のシナモン樹皮と粉末。',
      descZh: '来自苏门答腊的高质量肉桂皮和粉末，具有独特的甜香和温暖风味。',
      types: 'Bark, Powder, Sticks, Cassia',
      packaging: 'Sealed bags, bulk containers',
      market: 'Global - All continents',
      image: '/ekspor/products/cinnamon.jpg',
      order: 5
    },
    {
      key: 'copra',
      nameEn: 'Indonesian Copra',
      nameId: 'Kopra Indonesia',
      nameAr: 'الكوبرا الإندونيسية',
      nameJp: 'インドネシア産コプラ',
      nameZh: '印尼椰干',
      descEn: 'Premium quality dried coconut meat (copra) for coconut oil production and animal feed with high oil content.',
      descId: 'Daging kelapa kering (kopra) berkualitas premium untuk produksi minyak kelapa dan pakan ternak dengan kandungan minyak tinggi.',
      descAr: 'لحم جوز الهند المجفف (الكوبرا) عالي الجودة لإنتاج زيت جوز الهند وعلف الحيوانات بمحتوى زيت عالي.',
      descJp: '高い油分含有量を持つココナッツオイル生産と動物飼料用の高品質乾燥ココナッツ肉（コプラ）。',
      descZh: '用于椰子油生产和动物饲料的优质干椰肉（椰干），油含量高。',
      types: 'Edible Grade, Industrial Grade',
      packaging: 'Bags (25kg, 50kg), bulk shipments',
      market: 'Asia, Europe, Americas',
      image: '/ekspor/products/copra.jpeg',
      order: 6
    },
    {
      key: 'cocoa',
      nameEn: 'Indonesian Cocoa Beans',
      nameId: 'Biji Kakao Indonesia',
      nameAr: 'حبوب الكاكاو الإندونيسية',
      nameJp: 'インドネシア産カカオ豆',
      nameZh: '印尼可可豆',
      descEn: 'Premium fermented cocoa beans from Sulawesi with rich chocolate flavor and high fat content.',
      descId: 'Biji kakao fermentasi premium dari Sulawesi dengan rasa cokelat yang kaya dan kandungan lemak tinggi.',
      descAr: 'حبوب الكاكاو المخمرة الممتازة من سولاويزي بنكهة شوكولاتة غنية ومحتوى دهون عالي.',
      descJp: 'スラウェシ産の豊かなチョコレート風味と高脂肪含有量を持つ高品質発酵カカオ豆。',
      descZh: '来自苏拉威西的优质发酵可可豆，具有浓郁的巧克力风味和高脂肪含量。',
      types: 'Fermented Beans, Dried Beans',
      packaging: 'Jute bags, bulk containers',
      market: 'Europe, Americas, Asia',
      image: '/ekspor/products/cocoa.jpg',
      order: 7
    },
    {
      key: 'cashew',
      nameEn: 'Indonesian Cashew Nuts',
      nameId: 'Kacang Mete Indonesia',
      nameAr: 'الكاجو الإندونيسي',
      nameJp: 'インドネシア産カシューナッツ',
      nameZh: '印尼腰果',
      descEn: 'Premium quality cashew nuts from East Nusa Tenggara with creamy texture and rich buttery flavor.',
      descId: 'Kacang mete berkualitas premium dari Nusa Tenggara Timur dengan tekstur lembut dan rasa mentega yang kaya.',
      descAr: 'الكاجو عالي الجودة من نوسا تنجارا الشرقية بقوام كريمي ونكهة زبدية غنية.',
      descJp: '東ヌサトゥンガラ産のクリーミーな食感と豊かなバター風味を持つ高品質カシューナッツ。',
      descZh: '来自东努沙登加拉的优质腰果，具有奶油质地和浓郁的黄油风味。',
      types: 'Raw, Roasted, Salted, Unsalted',
      packaging: 'Vacuum-sealed bags, tin containers',
      market: 'Global - All markets',
      image: '/ekspor/products/cashew.jpeg',
      order: 8
    },
    {
      key: 'areca-nut',
      nameEn: 'Dried Areca Nut (Betel Nut)',
      nameId: 'Pinang Kering',
      nameAr: 'جوز التنبول المجفف',
      nameJp: '乾燥ビンロウナッツ',
      nameZh: '干槟榔',
      descEn: 'Premium dried areca nut (betel nut) from Sumatra and Kalimantan for traditional and industrial use.',
      descId: 'Pinang kering premium dari Sumatera dan Kalimantan untuk penggunaan tradisional dan industri.',
      descAr: 'جوز التنبول المجفف الممتاز من سومطرة وكاليمانتان للاستخدام التقليدي والصناعي.',
      descJp: 'スマトラとカリマンタン産の伝統的および工業用途向けの高品質乾燥ビンロウナッツ。',
      descZh: '来自苏门答腊和加里曼丹的优质干槟榔，用于传统和工业用途。',
      types: 'Whole Dried, Split Dried',
      packaging: 'Bags (25kg, 50kg), bulk shipments',
      market: 'Asia, Middle East',
      image: '/ekspor/products/dried-areca-nut.jpg',
      order: 9
    },
    {
      key: 'granulated-sugar',
      nameEn: 'Granulated Cane Sugar',
      nameId: 'Gula Pasir Tebu',
      nameAr: 'سكر القصب المحبب',
      nameJp: 'グラニュー糖',
      nameZh: '砂糖',
      descEn: 'High-quality refined granulated cane sugar from Indonesian sugar mills with consistent crystal size.',
      descId: 'Gula pasir tebu olahan berkualitas tinggi dari pabrik gula Indonesia dengan ukuran kristal yang konsisten.',
      descAr: 'سكر القصب المحبب المكرر عالي الجودة من مصانع السكر الإندونيسية بحجم بلوري متسق.',
      descJp: 'インドネシアの製糖工場からの一貫した結晶サイズを持つ高品質精製グラニュー糖。',
      descZh: '来自印尼糖厂的高质量精制砂糖，晶体大小一致。',
      types: 'White Sugar, Premium Grade',
      packaging: 'Bags (25kg, 50kg), bulk shipments',
      market: 'Asia, Africa, Middle East',
      image: '/ekspor/products/granulated-sugar.jpg',
      order: 10
    },
    {
      key: 'palm-sugar',
      nameEn: 'Indonesian Palm Sugar',
      nameId: 'Gula Aren Indonesia',
      nameAr: 'سكر النخيل الإندونيسي',
      nameJp: 'インドネシア産パームシュガー',
      nameZh: '印尼棕榈糖',
      descEn: 'Traditional palm sugar from arenga palm trees with natural caramel flavor and low glycemic index.',
      descId: 'Gula aren tradisional dari pohon aren dengan rasa karamel alami dan indeks glikemik rendah.',
      descAr: 'سكر النخيل التقليدي من أشجار نخيل الأرينجا بنكهة الكراميل الطبيعية ومؤشر نسبة السكر في الدم منخفض.',
      descJp: 'アレンガヤシの木からの天然カラメル風味と低血糖指数を持つ伝統的なパームシュガー。',
      descZh: '来自糖棕榈树的传统棕榈糖，具有天然焦糖风味和低血糖指数。',
      types: 'Block, Granulated, Liquid',
      packaging: 'Sealed bags, containers',
      market: 'Asia, Europe, Americas',
      image: '/ekspor/products/palm-sugar.jpg',
      order: 11
    },
    {
      key: 'charcoal-briquettes',
      nameEn: 'Coconut Shell Charcoal Briquettes',
      nameId: 'Briket Arang Tempurung Kelapa',
      nameAr: 'قوالب الفحم من قشر جوز الهند',
      nameJp: 'ココナッツ殻炭ブリケット',
      nameZh: '椰壳炭砖',
      descEn: 'Premium coconut shell charcoal briquettes with high calorific value, long burning time, and low ash content.',
      descId: 'Briket arang tempurung kelapa premium dengan nilai kalori tinggi, waktu bakar lama, dan kandungan abu rendah.',
      descAr: 'قوالب الفحم من قشر جوز الهند الممتازة بقيمة حرارية عالية ووقت احتراق طويل ومحتوى رماد منخفض.',
      descJp: '高カロリー値、長い燃焼時間、低灰分含有量を持つ高品質ココナッツ殻炭ブリケット。',
      descZh: '优质椰壳炭砖，具有高热值、长燃烧时间和低灰分含量。',
      types: 'Hexagonal, Cube, Custom Shapes',
      packaging: 'Carton boxes, bulk containers',
      market: 'Middle East, Asia, Europe',
      image: '/ekspor/products/charcoal-briquettes.jpg',
      order: 12
    }
  ];

  for (const product of products) {
    await prisma.product.upsert({
      where: { key: product.key },
      update: product,
      create: product
    });
    console.log(`✅ Product created: ${product.nameEn}`);
  }

  console.log('🎉 Database seed completed!');
}

main()
  .catch((e) => {
    console.error('❌ Seed error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
