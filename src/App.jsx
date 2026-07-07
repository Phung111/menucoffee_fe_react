import React, { useState, useEffect } from 'react';
import { Info } from 'lucide-react';
import { ConfigProvider, theme } from 'antd';
import { useTranslation } from 'react-i18next';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Featured from './components/Featured';
import MenuSection from './components/MenuSection';
import Footer from './components/Footer';
import DrinkModal from './components/DrinkModal';
import SettingsModal from './components/SettingsModal';
import { fetchCafeMenu } from './utils/googleSheetParser';

// Default Spreadsheet ID (Demo Sheet)
const DEFAULT_SHEET_ID = import.meta.env.VITE_GOOGLE_SHEET_ID || '1vHq0dE1XjQ9gP5fR7dJ8_67X8hY9Jt45aK7LpMNo_DE';

// Helper to get localized mock data on the fly
const getMockMenu = (t) => [
  {
    category: t('menu.all') === 'All' ? 'Coffee' : 'Cà phê',
    name: t('menu.all') === 'All' ? 'Antigravity Salted Coffee' : 'Cà phê Muối Antigravity',
    description: t('menu.all') === 'All' 
      ? 'A perfect combination of smooth, savory salted egg cream and traditional rich dark drip coffee.' 
      : 'Sự hòa quyện tuyệt hảo giữa lớp kem trứng muối mịn màng mằn mặn và cốt cà phê phin đắng đậm đà truyền thống.',
    price: 39000,
    imageUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80",
    isPopular: true,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Coffee' : 'Cà phê',
    name: t('menu.all') === 'All' ? 'Sweet Condensed Milk Coffee' : 'Bạc Xỉu Kem Béo',
    description: t('menu.all') === 'All' 
      ? 'Light espresso combined with premium condensed milk, topped with a delicious layer of rich cream.' 
      : 'Cà phê espresso nhẹ nhàng kết hợp cùng sữa đặc hảo hạng, phủ bên trên lớp kem tươi béo ngậy hấp dẫn.',
    price: 35000,
    imageUrl: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&auto=format&fit=crop&q=80",
    isPopular: false,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Coffee' : 'Cà phê',
    name: t('menu.all') === 'All' ? 'Orange Cold Brew' : 'Cold Brew Cam Vàng',
    description: t('menu.all') === 'All' 
      ? 'Refreshing 16-hour slow-dripped cold brew coffee infused with sweet and sour orange marmalade.' 
      : 'Cà phê ủ lạnh 16 tiếng thanh mát kết hợp cùng mứt cam vàng chua ngọt giải nhiệt sảng khoái.',
    price: 45000,
    imageUrl: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80",
    isPopular: false,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Fruit Tea' : 'Trà Trái Cây',
    name: t('menu.all') === 'All' ? 'Peach Orange Lemongrass Honey Tea' : 'Trà Đào Cam Sả Mật Ong',
    description: t('menu.all') === 'All' 
      ? 'Fragrant black tea base, handmade orange lemongrass marmalade and sweet juicy peach slices.' 
      : 'Cốt trà đen thơm nhẹ, mứt cam sả nấu thủ công thơm nồng và những lát đào tươi mọng nước ngọt thanh.',
    price: 42000,
    imageUrl: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&auto=format&fit=crop&q=80",
    isPopular: true,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Fruit Tea' : 'Trà Trái Cây',
    name: t('menu.all') === 'All' ? 'Mulberry Jasmine Tea with Grass Jelly' : 'Trà Dâu Lài Thạch Dừa',
    description: t('menu.all') === 'All' 
      ? 'Freshly crushed sweet and sour strawberries with pure jasmine green tea, served with chewy coconut jelly.' 
      : 'Sự kết hợp giữa cốt trà hoa lài thanh khiết và dâu tây tươi nghiền nát, nhai kèm thạch dừa giòn sần sật.',
    price: 45000,
    imageUrl: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&auto=format&fit=crop&q=80",
    isPopular: false,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Pastry' : 'Bánh Ngọt',
    name: t('menu.all') === 'All' ? 'French Espresso Tiramisu' : 'Tiramisu Espresso Pháp',
    description: t('menu.all') === 'All' 
      ? 'Ladyfinger sponge soaked in rich espresso, layered with creamy mascarpone, dusted with cocoa powder.' 
      : 'Bánh bông lan Savoiardi tẩm cốt espresso nồng nàn, xếp lớp cùng kem mascarpone béo ngậy, phủ bột cacao nguyên chất.',
    price: 49000,
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600&auto=format&fit=crop&q=80",
    isPopular: true,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Pastry' : 'Bánh Ngọt',
    name: t('menu.all') === 'All' ? 'Garlic Butter Croissant' : 'Croissant Bơ Tỏi Nướng Giòn',
    description: t('menu.all') === 'All' 
      ? 'Buttery French croissant brushed with sweet garlic butter, baked with melted cheese.' 
      : 'Bánh sừng bò Pháp ngập hương bơ thơm lừng, phủ sốt bơ tỏi và phô mai nướng xém cạnh thơm phức.',
    price: 38000,
    imageUrl: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80",
    isPopular: false,
    isAvailable: true
  },
  {
    category: t('menu.all') === 'All' ? 'Pastry' : 'Bánh Ngọt',
    name: t('menu.all') === 'All' ? 'Passion Fruit Mousse' : 'Mousse Chanh Dây Phô Mai',
    description: t('menu.all') === 'All' 
      ? 'Tangy passion fruit curd combined with layers of airy, light cream cheese mousse.' 
      : 'Vị chua thanh mát lành của nước cốt chanh dây hòa quyện cùng mousse kem phô mai dịu ngọt mát lạnh.',
    price: 36000,
    imageUrl: "https://images.unsplash.com/photo-1524351199679-46cddf530c04?w=600&auto=format&fit=crop&q=80",
    isPopular: false,
    isAvailable: false
  }
];

