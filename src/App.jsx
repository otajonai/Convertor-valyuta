import { useState, useEffect } from 'react'
import './App.css'
import { currencyConvert } from './axiosApi';
import { useQuery } from '@tanstack/react-query';

const CURRENCIES = [
  "USD", "UZS", "EUR", "RUB", "KZT", "INR", "GBP", "CNY", "AUD", "JPY", "TRY", "AED", "CAD", "CHF"
];

const TRANSLATIONS = {
  uz: {
    title: "Konvertor",
    subtitle: "Valyuta kurslarini tez va oson hisoblang",
    amount: "Miqdor",
    from: "Dan",
    to: "Ga",
    convert: "Konvertatsiya qilish",
    converting: "Hisoblanmoqda...",
    result: "Natija",
    error: "Xatolik",
    themeLight: "Yorug' rejim",
    themeDark: "Qorong'u rejim"
  },
  ru: {
    title: "Конвертер",
    subtitle: "Рассчитайте курсы валют быстро и легко",
    amount: "Сумма",
    from: "Из",
    to: "В",
    convert: "Конвертировать",
    converting: "Расчет...",
    result: "Результат",
    error: "Ошибка",
    themeLight: "Светлая тема",
    themeDark: "Темная тема"
  },
  en: {
    title: "Converter",
    subtitle: "Calculate exchange rates quickly and easily",
    amount: "Amount",
    from: "From",
    to: "To",
    convert: "Convert Now",
    converting: "Converting...",
    result: "Result",
    error: "Error",
    themeLight: "Light Mode",
    themeDark: "Dark Mode"
  }
};

function App() {
  // Theme logic
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    return saved ? saved === 'dark' : true;
  });

  // Language logic
  const [lang, setLang] = useState(() => {
    const saved = localStorage.getItem('lang');
    return saved || 'uz';
  });

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    if (isDarkMode) {
      document.body.classList.add('dark-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.body.classList.remove('dark-theme');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
  }, [lang]);

  const [amount, setAmount] = useState(1);
  const [fromCurrency, setFromCurrency] = useState("USD");
  const [toCurrency, setToCurrency] = useState("UZS");

  const { data: convertedAmount, isLoading, error, isError, refetch } = useQuery({
    queryKey: ['currency', fromCurrency, toCurrency, amount],
    queryFn: () => currencyConvert(fromCurrency, toCurrency, amount),
    enabled: false,
  });

  const handleCurrencyConvert = () => {
    if (amount > 0) {
      refetch();
    }
  }

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  return (
    <div className="app-container">
      {/* Top Bar with Language and Theme */}
      <div className="top-bar">
        <div className="lang-switcher">
          <button className={`lang-btn ${lang === 'uz' ? 'active' : ''}`} onClick={() => setLang('uz')} title="O'zbekcha">
            UZ
          </button>
          <button className={`lang-btn ${lang === 'ru' ? 'active' : ''}`} onClick={() => setLang('ru')} title="Русский">
            RU
          </button>
          <button className={`lang-btn ${lang === 'en' ? 'active' : ''}`} onClick={() => setLang('en')} title="English">
            EN
          </button>
        </div>

        <button 
          className="theme-toggle" 
          onClick={() => setIsDarkMode(!isDarkMode)}
          title={isDarkMode ? t.themeLight : t.themeDark}
        >
          {isDarkMode ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>
          )}
        </button>
      </div>

      <div className="currency-converter">
        <h1 className="title">{t.title}</h1>
        <p className="subtitle">{t.subtitle}</p>
        
        <div className="input-container">
          <div className="heroui-input-group">
            <label className="input-mini-label">{t.amount}</label>
            <input 
              type="number" 
              value={amount} 
              onChange={(e) => setAmount(e.target.value)} 
              className="amount-input"
              placeholder="0.00"
            />
          </div>

          <div className="selectors-row">
            <div className="currency-box">
              <label className="input-mini-label">{t.from}</label>
              <select 
                value={fromCurrency} 
                onChange={(e) => setFromCurrency(e.target.value)} 
                className="currency-select"
              >
                {CURRENCIES.map((currency) => (
                  <option value={currency} key={currency}>{currency}</option>
                ))}
              </select>
            </div>

            <button className="swap-btn" onClick={handleSwap} title="Swap">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 16V4M7 4L3 8M7 4L11 8M17 8V20M17 20L21 16M17 20L13 16"/>
              </svg>
            </button>

            <div className="currency-box">
              <label className="input-mini-label">{t.to}</label>
              <select 
                value={toCurrency} 
                onChange={(e) => setToCurrency(e.target.value)} 
                className="currency-select"
              >
                {CURRENCIES.map((currency) => (
                  <option value={currency} key={currency}>{currency}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <button 
          onClick={handleCurrencyConvert} 
          disabled={isLoading || !amount || amount <= 0} 
          className="main-button"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                <path d="M21 12a9 9 0 1 1-6.219-8.56" />
              </svg>
              {t.converting}
            </>
          ) : t.convert}
        </button>
        
        {convertedAmount && !isLoading && !isError && (
          <div className="result-display">
            <p className="input-mini-label" style={{textAlign: 'center'}}>{t.result}</p>
            <h2 className="result-val">
              {Number(amount).toLocaleString()} {fromCurrency} = {convertedAmount.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2})} {toCurrency}
            </h2>
          </div>
        )}
        
        {isError && (
          <div className="error-card">
            {t.error}: {error.message}
          </div>
        )}
      </div>
    </div>
  )
}

export default App;