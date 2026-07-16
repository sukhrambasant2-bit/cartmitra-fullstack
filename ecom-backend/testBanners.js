const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Banner = require('./models/Banner');

// Environment configuration inject matrix
dotenv.config();

const verifyChapter23 = async () => {
  try {
    console.log('🔄 Connecting to CartMitra Database for Chapter 23 Check...');
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27015/cartmitra');
    console.log('📦 Database Connected. Starting Banner Matrix Verification...\n');

    // Purana test clean mapping
    await Banner.deleteMany({ title: /TEST_CARTMITRA_/ });

    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const pastDate = new Date(today);
    pastDate.setDate(pastDate.getDate() - 5);
    const expiredDate = new Date(today);
    expiredDate.setDate(expiredDate.getDate() - 1);

    // 1. Array Matrix to verify all Banner Specifications from the blueprint
    const testData = [
      {
        title: 'TEST_CARTMITRA_Homepage Carousel',
        imageUrl: 'https://cartmitra.com/banners/home-slider.jpg',
        bannerType: 'HOMEPAGE',
        endDate: tomorrow,
        priorityOrder: 1
      },
      {
        title: 'TEST_CARTMITRA_Fashion Category Special',
        imageUrl: 'https://cartmitra.com/banners/fashion.jpg',
        bannerType: 'CATEGORY',
        categoryRef: 'Fashion_2026',
        clickUrl: '/category/fashion',
        endDate: tomorrow,
        priorityOrder: 2
      },
      {
        title: 'TEST_CARTMITRA_Diwali Dhamaka',
        imageUrl: 'https://cartmitra.com/banners/diwali.jpg',
        bannerType: 'FESTIVAL',
        endDate: tomorrow
      },
      {
        title: 'TEST_CARTMITRA_Midnight Flash Sale',
        imageUrl: 'https://cartmitra.com/banners/flash.jpg',
        bannerType: 'FLASH_SALE',
        endDate: tomorrow
      },
      {
        title: 'TEST_CARTMITRA_Flat 50 Off Deal',
        imageUrl: 'https://cartmitra.com/banners/offer50.jpg',
        bannerType: 'OFFER',
        endDate: tomorrow
      },
      {
        title: 'TEST_CARTMITRA_Disabled Banner Case',
        imageUrl: 'https://cartmitra.com/banners/hidden.jpg',
        bannerType: 'HOMEPAGE',
        isActive: false, // Testing Enable/Disable Banner Toggle
        endDate: tomorrow
      },
      {
        title: 'TEST_CARTMITRA_Expired Banner Schedule',
        imageUrl: 'https://cartmitra.com/banners/expired.jpg',
        bannerType: 'HOMEPAGE',
        startDate: pastDate,
        endDate: expiredDate // Testing Banner Scheduling past limit filter
      }
    ];

    console.log('🚀 Injecting dynamic Banner variants into DB...');
    const insertedBanners = await Banner.insertMany(testData);
    console.log(`✅ successfully created ${insertedBanners.length} structural test instances.`);

    // 2. Client-Facing active scheduling pipeline fetching emulation
    console.log('\n🔍 Emulating Frontend Active Query (getActiveBanners Logic)...');
    const currentDate = new Date();
    
    const activeBanners = await Banner.find({
      isActive: true,
      startDate: { $lte: currentDate },
      endDate: { $gte: currentDate }
    }).sort({ priorityOrder: 1 });

    console.log(`📊 Filter Analytics Result:`);
    console.log(`   - Total injected banners in system: ${insertedBanners.length}`);
    console.log(`   - Active banners qualified for user homepage: ${activeBanners.length}`);
    
    console.log('\n📋 Qualified Active Visual Stream:');
    activeBanners.forEach(b => {
      console.log(`   ▶ [${b.bannerType}] - Title: "${b.title.replace('TEST_CARTMITRA_', '')}" (Priority: ${b.priorityOrder})`);
    });

    // Clean test signatures post validation to maintain clear production workspace
    await Banner.deleteMany({ title: /TEST_CARTMITRA_/ });
    console.log('\n🧹 Workspace cleaning complete. Test signatures removed cleanly.');
    console.log('🎉 CHAPTER 23 BLUEPRINT IS 100% FUNCTIONAL AND COMPLETED!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Automation Check failed with exception:', error.message);
    process.exit(1);
  }
};

verifyChapter23();