function App() {
  const { t, i18n } = useTranslation();
  
  // Theme state: default to true (Dark mode)
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  const [sheetId, setSheetId] = useState(() => {
    return localStorage.getItem('google_sheet_id') || DEFAULT_SHEET_ID;
  });
  
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [usingFallback, setUsingFallback] = useState(false);
  
  const [selectedItem, setSelectedItem] = useState(null);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Sync dark class with document element
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    async function loadMenu() {
      setLoading(true);
      setError(null);
      setUsingFallback(false);
      try {
        const data = await fetchCafeMenu(sheetId);
        if (data && data.length > 0) {
          setMenuItems(data);
        } else {
          throw new Error("No data in sheet");
        }
      } catch (err) {
        console.warn("Google Sheet error, using mock fallback:", err);
        setMenuItems(getMockMenu(t));
        setUsingFallback(true);
      } finally {
        setLoading(false);
      }
    }

    loadMenu();
  }, [sheetId, i18n.language]); // reload menu when language changes if using local translation

  const toggleLanguage = () => {
    const nextLang = i18n.language === 'vi' ? 'en' : 'vi';
    i18n.changeLanguage(nextLang);
    localStorage.setItem('language', nextLang);
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: isDark ? theme.darkAlgorithm : theme.defaultAlgorithm,
        token: {
          colorPrimary: isDark ? '#f2a452' : '#dc691a', // Amber/gold primary color
          colorBgContainer: isDark ? '#121218' : '#ffffff',
          colorBgLayout: isDark ? '#060608' : '#f7f6f3',
          colorText: isDark ? '#f3f4f6' : '#1c1917',
          colorBorder: isDark ? 'rgba(255, 255, 255, 0.08)' : 'rgba(0, 0, 0, 0.08)',
        },
      }}
    >
      <div className="min-h-screen bg-stone-50 text-stone-900 dark:bg-[#060608] dark:text-white flex flex-col transition-colors duration-300">
        {/* Navbar */}
        <Navbar 
          onOpenSettings={() => setIsSettingsOpen(true)} 
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
          onToggleLang={toggleLanguage}
          currentLang={i18n.language}
        />

        {/* Hero Banner */}
        <Hero />

        {/* Demo Warning Banner */}
        {usingFallback && (
          <div className="bg-amber-500/10 border-y border-amber-500/20 py-3.5 px-4 text-center text-xs text-amber-700 dark:text-amber-400 flex items-center justify-center gap-2 z-30 sticky top-20 backdrop-blur-md">
            <Info className="h-4 w-4 shrink-0" />
            <span>
              {t('banner.warning')}
            </span>
          </div>
        )}

        {/* Main Content Area */}
        {loading ? (
          <div className="flex-grow flex flex-col items-center justify-center py-32 space-y-4">
            <div className="w-12 h-12 border-4 border-amber-500/20 border-t-amber-500 rounded-full animate-spin" />
            <p className="text-gray-500 dark:text-gray-400 font-light tracking-wide text-sm">
              {i18n.language === 'en' ? 'Loading menu data...' : 'Đang tải dữ liệu thực đơn...'}
            </p>
          </div>
        ) : (
          <main className="flex-grow">
            {/* Signature Menu */}
            <Featured items={menuItems} onSelectItem={setSelectedItem} />

            {/* Full Menu Grid */}
            <MenuSection items={menuItems} onSelectItem={setSelectedItem} />
          </main>
        )}

        {/* Footer */}
        <Footer />

        {/* Modals */}
        {selectedItem && (
          <DrinkModal item={selectedItem} onClose={() => setSelectedItem(null)} />
        )}

        {isSettingsOpen && (
          <SettingsModal
            currentId={sheetId}
            onSave={(newId) => {
              setSheetId(newId);
              localStorage.setItem('google_sheet_id', newId);
              setIsSettingsOpen(false);
            }}
            onReset={() => {
              setSheetId(DEFAULT_SHEET_ID);
              localStorage.removeItem('google_sheet_id');
              setIsSettingsOpen(false);
            }}
            onClose={() => setIsSettingsOpen(false)}
          />
        )}
      </div>
    </ConfigProvider>
  );
}

export default App;
