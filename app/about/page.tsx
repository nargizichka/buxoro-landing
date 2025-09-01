
'use client';

import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useLanguage, useTranslation } from '@/lib/i18n';
import Image from 'next/image';

const AboutPage = () => {
  const { currentLanguage } = useLanguage();
  const aboutTranslations = useTranslation('aboutPage');
  
  const mockAboutData = {
    aboutProject: {
      uz: "Buxoro Ziyorat loyihasi zamonaviy raqamli texnologiyalar yordamida qadimiy Buxoro shahrining eng muqaddas ziyoratgohlarini virtual formatda taqdim etish maqsadida yaratilgan. Bu loyiha orqali foydalanuvchilar 3D virtual muhitda ziyoratgohlarni batafsil ko'rishlari va ularning boy tarixini o'rganishlari mumkin.",
      ru: "Проект 'Бухара Зиярат' создан с целью представления самых священных мест паломничества древней Бухары в виртуальном формате с использованием современных цифровых технологий. Через этот проект пользователи могут подробно рассмотреть места паломничества в 3D виртуальной среде и изучить их богатую историю.",
      en: "The Bukhara Pilgrimage project was created to present the most sacred pilgrimage sites of ancient Bukhara in virtual format using modern digital technologies. Through this project, users can view pilgrimage sites in detail in a 3D virtual environment and study their rich history.",
      tr: "Buhara Ziyaret projesi, modern dijital teknolojiler kullanarak antik Buhara şehrinin en kutsal ziyaret yerlerini sanal formatta sunmak amacıyla oluşturulmuştur. Bu proje aracılığıyla kullanıcılar, ziyaret yerlerini 3D sanal ortamda ayrıntılı olarak görebilir ve zengin tarihlerini öğrenebilirler.",
      ar: "تم إنشاء مشروع 'بخارى زيارة' بهدف تقديم أقدس أماكن الحج في مدينة بخارى القديمة بصيغة افتراضية باستخدام التقنيات الرقمية الحديثة. من خلال هذا المشروع، يمكن للمستخدمين مشاهدة أماكن الحج بالتفصيل في بيئة افتراضية ثلاثية الأبعاد ودراسة تاريخها الغني."
    },
    purposeOfTheProject: {
      uz: "Loyihaning asosiy maqsadi - Buxoroning boy ma'naviy merosini kelajak avlodlar uchun saqlab qolish va dunyo bo'ylab barcha musulmonlar uchun virtual ziyorat imkoniyatini yaratish. Shuningdek, tarixiy yodgorliklarni zamonaviy texnologiyalar orqali targ'ib qilish va madaniy turizm rivojlantirishga hissa qo'shish.",
      ru: "Основная цель проекта - сохранить богатое духовное наследие Бухары для будущих поколений и создать возможность виртуального паломничества для всех мусульман по всему миру. Также продвигать исторические памятники через современные технологии и способствовать развитию культурного туризма.",
      en: "The main goal of the project is to preserve Bukhara's rich spiritual heritage for future generations and create virtual pilgrimage opportunities for all Muslims worldwide. Also to promote historical monuments through modern technologies and contribute to the development of cultural tourism.",
      tr: "Projenin temel amacı, Buhara'nın zengin manevi mirasını gelecek nesiller için korumak ve dünya çapındaki tüm Müslümanlar için sanal hac imkanı yaratmaktır. Ayrıca, tarihi anıtları modern teknolojiler aracılığıyla tanıtmak ve kültürel turizmin gelişimine katkıda bulunmak.",
      ar: "الهدف الرئيسي للمشروع هو الحفاظ على التراث الروحي الغني لبخارى للأجيال القادمة وإنشاء فرص الحج الافتراضي لجميع المسلمين في جميع أنحاء العالم. كما يهدف إلى الترويج للمعالم التاريخية من خلال التقنيات الحديثة والمساهمة في تطوير السياحة الثقافية."
    },
    about: {
      uz: "Buxoro - Islom dunyosining eng qadimiy va muhim markazlaridan biri. Bu shahar ming yillar davomida ilm, madaniyat va ma'naviyat maskani bo'lib kelgan. Bu yerda ko'plab buyuk allomalar, sufiy pir va eshonlar yashab ijod qilgan. Bugungi kunda Buxoro YUNESKOning Jahon merosi ro'yxatiga kiritilgan va o'zining noyob me'moriy yodgorliklari bilan butun dunyoga mashhur.",
      ru: "Бухара - один из древнейших и важнейших центров исламского мира. Этот город на протяжении тысячелетий был центром науки, культуры и духовности. Здесь жили и творили многие великие ученые, суфийские пиры и шейхи. Сегодня Бухара включена в Список всемирного наследия ЮНЕСКО и известна во всем мире своими уникальными архитектурными памятниками.",
      en: "Bukhara is one of the oldest and most important centers of the Islamic world. This city has been a center of science, culture and spirituality for millennia. Many great scholars, Sufi pirs and sheiks lived and worked here. Today, Bukhara is included in the UNESCO World Heritage List and is known worldwide for its unique architectural monuments.",
      tr: "Buhara, İslam dünyasının en eski ve en önemli merkezlerinden biridir. Bu şehir bin yıllardır bilim, kültür ve maneviyat merkezi olmuştur. Burada birçok büyük âlim, sufi pir ve şeyh yaşamış ve eser vermiştir. Bugün Buhara, UNESCO Dünya Mirası Listesi'ne dahil edilmiş ve benzersiz mimari anıtlarıyla dünya çapında tanınmaktadır.",
      ar: "بخارى هي واحدة من أقدم وأهم مراكز العالم الإسلامي. كانت هذه المدينة مركزاً للعلم والثقافة والروحانية لآلاف السنين. عاش وأبدع هنا العديد من العلماء العظام والأولياء الصوفيين والمشايخ. اليوم، تُدرج بخارى في قائمة التراث العالمي لليونسكو وتشتهر في جميع أنحاء العالم بمعالمها المعمارية الفريدة."
    },
    aboutImg: "https://readdy.ai/api/search-image?query=Panoramic%20view%20of%20ancient%20Bukhara%20city%20with%20historic%20Islamic%20architecture%2C%20traditional%20buildings%2C%20minarets%2C%20domes%2C%20UNESCO%20world%20heritage%20site%2C%20cultural%20landscape%2C%20golden%20hour%20lighting&width=800&height=600&seq=about1&orientation=landscape"
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50 to-white">
      <Header />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero Section */}
          <div className="text-center mb-12 lg:mb-16">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-emerald-900 mb-4 lg:mb-6">
              {aboutTranslations.pageTitle}
            </h1>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
              {aboutTranslations.pageDescription}
            </p>
          </div>

          {/* Project About Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 lg:mb-20">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-6 lg:mb-8">
                {aboutTranslations['projectAbout_title']}
              </h2>
              <div className="prose prose-lg text-gray-600 leading-relaxed">
                <p className="mb-6 text-sm sm:text-base lg:text-lg">
                  {mockAboutData.aboutProject[currentLanguage as keyof typeof mockAboutData.aboutProject]}
                </p>
                <div className="bg-emerald-50 rounded-xl p-4 sm:p-6 my-6 lg:my-8">
                  <h3 className="text-xl lg:text-2xl font-semibold text-emerald-900 mb-4">
                    {aboutTranslations['projectAbout_features_title']}
                  </h3>
                  <ul className="space-y-3">
                    <li className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-check-line text-emerald-700 text-sm"></i>
                      </div>
                      <span className="text-sm lg:text-base">{aboutTranslations['projectAbout_features_virtualView']}</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-check-line text-emerald-700 text-sm"></i>
                      </div>
                      <span className="text-sm lg:text-base">{aboutTranslations['projectAbout_features_multiLanguage']}</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-check-line text-emerald-700 text-sm"></i>
                      </div>
                      <span className="text-sm lg:text-base">{aboutTranslations['projectAbout_features_highQuality']}</span>
                    </li>
                    <li className="flex items-center space-x-3">
                      <div className="w-6 h-6 bg-emerald-200 rounded-full flex items-center justify-center flex-shrink-0">
                        <i className="ri-check-line text-emerald-700 text-sm"></i>
                      </div>
                      <span className="text-sm lg:text-base">{aboutTranslations['projectAbout_features_historical']}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image 
                  src={mockAboutData.aboutImg}
                  alt="Buxoro shahrining manzarasi"
                  width={800}
                  height={600}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 lg:-bottom-8 lg:-right-8 w-24 h-24 lg:w-32 lg:h-32 bg-gradient-to-r from-emerald-600 to-teal-600 rounded-full flex items-center justify-center">
                <i className="ri-ancient-gate-line text-white text-2xl lg:text-4xl"></i>
              </div>
            </div>
          </div>

          {/* Project Purpose Section */}
          <div className="bg-white rounded-2xl lg:rounded-3xl shadow-lg p-6 sm:p-8 lg:p-12 mb-16 lg:mb-20">
            <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-6 lg:mb-8 text-center">
              {aboutTranslations['projectPurpose_title']}
            </h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed text-center mb-8 lg:mb-12">
                {mockAboutData.purposeOfTheProject[currentLanguage as keyof typeof mockAboutData.purposeOfTheProject]}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                <div className="text-center">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6">
                    <i className="ri-shield-check-line text-emerald-600 text-2xl lg:text-3xl"></i>
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold text-emerald-900 mb-3">
                    {aboutTranslations['projectPurpose_preservation_title']}
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base">
                    {aboutTranslations['projectPurpose_preservation_description']}
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6">
                    <i className="ri-global-line text-emerald-600 text-2xl lg:text-3xl"></i>
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold text-emerald-900 mb-3">
                    {aboutTranslations['projectPurpose_globalAccess_title']}
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base">
                    {aboutTranslations['projectPurpose_globalAccess_description']}
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 lg:w-20 lg:h-20 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4 lg:mb-6">
                    <i className="ri-graduation-cap-line text-emerald-600 text-2xl lg:text-3xl"></i>
                  </div>
                  <h3 className="text-lg lg:text-xl font-semibold text-emerald-900 mb-3">
                    {aboutTranslations['projectPurpose_education_title']}
                  </h3>
                  <p className="text-gray-600 text-sm lg:text-base">
                    {aboutTranslations['projectPurpose_education_description']}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* About Bukhara Section */}
          <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl lg:rounded-3xl p-6 sm:p-8 lg:p-12 text-white">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-bold mb-6 lg:mb-8">
                  {aboutTranslations['bukhara_title']}
                </h2>
                <div className="prose prose-lg text-white/90 leading-relaxed">
                  <p className="mb-6 text-sm sm:text-base lg:text-lg">
                    {mockAboutData.about[currentLanguage as keyof typeof mockAboutData.about]}
                  </p>
                  <div className="bg-white/10 rounded-xl p-4 lg:p-6 mt-6 lg:mt-8">
                    <h3 className="text-xl lg:text-2xl font-semibold mb-4">
                      {aboutTranslations['bukhara_importance_title']}
                    </h3>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <i className="ri-star-line mt-1 flex-shrink-0"></i>
                        <span className="text-sm lg:text-base">{aboutTranslations['bukhara_importance_unesco']}</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <i className="ri-star-line mt-1 flex-shrink-0"></i>
                        <span className="text-sm lg:text-base">{aboutTranslations['bukhara_importance_history']}</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <i className="ri-star-line mt-1 flex-shrink-0"></i>
                        <span className="text-sm lg:text-base">{aboutTranslations['bukhara_importance_monuments']}</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <i className="ri-star-line mt-1 flex-shrink-0"></i>
                        <span className="text-sm lg:text-base">{aboutTranslations['bukhara_importance_center']}</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4 lg:gap-6">
                <div className="bg-white/10 rounded-xl p-4 lg:p-6 text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">140+</div>
                  <div className="text-white/80 text-xs sm:text-sm lg:text-base">{aboutTranslations['bukhara_stats_monuments']}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 lg:p-6 text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">2500</div>
                  <div className="text-white/80 text-xs sm:text-sm lg:text-base">{aboutTranslations['bukhara_stats_history']}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 lg:p-6 text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">15+</div>
                  <div className="text-white/80 text-xs sm:text-sm lg:text-base">{aboutTranslations['bukhara_stats_shrines']}</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4 lg:p-6 text-center">
                  <div className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-2">1000+</div>
                  <div className="text-white/80 text-xs sm:text-sm lg:text-base">{aboutTranslations['bukhara_stats_heritage']}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default AboutPage;
