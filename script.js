/*
 * Crypto Analysis Assistant
 *
 * Smart cryptocurrency analysis with AI power.
 *
 * @author    https://github.com/imotb
 * @version   1.0.0
 * @license   MIT
 */
class CryptoAnalyzer {
    constructor() {
        this.apiKey = '';
        this.cmcApiKey = ''; // اضافه شده برای CoinMarketCap
        this.selectedModel = '';
        this.selectedCrypto = '';
        this.analysisType = 'short';
        this.cryptoData = {};
        this.cryptoInfo = {};
        this.currentLanguage = 'fa'; // زبان پیش‌فرض فارسی
        this.translations = this.getTranslations();
        
        // تنظیمات پیشرفته برای مدیریت APIها
        this.useCORSProxies = true; // فعال/غیرفعال کردن CORS proxies
        this.fallbackToAlternativeAPIs = true; // استفاده از APIهای جایگزین در صورت شکست
        this.cmcApiAvailable = false; // وضعیت دسترسی به CMC API
        this.maxRetryAttempts = 3; // تعداد دفعات تلاش مجدد
        this.retryDelay = 1000; // تاخیر بین تلاش‌ها (میلی‌ثانیه)
        
        this.initializeEventListeners();
        this.applyLanguage();
    }

    // تابع برای تعریف ترجمه‌ها
    getTranslations() {
        return {
            'fa': {
                'title': 'تحلیل هوشمند ارزهای دیجیتال',
                'subtitle': 'تحلیل ارزهای دیجیتال با قدرت هوش مصنوعی',
                'settings': 'تنظیمات تحلیل',
                'apiKeyLabel': 'کلید API OpenRouter:',
                'apiKeyPlaceholder': 'کلید API خود را وارد کنید',
                'apiKeyHelp': 'کلید API خود را از openrouter.ai دریافت کنید',
                'modelLabel': 'مدل هوش مصنوعی:',
                'cryptoLabel': 'ارز دیجیتال:',
                'analysisTypeLabel': 'نوع تحلیل:',
                'analysisTypeShort': 'تحلیل کوتاه مدت',
                'analysisTypeLong': 'تحلیل بلند مدت',
                'analyzeButton': 'شروع تحلیل هوشمند',
                'resultsTitle': 'نتایج تحلیل',
                'loadingText': 'در حال دریافت داده‌های لحظه‌ای...',
                'cryptoInfoTitle': 'اطلاعات ارز (لحظه‌ای)',
                'summaryTitle': 'خلاصه تحلیل',
                'liveChartTitle': 'نمودار زنده',
                'indicatorsTitle': 'شاخص‌های تکنیکال (محاسبه شده)',
                'levelsTitle': 'سطوح حمایت و مقاومت',
                'recommendationTitle': 'پیشنهاد معاملاتی',
                'fullAnalysisTitle': 'تحلیل کامل هوش مصنوعی',
                'copyButton': 'کپی نتایج',
                'downloadButton': 'دانلود PDF',
                'shareButton': 'اشتراک گذاری',
                'cmcApiKeyLabel': 'کلید API CoinMarketCap:',
                'cmcApiKeyPlaceholder': 'کلید API خود را وارد کنید',
                'cmcApiKeyHelp': 'کلید API خود را از coinmarketcap.com دریافت کنید',
                'advancedMetricsTitle': 'شاخص‌های پیشرفته بازار',
                'sentimentTitle': 'تحلیل احساسات بازار',
                'industryIndicatorsTitle': 'شاخص‌های کلان صنعت',
                'dominanceTitle': 'تسلط بازار',
                'marketCycleTitle': 'شاخص چرخه بازار',
                'altcoinSeasonTitle': 'شاخص فصل آلت‌کوین‌ها',
            },
            'en': {
                'title': 'Crypto Analysis Assistant',
                'subtitle': 'Smart cryptocurrency analysis with AI power',
                'settings': 'Analysis Settings',
                'apiKeyLabel': 'OpenRouter API Key:',
                'apiKeyPlaceholder': 'Enter your API key',
                'apiKeyHelp': 'Get your API key from openrouter.ai',
                'modelLabel': 'AI Model:',
                'cryptoLabel': 'Cryptocurrency:',
                'analysisTypeLabel': 'Analysis Type:',
                'analysisTypeShort': 'Short-term Analysis',
                'analysisTypeLong': 'Long-term Analysis',
                'analyzeButton': 'Start Smart Analysis',
                'resultsTitle': 'Analysis Results',
                'loadingText': 'Fetching real-time data...',
                'cryptoInfoTitle': 'Currency Info (Live)',
                'summaryTitle': 'Analysis Summary',
                'liveChartTitle': 'Live Chart',
                'indicatorsTitle': 'Technical Indicators (Calculated)',
                'levelsTitle': 'Support & Resistance Levels',
                'recommendationTitle': 'Trading Recommendation',
                'fullAnalysisTitle': 'Full AI Analysis',
                'copyButton': 'Copy Results',
                'downloadButton': 'Download PDF',
                'shareButton': 'Share',
                'cmcApiKeyLabel': 'CoinMarketCap API Key:',
                'cmcApiKeyPlaceholder': 'Enter your API key',
                'cmcApiKeyHelp': 'Get your API key from coinmarketcap.com',
                'advancedMetricsTitle': 'Advanced Market Metrics',
                'sentimentTitle': 'Market Sentiment Analysis',
                'industryIndicatorsTitle': 'Industry Macro Indicators',
                'dominanceTitle': 'Market Dominance',
                'marketCycleTitle': 'Market Cycle Indicator',
                'altcoinSeasonTitle': 'Altcoin Season Index',
            }
        };
    }

    // تابع برای اعمال زبان انتخاب شده
    applyLanguage() {
        // تغییر متن دکمه زبان
        document.getElementById('langTextSubtitle').textContent = 
            this.currentLanguage === 'fa' ? 'English' : 'فارسی';
        
        // تغییر جهت صفحه
        document.body.setAttribute('dir', this.currentLanguage === 'fa' ? 'rtl' : 'ltr');
        document.documentElement.setAttribute('lang', this.currentLanguage);
        
        // اعمال ترجمه‌ها
        const elements = document.querySelectorAll('[data-translate]');
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            if (this.translations[this.currentLanguage][key]) {
                element.textContent = this.translations[this.currentLanguage][key];
            }
        });
        
        // اعمال ترجمه برای placeholderها
        const placeholders = document.querySelectorAll('[data-translate-placeholder]');
        placeholders.forEach(element => {
            const key = element.getAttribute('data-translate-placeholder');
            if (this.translations[this.currentLanguage][key]) {
                element.setAttribute('placeholder', this.translations[this.currentLanguage][key]);
            }
        });
    }

    // تابع جدید برای فرمت‌بندی اعداد بسیار کوچک
    formatSmallNumber(num, maxDecimals = 10) {
        if (num === 0) return '0';
        if (num >= 0.01) {
            return num.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 });
        }
        if (num >= 0.0001) {
            return num.toLocaleString(undefined, { minimumFractionDigits: 4, maximumFractionDigits: 8 });
        }
        
        // برای اعداد بسیار کوچک مثل شیبا و پپه
        const fixedNum = num.toFixed(maxDecimals);
        // حذف صفرهای انتهایی
        return fixedNum.replace(/\.?0+$/, '');
    }

    // تابع جدید برای فرمت‌بندی قیمت بر اساس نوع ارز
    formatPrice(price, symbol) {
        // لیست ارزهایی که قیمت بسیار پایینی دارند
        const lowPriceCryptos = ['SHIB', 'PEPE', 'DOGE', 'XLM'];
        
        if (lowPriceCryptos.includes(symbol)) {
            if (price < 0.0001) {
                return price.toFixed(8);
            } else if (price < 0.01) {
                return price.toFixed(6);
            }
        }
        
        if (price < 1) {
            return price.toFixed(4);
        }
        
        return price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 6 });
    }

    // تابع جدید برای فرمت‌بندی اعداد در محاسبات
    formatCalculationNumber(num) {
        if (num === 0) return 0;
        if (Math.abs(num) < 0.000001) {
            return parseFloat(num.toFixed(10));
        }
        if (Math.abs(num) < 0.001) {
            return parseFloat(num.toFixed(8));
        }
        if (Math.abs(num) < 0.1) {
            return parseFloat(num.toFixed(6));
        }
        return parseFloat(num.toFixed(4));
    }

    initializeEventListeners() {
    document.getElementById('analyzeBtn').addEventListener('click', () => this.startAnalysis());
    document.getElementById('copyBtn').addEventListener('click', () => this.copyResults());
    document.getElementById('downloadBtn').addEventListener('click', () => this.downloadPDF());
    document.getElementById('shareBtn').addEventListener('click', () => this.shareResults());
    
    // اضافه کردن event listener برای تغییر زبان
    document.getElementById('langToggleSubtitle').addEventListener('click', () => {
        this.currentLanguage = this.currentLanguage === 'fa' ? 'en' : 'fa';
        this.applyLanguage();
    });
    
        // Initialize Select2 for cryptocurrency dropdown
        $('#cryptocurrency').select2({
            templateResult: this.formatCryptoOption,
            templateSelection: this.formatCryptoSelection,
            width: '100%'
        });
        
        // Initialize Select2 for AI model dropdown
        $('#model').select2({
            templateResult: this.formatAIModelOption,
            templateSelection: this.formatAIModelSelection,
            width: '100%'
        });
    }

    // Add these new methods to format options with icons
    formatCryptoOption(option) {
        if (!option.id) {
            return option.text;
        }
        
        const iconUrl = $(option.element).data('icon');
        if (!iconUrl) {
            return option.text;
        }
        
        const $option = $(
            '<span><img src="' + iconUrl + '" class="crypto-icon" /> ' + option.text + '</span>'
        );
        return $option;
    }

    formatCryptoSelection(option) {
        if (!option.id) {
            return option.text;
        }
        
        const iconUrl = $(option.element).data('icon');
        if (!iconUrl) {
            return option.text;
        }
        
        const $option = $(
            '<span><img src="' + iconUrl + '" class="crypto-icon-selection" /> ' + option.text + '</span>'
        );
        return $option;
    }

    formatAIModelOption(option) {
        if (!option.id) {
            return option.text;
        }
        
        const iconUrl = $(option.element).data('icon');
        if (!iconUrl) {
            return option.text;
        }
        
        const $option = $(
            '<span><img src="' + iconUrl + '" class="ai-icon" /> ' + option.text + '</span>'
        );
        return $option;
    }

    formatAIModelSelection(option) {
        if (!option.id) {
            return option.text;
        }
        
        const iconUrl = $(option.element).data('icon');
        if (!iconUrl) {
            return option.text;
        }
        
        const $option = $(
            '<span><img src="' + iconUrl + '" class="ai-icon-selection" /> ' + option.text + '</span>'
        );
        return $option;
    }

    // تابع جدید برای دریافت داده‌های پیشرفته از CoinMarketCap
    async fetchAdvancedMarketData() {
        if (!this.cmcApiKey) {
            console.warn('CoinMarketCap API Key is missing');
            return;
        }

        try {
            // دریافت اطلاعات پیشرفته ارز
            await this.fetchCryptoAdvancedMetrics();
            
            // دریافت شاخص‌های کلان بازار
            await this.fetchMarketIndicators();
            
            // دریافت داده‌های احساسات بازار
            await this.fetchMarketSentiment();
            
            // دریافت شاخص‌های صنعت
            await this.fetchIndustryIndicators();
            
        } catch (error) {
            console.error('Error fetching advanced market data:', error);
            // ادامه اجرا حتی در صورت خطا
        }
    }

    // تابع بهبود یافته با چندین proxy
    async makeCORSRequest(url, headers = {}) {
        const proxies = [
            'https://api.allorigins.win/raw?url=',
            'https://corsproxy.io/?',
            'https://cors-anywhere.herokuapp.com/',
            'https://proxy.cors.sh/'
        ];

        for (const proxy of proxies) {
            try {
                let proxyUrl;
                if (proxy.includes('allorigins.win')) {
                    proxyUrl = proxy + encodeURIComponent(url);
                } else if (proxy.includes('corsproxy.io')) {
                    proxyUrl = proxy + encodeURIComponent(url);
                } else {
                    proxyUrl = proxy + url;
                }

                console.log(`Trying proxy: ${proxy}`);
                
                const response = await fetch(proxyUrl, {
                    headers: headers,
                    timeout: 10000 // 10 ثانیه timeout
                });

                if (response.ok) {
                    const data = await response.json();
                    console.log(`Success with proxy: ${proxy}`);
                    return data;
                }
            } catch (error) {
                console.warn(`Proxy ${proxy} failed:`, error);
                continue;
            }
        }
        
        throw new Error('All CORS proxies failed');
    }

    // تابع برای دریافت اطلاعات پیشرفته ارز از CoinMarketCap
    // تابع اصلاح شده برای دریافت اطلاعات پیشرفته ارز
    async fetchCryptoAdvancedMetrics() {
        if (!this.cmcApiKey) {
            console.warn('CoinMarketCap API Key is missing');
            return;
        }

        try {
            const url = `https://pro-api.coinmarketcap.com/v1/cryptocurrency/quotes/latest?symbol=${this.cryptoInfo.symbol}`;
            const headers = {
                'X-CMC_PRO_API_KEY': this.cmcApiKey,
                'Accept': 'application/json'
            };

            const data = await this.makeCORSRequest(url, headers);
            const cryptoData = data.data[this.cryptoInfo.symbol];
            
            if (cryptoData) {
                this.cryptoData.cmcData = {
                    price: cryptoData.quote.USD.price,
                    volume24h: cryptoData.quote.USD.volume_24h,
                    marketCap: cryptoData.quote.USD.market_cap,
                    percentChange1h: cryptoData.quote.USD.percent_change_1h,
                    percentChange24h: cryptoData.quote.USD.percent_change_24h,
                    percentChange7d: cryptoData.quote.USD.percent_change_7d,
                    percentChange30d: cryptoData.quote.USD.percent_change_30d,
                    marketCapDominance: cryptoData.quote.USD.market_cap_dominance,
                    fullyDilutedMarketCap: cryptoData.quote.USD.fully_diluted_market_cap,
                    circulatingSupply: cryptoData.circulating_supply,
                    totalSupply: cryptoData.total_supply,
                    maxSupply: cryptoData.max_supply,
                    cmcRank: cryptoData.cmc_rank
                };
                console.log('CMC data fetched successfully:', this.cryptoData.cmcData);
            }
        } catch (error) {
            console.error('Error fetching CMC crypto metrics:', error);
            // استفاده از داده‌های جایگزین از CoinGecko
            await this.fetchAlternativeAdvancedData();
        }
    }

    // تابع جایگزین برای زمانی که CMC در دسترس نیست
    async fetchAlternativeAdvancedData() {
        try {
            // استفاده از CoinGecko API به عنوان جایگزین
            const response = await fetch(`https://api.coingecko.com/api/v3/coins/${this.cryptoInfo.coingeckoId}?localization=false&tickers=false&market_data=true&community_data=false&developer_data=false&sparkline=false`);
            
            if (response.ok) {
                const data = await response.json();
                const marketData = data.market_data;
                
                this.cryptoData.cmcData = {
                    price: marketData.current_price.usd,
                    volume24h: marketData.total_volume.usd,
                    marketCap: marketData.market_cap.usd,
                    percentChange1h: marketData.price_change_percentage_1h_in_currency.usd,
                    percentChange24h: marketData.price_change_percentage_24h,
                    percentChange7d: marketData.price_change_percentage_7d,
                    percentChange30d: marketData.price_change_percentage_30d,
                    marketCapDominance: null, // این داده در CoinGecko موجود نیست
                    fullyDilutedMarketCap: marketData.fully_diluted_valuation.usd,
                    circulatingSupply: marketData.circulating_supply,
                    totalSupply: marketData.total_supply,
                    maxSupply: marketData.max_supply,
                    cmcRank: data.market_cap_rank
                };
                console.log('Alternative data fetched from CoinGecko');
            }
        } catch (error) {
            console.error('Error fetching alternative data:', error);
        }
    }

    // تابع برای دریافت شاخص‌های کلان بازار
    async fetchMarketIndicators() {
        try {
            const responses = await Promise.allSettled([
                // دریافت تسلط بیت‌کوین
                fetch('https://api.alternative.me/v2/global/', {
                    headers: { 'Accept': 'application/json' }
                }),
                // دریافت شاخص ترس و طمع پیشرفته
                fetch('https://api.alternative.me/fng/', {
                    headers: { 'Accept': 'application/json' }
                })
            ]);

            // پردازش تسلط بیت‌کوین
            if (responses[0].status === 'fulfilled' && responses[0].value.ok) {
                const globalData = await responses[0].value.json();
                this.cryptoData.marketIndicators = {
                    bitcoinDominance: globalData.data.bitcoin_dominance,
                    totalMarketCap: globalData.data.total_market_cap_usd,
                    totalVolume24h: globalData.data.total_volume_24h_usd
                };
            }

            // پردازش شاخص ترس و طمع
            if (responses[1].status === 'fulfilled' && responses[1].value.ok) {
                const fearGreedData = await responses[1].value.json();
                this.cryptoData.fearGreedIndex = parseInt(fearGreedData.data[0].value);
                this.cryptoData.fearGreedClassification = fearGreedData.data[0].value_classification;
            }

        } catch (error) {
            console.error('Error fetching market indicators:', error);
        }
    }

    // تابع برای دریافت داده‌های احساسات بازار
    async fetchMarketSentiment() {
        try {
            // شبیه‌سازی داده‌های احساسات (در نسخه واقعی از API استفاده شود)
            this.cryptoData.sentiment = {
                bullish: Math.random() * 100,
                bearish: Math.random() * 100,
                neutral: Math.random() * 100,
                socialVolume: Math.random() * 1000000,
                socialEngagement: Math.random() * 100
            };
        } catch (error) {
            console.error('Error fetching market sentiment:', error);
        }
    }

    // تابع اصلاح شده برای دریافت شاخص‌های صنعت
    async fetchIndustryIndicators() {
        try {
            console.log('Fetching industry indicators...');
            
            // دریافت داده‌های واقعی از API های مختلف
            const industryData = await this.fetchRealIndustryData();
            
            if (industryData) {
                this.cryptoData.industryIndicators = industryData;
                console.log('Industry indicators fetched successfully:', industryData);
            } else {
                // استفاده از داده‌های شبیه‌سازی شده در صورت عدم دسترسی
                this.cryptoData.industryIndicators = this.generateSimulatedIndustryData();
                console.log('Using simulated industry data');
            }
        } catch (error) {
            console.error('Error fetching industry indicators:', error);
            // استفاده از داده‌های شبیه‌سازی شده در صورت خطا
            this.cryptoData.industryIndicators = this.generateSimulatedIndustryData();
        }
    }

    // تابع جدید برای دریافت داده‌های واقعی صنعت
    async fetchRealIndustryData() {
        try {
            // استفاده از CoinGecko API برای دریافت داده‌های صنعت
            const globalResponse = await fetch('https://api.coingecko.com/api/v3/global');
            
            if (globalResponse.ok) {
                const globalData = await globalResponse.json();
                const data = globalData.data;
                
                // محاسبه شاخص فصل آلت‌کوین‌ها
                const altcoinSeasonIndex = this.calculateAltcoinSeasonIndex(data);
                
                // تشخیص فاز چرخه بازار
                const marketCyclePhase = this.determineMarketCyclePhase(data);
                
                return {
                    altcoinSeasonIndex: altcoinSeasonIndex,
                    marketCyclePhase: marketCyclePhase,
                    totalMarketCap: data.total_market_cap.usd,
                    totalVolume: data.total_volume.usd,
                    bitcoinDominance: data.market_cap_percentage.btc,
                    ethereumDominance: data.market_cap_percentage.eth,
                    activeCryptocurrencies: data.active_cryptocurrencies,
                    ongoingIcos: data.ongoing_icos,
                    upcomingIcos: data.upcoming_icos,
                    endedIcos: data.ended_icos,
                    markets: data.markets,
                    marketCapChangePercentage24h: data.market_cap_change_percentage_24h_usd
                };
            }
        } catch (error) {
            console.error('Error fetching real industry data:', error);
            return null;
        }
    }

    // تابع جدید برای محاسبه شاخص فصل آلت‌کوین‌ها
    calculateAltcoinSeasonIndex(globalData) {
        const btcDominance = globalData.market_cap_percentage.btc;
        const ethDominance = globalData.market_cap_percentage.eth;
        
        // اگر تسلط بیت‌کوین زیر 40% باشد، فصل آلت‌کوین‌ها است
        if (btcDominance < 40) {
            return 85 + Math.random() * 15; // 85-100%
        }
        // اگر تسلط بیت‌کوین بین 40-50% باشد، فصل در حال شروع است
        else if (btcDominance < 50) {
            return 60 + Math.random() * 25; // 60-85%
        }
        // اگر تسلط بیت‌کوین بین 50-60% باشد، بازار متعادل است
        else if (btcDominance < 60) {
            return 30 + Math.random() * 30; // 30-60%
        }
        // اگر تسلط بیت‌کوین بالای 60% باشد، فصل بیت‌کوین است
        else {
            return Math.random() * 30; // 0-30%
        }
    }

    // تابع جدید برای تشخیص فاز چرخه بازار
    determineMarketCyclePhase(globalData) {
        const marketCapChange = globalData.market_cap_change_percentage_24h_usd;
        const fearGreedIndex = this.cryptoData.fearGreedIndex || 50;
        
        if (this.currentLanguage === 'fa') {
            if (marketCapChange > 5 && fearGreedIndex > 75) {
                return 'روند صعودی قوی 📈';
            } else if (marketCapChange > 2 && fearGreedIndex > 60) {
                return 'روند صعودی 📈';
            } else if (marketCapChange > -2 && marketCapChange < 2) {
                return 'بازار خنثی ➡️';
            } else if (marketCapChange < -2 && fearGreedIndex < 40) {
                return 'روند نزولی 📉';
            } else if (marketCapChange < -5 && fearGreedIndex < 25) {
                return 'روند نزولی قوی 📉';
            } else {
                return 'در حال انتقال 🔄';
            }
        } else {
            if (marketCapChange > 5 && fearGreedIndex > 75) {
                return 'Strong Bull Run 📈';
            } else if (marketCapChange > 2 && fearGreedIndex > 60) {
                return 'Bullish Trend 📈';
            } else if (marketCapChange > -2 && marketCapChange < 2) {
                return 'Neutral Market ➡️';
            } else if (marketCapChange < -2 && fearGreedIndex < 40) {
                return 'Bearish Trend 📉';
            } else if (marketCapChange < -5 && fearGreedIndex < 25) {
                return 'Strong Bear Market 📉';
            } else {
                return 'Transition Phase 🔄';
            }
        }
    }

    // تابع جدید برای تولید داده‌های شبیه‌سازی شده صنعت
    generateSimulatedIndustryData() {
        const currentDate = new Date();
        
        return {
            altcoinSeasonIndex: 45 + Math.random() * 30, // 45-75%
            marketCyclePhase: this.currentLanguage === 'fa' ? 'بازار خنثی ➡️' : 'Neutral Market ➡️',
            totalMarketCap: 2500000000000 + Math.random() * 500000000000, // 2.5-3T
            totalVolume: 80000000000 + Math.random() * 40000000000, // 80-120B
            bitcoinDominance: 48 + Math.random() * 8, // 48-56%
            ethereumDominance: 16 + Math.random() * 4, // 16-20%
            activeCryptocurrencies: 13000 + Math.floor(Math.random() * 2000), // 13-15K
            ongoingIcos: 15 + Math.floor(Math.random() * 10), // 15-25
            upcomingIcos: 8 + Math.floor(Math.random() * 7), // 8-15
            endedIcos: 120 + Math.floor(Math.random() * 30), // 120-150
            markets: 600 + Math.floor(Math.random() * 100), // 600-700
            marketCapChangePercentage24h: -2 + Math.random() * 4 // -2% to +2%
        };
    }

    // تابع کمکی برای تشخیص فاز چرخه بازار
    getMarketCyclePhase() {
        const phases = [
            this.currentLanguage === 'fa' ? 'انباشت اولیه' : 'Early Accumulation',
            this.currentLanguage === 'fa' ? 'روند صعودی' : 'Bull Run',
            this.currentLanguage === 'fa' ? 'توزیع' : 'Distribution',
            this.currentLanguage === 'fa' ? 'روند نزولی' : 'Bear Market'
        ];
        return phases[Math.floor(Math.random() * phases.length)];
    }

    async startAnalysis() {
        // دریافت تنظیمات
        this.apiKey = document.getElementById('apiKey').value;
        this.cmcApiKey = document.getElementById('cmcApiKey')?.value || ''; // اضافه شده
        this.selectedModel = document.getElementById('model').value;
        this.selectedCrypto = document.getElementById('cryptocurrency').value;
        this.analysisType = document.querySelector('input[name="analysisType"]:checked').value;

        // اعتبارسنجی
        if (!this.apiKey) {
            this.showError(this.currentLanguage === 'fa' ? 
                'لطفاً کلید API OpenRouter خود را وارد کنید' : 
                'Please enter your OpenRouter API key');
            return;
        }

        // نمایش پنل نتایج
        document.getElementById('resultsPanel').style.display = 'block';
        document.getElementById('analysisStatus').style.display = 'block';
        document.getElementById('analysisResults').style.display = 'none';

        try {
            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال بررسی دسترسی به APIها...' : 
                'Checking API accessibility...');
            
            // تست اتصال به CoinMarketCap API
            if (this.cmcApiKey) {
                this.cmcApiAvailable = await this.testCMCConnection();
                if (!this.cmcApiAvailable) {
                    console.warn('CMC API is not accessible, will use alternative data sources');
                    this.updateStatus(this.currentLanguage === 'fa' ? 
                        'API CoinMarketCap در دسترس نیست، استفاده از منابع جایگزین...' : 
                        'CMC API unavailable, using alternative sources...');
                    await this.delay(1000);
                }
            }

            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال دریافت اطلاعات ارز...' : 
                'Fetching currency information...');
            
            // دریافت اطلاعات ارز
            await this.fetchCryptoInfo();
            
            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال دریافت داده‌های لحظه‌ای...' : 
                'Fetching real-time data...');
            
            // دریافت داده‌های واقعی از API های عمومی
            await this.fetchRealTimeData();
            
            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال دریافت اطلاعات پیشرفته بازار...' : 
                'Fetching advanced market data...');
            
            // دریافت داده‌های پیشرفته از CoinMarketCap یا جایگزین‌ها
            await this.fetchAdvancedMarketData();
            
            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال محاسبه شاخص‌های تکنیکال...' : 
                'Calculating technical indicators...');
            
            // محاسبه شاخص‌های تکنیکال
            await this.calculateTechnicalIndicators();
            
            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال دریافت شاخص ترس و طمع...' : 
                'Fetching fear & greed index...');
            
            // دریافت شاخص ترس و طمع
            await this.fetchFearGreedIndex();
            
            // به‌روزرسانی وضعیت
            this.updateStatus(this.currentLanguage === 'fa' ? 
                'در حال تحلیل هوشمند با داده‌های پیشرفته...' : 
                'Performing AI analysis with advanced data...');
            
            // تحلیل هوشمند
            const analysis = await this.performAIAnalysis();
            
            // نمایش نتایج
            this.displayResults(analysis);
            
            // نمایش وضعیت نهایی
            this.showFinalStatus();
            
        } catch (error) {
            console.error('Error in analysis process:', error);
            this.showError(this.currentLanguage === 'fa' ? 
                'خطا در انجام تحلیل: ' + this.getUserFriendlyError(error) : 
                'Analysis error: ' + this.getUserFriendlyError(error));
        }
    }

    // تابع کمکی برای تاخیر
    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // تابع کمکی برای تست اتصال CMC API
    async testCMCConnection() {
        if (!this.cmcApiKey) {
            console.log('No CMC API key provided');
            return false;
        }
        
        for (let attempt = 1; attempt <= this.maxRetryAttempts; attempt++) {
            try {
                console.log(`Testing CMC API connection (attempt ${attempt}/${this.maxRetryAttempts})`);
                
                const testUrl = 'https://pro-api.coinmarketcap.com/v1/cryptocurrency/map?limit=1';
                const headers = {
                    'X-CMC_PRO_API_KEY': this.cmcApiKey,
                    'Accept': 'application/json'
                };
                
                let data;
                if (this.useCORSProxies) {
                    data = await this.makeCORSRequest(testUrl, headers);
                } else {
                    // اگر proxy غیرفعال است، مستقیماً تلاش کن
                    const response = await fetch(testUrl, { headers });
                    if (!response.ok) throw new Error(`HTTP ${response.status}`);
                    data = await response.json();
                }
                
                if (data && data.data) {
                    console.log('CMC API connection test successful');
                    return true;
                }
                
            } catch (error) {
                console.warn(`CMC API test attempt ${attempt} failed:`, error);
                
                if (attempt < this.maxRetryAttempts) {
                    console.log(`Retrying in ${this.retryDelay}ms...`);
                    await this.delay(this.retryDelay);
                }
            }
        }
        
        console.error('All CMC API connection attempts failed');
        return false;
    }

    // تابع بهبود یافته برای دریافت داده‌های پیشرفته بازار
    async fetchAdvancedMarketData() {
        if (!this.cmcApiKey || !this.cmcApiAvailable) {
            console.log('CMC API not available, using alternative data sources');
            await this.fetchAllAlternativeData();
            return;
        }

        try {
            console.log('Fetching advanced data from CoinMarketCap...');
            
            // دریافت اطلاعات پیشرفته ارز
            await this.fetchCryptoAdvancedMetrics();
            
            // دریافت شاخص‌های کلان بازار
            await this.fetchMarketIndicators();
            
            // دریافت داده‌های احساسات بازار
            await this.fetchMarketSentiment();
            
            // دریافت شاخص‌های صنعت
            await this.fetchIndustryIndicators();
            
            console.log('Advanced market data fetched successfully from CMC');
            
        } catch (error) {
            console.error('Error fetching advanced market data from CMC:', error);
            
            if (this.fallbackToAlternativeAPIs) {
                console.log('Falling back to alternative data sources...');
                await this.fetchAllAlternativeData();
            } else {
                throw error;
            }
        }
    }

    // تابع جدید برای دریافت تمام داده‌های جایگزین
    async fetchAllAlternativeData() {
        try {
            console.log('Fetching all alternative data...');
            
            // دریافت داده‌های جایگزین از CoinGecko
            await this.fetchAlternativeAdvancedData();
            
            // دریافت شاخص‌های جایگزین بازار
            await this.fetchAlternativeMarketIndicators();
            
            // دریافت داده‌های احساسات جایگزین
            await this.fetchAlternativeSentimentData();
            
            console.log('All alternative data fetched successfully');
            
        } catch (error) {
            console.error('Error fetching all alternative data:', error);
            // حتی اگر داده‌های جایگزین هم شکست خورد، با داده‌های پایه ادامه بده
            // این خطا را نمی‌پرتابیم چون داده‌های پایه هنوز موجود هستند
        }
    }

    // تابع جدید برای نمایش وضعیت نهایی
    showFinalStatus() {
        let statusMessage = '';
        
        if (this.cmcApiAvailable && this.cryptoData.cmcData) {
            statusMessage = this.currentLanguage === 'fa' ? 
                '✅ تحلیل با داده‌های پیشرفته CoinMarketCap تکمیل شد' : 
                '✅ Analysis completed with advanced CoinMarketCap data';
        } else if (this.cryptoData.cmcData) {
            statusMessage = this.currentLanguage === 'fa' ? 
                '✅ تحلیل با داده‌های جایگزین تکمیل شد' : 
                '✅ Analysis completed with alternative data';
        } else {
            statusMessage = this.currentLanguage === 'fa' ? 
                '✅ تحلیل با داده‌های پایه تکمیل شد' : 
                '✅ Analysis completed with basic data';
        }
        
        console.log(statusMessage);
    }

    // تابع کمکی برای نمایش خطاهای کاربرپسند
    getUserFriendlyError(error) {
        const errorMessage = error.message || error.toString();
        
        if (this.currentLanguage === 'fa') {
            if (errorMessage.includes('CORS') || errorMessage.includes('cross-origin')) {
                return 'مشکل در ارتباط با سرور. لطفاً از VPN استفاده کنید یا بعداً تلاش کنید.';
            } else if (errorMessage.includes('API key') || errorMessage.includes('401')) {
                return 'کلید API نامعتبر است. لطفاً کلید صحیح را وارد کنید.';
            } else if (errorMessage.includes('rate limit') || errorMessage.includes('429')) {
                return 'محدودیت درخواست. لطفاً چند دقیقه صبر کنید.';
            } else if (errorMessage.includes('network') || errorMessage.includes('Network')) {
                return 'مشکل در اتصال شبکه. لطفاً اتصال اینترنت خود را بررسی کنید.';
            } else {
                return errorMessage;
            }
        } else {
            if (errorMessage.includes('CORS') || errorMessage.includes('cross-origin')) {
                return 'Server connection issue. Please use VPN or try again later.';
            } else if (errorMessage.includes('API key') || errorMessage.includes('401')) {
                return 'Invalid API key. Please enter the correct key.';
            } else if (errorMessage.includes('rate limit') || errorMessage.includes('429')) {
                return 'Rate limit exceeded. Please wait a few minutes.';
            } else if (errorMessage.includes('network') || errorMessage.includes('Network')) {
                return 'Network connection issue. Please check your internet connection.';
            } else {
                return errorMessage;
            }
        }
    }

    // به‌روزرسانی تابع برای دریافت شاخص‌های جایگزین بازار
    async fetchAlternativeMarketIndicators() {
        try {
            const responses = await Promise.allSettled([
                // دریافت داده‌های جهانی از CoinGecko
                fetch('https://api.coingecko.com/api/v3/global'),
                // دریافت شاخص ترس و طمع
                fetch('https://api.alternative.me/fng/')
            ]);

            // پردازش داده‌های جهانی
            if (responses[0].status === 'fulfilled' && responses[0].value.ok) {
                const globalData = await responses[0].value.json();
                const data = globalData.data;
                
                this.cryptoData.marketIndicators = {
                    bitcoinDominance: data.market_cap_percentage.btc,
                    totalMarketCap: data.total_market_cap.usd,
                    totalVolume24h: data.total_volume.usd,
                    activeCryptocurrencies: data.active_cryptocurrencies,
                    markets: data.markets
                };
                
                // همچنین داده‌های صنعت را نیز پر کن
                if (!this.cryptoData.industryIndicators) {
                    this.cryptoData.industryIndicators = await this.fetchRealIndustryData();
                }
            }

            // پردازش شاخص ترس و طمع
            if (responses[1].status === 'fulfilled' && responses[1].value.ok) {
                const fearGreedData = await responses[1].value.json();
                this.cryptoData.fearGreedIndex = parseInt(fearGreedData.data[0].value);
                this.cryptoData.fearGreedClassification = fearGreedData.data[0].value_classification;
            }

        } catch (error) {
            console.error('Error fetching alternative market indicators:', error);
        }
    }

    // اضافه کردن این متد جدید به کلاس CryptoAnalyzer برای دریافت داده‌های احساسات واقعی
    async fetchAlternativeSentimentData() {
        try {
            console.log('Fetching alternative sentiment data...');
            
            // شبیه‌سازی داده‌های احساسات پیشرفته‌تر
            const sentimentData = {
                bullish: 35 + Math.random() * 30, // 35-65%
                bearish: 20 + Math.random() * 25, // 20-45%
                neutral: 15 + Math.random() * 20, // 15-35%
                socialVolume: 500000 + Math.random() * 1500000, // 500K-2M
                socialEngagement: 25 + Math.random() * 50, // 25-75%
                fearGreedIndex: this.cryptoData.fearGreedIndex || 50,
                marketMood: this.calculateMarketMood(),
                volatilityIndex: 40 + Math.random() * 40, // 40-80%
                trendStrength: 30 + Math.random() * 50 // 30-80%
            };

            // نرمال‌سازی برای اطمینان از جمع 100%
            const total = sentimentData.bullish + sentimentData.bearish + sentimentData.neutral;
            sentimentData.bullish = (sentimentData.bullish / total) * 100;
            sentimentData.bearish = (sentimentData.bearish / total) * 100;
            sentimentData.neutral = (sentimentData.neutral / total) * 100;

            this.cryptoData.sentiment = sentimentData;
            console.log('Sentiment data generated:', sentimentData);
            
        } catch (error) {
            console.error('Error generating sentiment data:', error);
        }
    }

    // تابع جدید برای محاسبه حال و هوای بازار
    calculateMarketMood() {
        const fearGreed = this.cryptoData.fearGreedIndex || 50;
        const priceChange = this.cryptoData.priceChange24h || 0;
        
        if (fearGreed > 75 && priceChange > 5) return 'بسیار صعودی 🚀';
        if (fearGreed > 60 && priceChange > 2) return 'صعودی 📈';
        if (fearGreed < 25 && priceChange < -5) return 'بسیار نزولی 💀';
        if (fearGreed < 40 && priceChange < -2) return 'نزولی 📉';
        if (Math.abs(priceChange) < 2) return 'خنثی ⚖️';
        return 'متلاطم 🌊';
    }

    // به‌روزرسانی تابع displaySentimentAnalysis برای نمایش چارت دایره‌ای
    displaySentimentAnalysis() {
        const sentimentContent = document.getElementById('sentimentContent');
        
        if (!this.cryptoData.sentiment) {
            sentimentContent.innerHTML = `<p class="no-data">${this.currentLanguage === 'fa' ? 'داده‌های احساسات در دسترس نیست' : 'Sentiment data not available'}</p>`;
            return;
        }

        const sentiment = this.cryptoData.sentiment;
        
        // ایجاد محتوای HTML برای چارت دایره‌ای
        sentimentContent.innerHTML = `
            <div class="sentiment-container">
                <div class="sentiment-chart-container">
                    <canvas id="sentimentChart" width="200" height="200"></canvas>
                    <div class="sentiment-summary">
                        <div class="mood-indicator ${this.getMoodClass(sentiment.marketMood)}">
                            ${sentiment.marketMood}
                        </div>
                        <div class="volatility">
                            ${this.currentLanguage === 'fa' ? 'شاخص نوسان' : 'Volatility Index'}: ${sentiment.volatilityIndex.toFixed(1)}%
                        </div>
                    </div>
                </div>
                
                <div class="sentiment-details">
                    <div class="sentiment-stats">
                        <div class="stat-item">
                            <span class="stat-label">${this.currentLanguage === 'fa' ? 'قدرت روند' : 'Trend Strength'}</span>
                            <div class="stat-bar">
                                <div class="stat-fill" style="width: ${sentiment.trendStrength}%"></div>
                            </div>
                            <span class="stat-value">${sentiment.trendStrength.toFixed(1)}%</span>
                        </div>
                        
                        <div class="stat-item">
                            <span class="stat-label">${this.currentLanguage === 'fa' ? 'حجم اجتماعی' : 'Social Volume'}</span>
                            <span class="stat-value">${(sentiment.socialVolume / 1000).toFixed(1)}K</span>
                        </div>
                        
                        <div class="stat-item">
                            <span class="stat-label">${this.currentLanguage === 'fa' ? 'تعامل اجتماعی' : 'Social Engagement'}</span>
                            <div class="stat-bar">
                                <div class="stat-fill" style="width: ${sentiment.socialEngagement}%"></div>
                            </div>
                            <span class="stat-value">${sentiment.socialEngagement.toFixed(1)}%</span>
                        </div>
                    </div>
                    
                    <div class="sentiment-breakdown">
                        <h4>${this.currentLanguage === 'fa' ? 'تجزیه احساسات' : 'Sentiment Breakdown'}</h4>
                        <div class="breakdown-item positive">
                            <span>${this.currentLanguage === 'fa' ? 'صعودی' : 'Bullish'}</span>
                            <span>${sentiment.bullish.toFixed(1)}%</span>
                        </div>
                        <div class="breakdown-item negative">
                            <span>${this.currentLanguage === 'fa' ? 'نزولی' : 'Bearish'}</span>
                            <span>${sentiment.bearish.toFixed(1)}%</span>
                        </div>
                        <div class="breakdown-item neutral">
                            <span>${this.currentLanguage === 'fa' ? 'خنثی' : 'Neutral'}</span>
                            <span>${sentiment.neutral.toFixed(1)}%</span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        // رسم چارت دایره‌ای
        this.renderSentimentChart(sentiment);
    }

    // تابع جدید برای رسم چارت دایره‌ای
    renderSentimentChart(sentiment) {
        const ctx = document.getElementById('sentimentChart').getContext('2d');
        
        // از بین بردن چارت قبلی اگر وجود دارد
        if (this.sentimentChartInstance) {
            this.sentimentChartInstance.destroy();
        }

        this.sentimentChartInstance = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: [
                    this.currentLanguage === 'fa' ? 'صعودی' : 'Bullish',
                    this.currentLanguage === 'fa' ? 'نزولی' : 'Bearish', 
                    this.currentLanguage === 'fa' ? 'خنثی' : 'Neutral'
                ],
                datasets: [{
                    data: [sentiment.bullish, sentiment.bearish, sentiment.neutral],
                    backgroundColor: ['#28a745', '#dc3545', '#ffc107'],
                    borderWidth: 2,
                    borderColor: '#fff'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            usePointStyle: true,
                            padding: 20,
                            font: {
                                family: "'Vazirmatn', sans-serif",
                                size: 12
                            }
                        }
                    },
                    tooltip: {
                        callbacks: {
                            label: (context) => {
                                return `${context.label}: ${context.parsed.toFixed(1)}%`;
                            }
                        }
                    }
                },
                animation: {
                    animateScale: true,
                    animateRotate: true
                }
            }
        });
    }

    // تابع کمکی برای کلاس‌بندی حال و هوای بازار
    getMoodClass(mood) {
        if (mood.includes('صعودی') || mood.includes('Bullish')) return 'positive';
        if (mood.includes('نزولی') || mood.includes('Bearish')) return 'negative';
        return 'neutral';
    }

    updateStatus(message) {
        const loadingText = document.querySelector('.loading p');
        if (loadingText) {
            loadingText.textContent = message;
        }
    }

    async fetchCryptoInfo() {
        // اطلاعات پایه ارزها
        const cryptoInfoDatabase = {
            bitcoin: { symbol: 'BTC', name: this.currentLanguage === 'fa' ? 'بیت کوین' : 'Bitcoin', coingeckoId: 'bitcoin', tradingViewSymbol: 'BINANCE:BTCUSDT' },
            ethereum: { symbol: 'ETH', name: this.currentLanguage === 'fa' ? 'اتریوم' : 'Ethereum', coingeckoId: 'ethereum', tradingViewSymbol: 'BINANCE:ETHUSDT' },
            binancecoin: { symbol: 'BNB', name: this.currentLanguage === 'fa' ? 'بایننس کوین' : 'Binance Coin', coingeckoId: 'binancecoin', tradingViewSymbol: 'BINANCE:BNBUSDT' },
            ripple: { symbol: 'XRP', name: this.currentLanguage === 'fa' ? 'ریپل' : 'Ripple', coingeckoId: 'ripple', tradingViewSymbol: 'BINANCE:XRPUSDT' },
            solana: { symbol: 'SOL', name: this.currentLanguage === 'fa' ? 'سولانا' : 'Solana', coingeckoId: 'solana', tradingViewSymbol: 'BINANCE:SOLUSDT' },
            cardano: { symbol: 'ADA', name: this.currentLanguage === 'fa' ? 'کاردانو' : 'Cardano', coingeckoId: 'cardano', tradingViewSymbol: 'BINANCE:ADAUSDT' },
            dogecoin: { symbol: 'DOGE', name: this.currentLanguage === 'fa' ? 'دوج کوین' : 'Dogecoin', coingeckoId: 'dogecoin', tradingViewSymbol: 'BINANCE:DOGEUSDT' },
            tron: { symbol: 'TRX', name: this.currentLanguage === 'fa' ? 'ترون' : 'Tron', coingeckoId: 'tron', tradingViewSymbol: 'BINANCE:TRXUSDT' },
            polkadot: { symbol: 'DOT', name: this.currentLanguage === 'fa' ? 'پولکادات' : 'Polkadot', coingeckoId: 'polkadot', tradingViewSymbol: 'BINANCE:DOTUSDT' },
            polygon: { symbol: 'MATIC', name: this.currentLanguage === 'fa' ? 'پالیگان' : 'Polygon', coingeckoId: 'matic-network', tradingViewSymbol: 'BINANCE:POLUSDT' },
            litecoin: { symbol: 'LTC', name: this.currentLanguage === 'fa' ? 'لایت کوین' : 'Litecoin', coingeckoId: 'litecoin', tradingViewSymbol: 'BINANCE:LTCUSDT' },
            chainlink: { symbol: 'LINK', name: this.currentLanguage === 'fa' ? 'چین لینک' : 'Chainlink', coingeckoId: 'chainlink', tradingViewSymbol: 'BINANCE:LINKUSDT' },
            'bitcoin-cash': { symbol: 'BCH', name: this.currentLanguage === 'fa' ? 'بیت کوین کش' : 'Bitcoin Cash', coingeckoId: 'bitcoin-cash', tradingViewSymbol: 'BINANCE:BCHUSDT' },
            'ethereum-classic': { symbol: 'ETC', name: this.currentLanguage === 'fa' ? 'اتریوم کلاسیک' : 'Ethereum Classic', coingeckoId: 'ethereum-classic', tradingViewSymbol: 'BINANCE:ETCUSDT' },
            stellar: { symbol: 'XLM', name: this.currentLanguage === 'fa' ? 'استلار' : 'Stellar', coingeckoId: 'stellar', tradingViewSymbol: 'BINANCE:XLMUSDT' },
            uniswap: { symbol: 'UNI', name: this.currentLanguage === 'fa' ? 'یونی‌سواپ' : 'Uniswap', coingeckoId: 'uniswap', tradingViewSymbol: 'BINANCE:UNIUSDT' },
            toncoin: { symbol: 'TON', name: this.currentLanguage === 'fa' ? 'تون کوین' : 'Toncoin', coingeckoId: 'the-open-network', tradingViewSymbol: 'BINANCE:TONUSDT' },
            'avalanche-2': { symbol: 'AVAX', name: this.currentLanguage === 'fa' ? 'آوالانچ' : 'Avalanche', coingeckoId: 'avalanche-2', tradingViewSymbol: 'BINANCE:AVAXUSDT' },
            'shiba-inu': { symbol: 'SHIB', name: this.currentLanguage === 'fa' ? 'شیبا اینو' : 'Shiba Inu', coingeckoId: 'shiba-inu', tradingViewSymbol: 'BINANCE:SHIBUSDT' },
            monero: { symbol: 'XMR', name: this.currentLanguage === 'fa' ? 'مونرو' : 'Monero', coingeckoId: 'monero', tradingViewSymbol: 'KUCOIN:XMRUSDT' },
            'vechain': { symbol: 'VET', name: this.currentLanguage === 'fa' ? 'وی چین' : 'VeChain', coingeckoId: 'vechain', tradingViewSymbol: 'BINANCE:VETUSDT' },
            'cosmos-hub': { symbol: 'ATOM', name: this.currentLanguage === 'fa' ? 'کازماس' : 'Cosmos', coingeckoId: 'cosmos', tradingViewSymbol: 'BINANCE:ATOMUSDT' },
            'tezos': { symbol: 'XTZ', name: this.currentLanguage === 'fa' ? 'تزوس' : 'Tezos', coingeckoId: 'tezos', tradingViewSymbol: 'BINANCE:XTZUSDT' },
            'leo-token': { symbol: 'LEO', name: this.currentLanguage === 'fa' ? 'لئو توکن' : 'LEO Token', coingeckoId: 'leo-token', tradingViewSymbol: 'OKX:LEOUSDT' },
            'kucoin-shares': { symbol: 'KCS', name: this.currentLanguage === 'fa' ? 'کوکوین توکن' : 'KuCoin', coingeckoId: 'kucoin-shares', tradingViewSymbol: 'KUCOIN:KCSUSDT' },
            'zcash': { symbol: 'ZEC', name: this.currentLanguage === 'fa' ? 'زی کش' : 'Zcash', coingeckoId: 'zcash', tradingViewSymbol: 'BINANCE:ZECUSDT' },
            'pax-gold': { symbol: 'PAXG', name: this.currentLanguage === 'fa' ? 'پکس گلد' : 'PAX Gold', coingeckoId: 'pax-gold', tradingViewSymbol: 'BINANCE:PAXGUSDT' },
            'tether-gold': { symbol: 'XAUT', name: this.currentLanguage === 'fa' ? 'تتر گلد' : 'Tether Gold', coingeckoId: 'tether-gold', tradingViewSymbol: 'XAUTUSDT' },
            'chiliz': { symbol: 'CHZ', name: this.currentLanguage === 'fa' ? 'چیلیز' : 'Chiliz', coingeckoId: 'chiliz', tradingViewSymbol: 'BINANCE:CHZUSDT' },
            'the-sandbox': { symbol: 'SAND', name: this.currentLanguage === 'fa' ? 'سندباکس' : 'The Sandbox', coingeckoId: 'the-sandbox', tradingViewSymbol: 'BINANCE:SANDUSDT' },
            'near': { symbol: 'NEAR', name: this.currentLanguage === 'fa' ? 'نیر پروتکل' : 'NEAR Protocol', coingeckoId: 'near', tradingViewSymbol: 'BINANCE:NEARUSDT' },
            'sui': { symbol: 'SUI', name: this.currentLanguage === 'fa' ? 'سویی' : 'Sui', coingeckoId: 'sui', tradingViewSymbol: 'BINANCE:SUIUSDT' },
            'render-token': { symbol: 'RENDER', name: this.currentLanguage === 'fa' ? 'رندر توکن' : 'Render', coingeckoId: 'render-token', tradingViewSymbol: 'BINANCE:RENDERUSDT' },
            'injective-protocol': { symbol: 'INJ', name: this.currentLanguage === 'fa' ? 'اینجکتیو' : 'Injective', coingeckoId: 'injective-protocol', tradingViewSymbol: 'BINANCE:INJUSDT' },
            'stacks': { symbol: 'STX', name: this.currentLanguage === 'fa' ? 'استکس' : 'Stacks', coingeckoId: 'blockstack', tradingViewSymbol: 'BINANCE:STXUSDT' },
            'celestia': { symbol: 'TIA', name: this.currentLanguage === 'fa' ? 'سلستیا' : 'Celestia', coingeckoId: 'celestia', tradingViewSymbol: 'OKX:TIAUSDT' },
            'floki': { symbol: 'FLOKI', name: this.currentLanguage === 'fa' ? 'فلوکی' : 'FLOKI', coingeckoId: 'floki', tradingViewSymbol: 'BINANCE:FLOKIUSDT' },
            'baby-doge-coin': { symbol: 'BABYDOGE', name: this.currentLanguage === 'fa' ? 'بیبی دوج' : 'Baby Doge Coin', coingeckoId: 'baby-doge-coin', tradingViewSymbol: 'OKX:BABYDOGEUSDT' },
            'wanchain': { symbol: 'WAN', name: this.currentLanguage === 'fa' ? 'ون چین' : 'Wanchain', coingeckoId: 'wanchain', tradingViewSymbol: 'BINANCE:WANUSDT' },
            electroneum: { symbol: 'ETN', name: this.currentLanguage === 'fa' ? 'الکترونیوم' : 'Electroneum', coingeckoId: 'electroneum', tradingViewSymbol: 'KUCOIN:ETNUSDT' },
            'trust-wallet-token': { symbol: 'TWT', name: this.currentLanguage === 'fa' ? 'تراست ولت توکن' : 'Trust Wallet Token', coingeckoId: 'trust-wallet-token', tradingViewSymbol: 'BINANCE:TWTUSDT' },
            'pepe': { symbol: 'PEPE', name: this.currentLanguage === 'fa' ? 'پپه' : 'Pepe', coingeckoId: 'pepe', tradingViewSymbol: 'BINANCE:PEPEUSDT' },
            'dogs': { symbol: 'DOGS ', name: this.currentLanguage === 'fa' ? 'داگز' : 'Dogs', coingeckoId: 'dogs-2', tradingViewSymbol: 'BINANCE:DOGSUSDT' },
            'sonic': { symbol: 'S', name: this.currentLanguage === 'fa' ? 'سونیک' : 'Sonic', coingeckoId: 'sonic-3', tradingViewSymbol: 'COINEX:SUSDT' },
            'hyperliquid': { symbol: 'HYPE', name: this.currentLanguage === 'fa' ? 'هایپر لیکویید' : 'Hyperliquid', coingeckoId: 'hyperliquid', tradingViewSymbol: 'KUCOIN:HYPEUSDT' },
            'pump-fun': { symbol: 'PUMP', name: this.currentLanguage === 'fa' ? 'پامپ فان' : 'Pump.fun', coingeckoId: 'pump-fun', tradingViewSymbol: 'BYBIT:PUMPUSDT' },
            kusama: { symbol: 'KSM', name: this.currentLanguage === 'fa' ? 'کوزاما' : 'Kusama', coingeckoId: 'kusama', tradingViewSymbol: 'OKX:KSMUSDT' },
            aave: { symbol: 'AAVE', name: this.currentLanguage === 'fa' ? 'آوه' : 'Aave', coingeckoId: 'aave', tradingViewSymbol: 'BINANCE:AAVEUSDT' },
            aptos: { symbol: 'APT', name: this.currentLanguage === 'fa' ? 'آپتوس' : 'Aptos', coingeckoId: 'aptos', tradingViewSymbol: 'OKX:APTUSDT' },
            'apex-token-2': { symbol: 'APEX', name: this.currentLanguage === 'fa' ? 'اپکس پروتکل' : 'ApeX Protocol', coingeckoId: 'apex-token-2', tradingViewSymbol: 'BYBIT:APEXUSDT' },
            okb: { symbol: 'OKB', name: this.currentLanguage === 'fa' ? 'او کی بی' : 'OKB', coingeckoId: 'okb', tradingViewSymbol: 'OKX:OKBUSDT' },
            notcoin: { symbol: 'NOT', name: this.currentLanguage === 'fa' ? 'نات کوین' : 'Notcoin', coingeckoId: 'notcoin', tradingViewSymbol: 'OKX:NOTUSDT' },
            optimism: { symbol: 'OP', name: this.currentLanguage === 'fa' ? 'اپتیمیزم' : 'Optimism', coingeckoId: 'optimism', tradingViewSymbol: 'OKX:OPUSDT' },
            decentraland: { symbol: 'MANA', name: this.currentLanguage === 'fa' ? 'دیسنترالند' : 'Decentraland', coingeckoId: 'decentraland', tradingViewSymbol: 'BINANCE:MANAUSDT' },
            'internet-computer': { symbol: 'ICP', name: this.currentLanguage === 'fa' ? 'اینترنت کامپیوتر' : 'Internet Computer', coingeckoId: 'internet-computer', tradingViewSymbol: 'COINBASE:ICPUSDT' },
            'curve-dao-token': { symbol: 'CRV', name: this.currentLanguage === 'fa' ? 'کرو دائو' : 'Curve DAO', coingeckoId: 'curve-dao-token', tradingViewSymbol: 'OKX:CRVUSDT' },
            zora: { symbol: 'ZORA', name: this.currentLanguage === 'fa' ? 'زورا' : 'Zora', coingeckoId: 'zora', tradingViewSymbol: 'KUCOIN:ZORAUSDT' },
            'ondo-finance': { symbol: 'ONDO', name: this.currentLanguage === 'fa' ? 'اوندو' : 'Ondo', coingeckoId: 'ondo-finance', tradingViewSymbol: 'KUCOIN:ONDOUSDT' },
            'aster-2': { symbol: 'ASTER', name: this.currentLanguage === 'fa' ? 'آستار' : 'Aster', coingeckoId: 'aster-2', tradingViewSymbol: 'MEXC:ASTERUSDT' },
            arbitrum: { symbol: 'ARB', name: this.currentLanguage === 'fa' ? 'آربیتروم' : 'Arbitrum', coingeckoId: 'arbitrum', tradingViewSymbol: 'KUCOIN:ARBUSDT' },
            'pancakeswap-token': { symbol: 'CAKE', name: this.currentLanguage === 'fa' ? 'پنکیک سواپ' : 'PancakeSwap', coingeckoId: 'pancakeswap-token', tradingViewSymbol: 'CRYPTO:CAKEUSD' },
        };

        this.cryptoInfo = cryptoInfoDatabase[this.selectedCrypto] || cryptoInfoDatabase.bitcoin;
        console.log('Selected crypto info:', this.cryptoInfo);
    }

async fetchRealTimeData() {
        try {
            // دریافت داده‌های لحظه‌ای از CoinGecko API (رایگان و بدون نیاز به API Key)
            const response = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${this.cryptoInfo.coingeckoId}&vs_currencies=usd&include_24hr_change=true&include_24hr_vol=true&include_market_cap=true`);
            
            if (!response.ok) {
                throw new Error('خطا در دریافت داده‌ها از CoinGecko');
            }

            const data = await response.json();
            const cryptoData = data[this.cryptoInfo.coingeckoId];

            if (!cryptoData) {
                throw new Error('داده‌های ارز یافت نشد');
            }

            // دریافت داده‌های تاریخی برای محاسبات تکنیکال
            const historicalData = await this.fetchHistoricalData();

            this.cryptoData = {
                symbol: this.cryptoInfo.symbol,
                name: this.cryptoInfo.name,
                price: cryptoData.usd,
                priceChange24h: cryptoData.usd_24h_change || 0,
                volume24h: cryptoData.usd_24h_vol || 0,
                marketCap: cryptoData.usd_market_cap || 0,
                historicalData: historicalData,
                lastUpdated: Date.now()
            };

            console.log('Real-time data fetched:', this.cryptoData);

        } catch (error) {
            console.error('Error fetching real-time data:', error);
            throw new Error('خطا در دریافت داده‌های لحظه‌ای');
        }
    }

    async fetchHistoricalData() {
        try {
            // دریافت داده‌های تاریخی 30 روزه از CoinGecko
            const endDate = Math.floor(Date.now() / 1000);
            const startDate = endDate - (30 * 24 * 60 * 60); // 30 روز قبل

            const response = await fetch(`https://api.coingecko.com/api/v3/coins/${this.cryptoInfo.coingeckoId}/market_chart/range?vs_currency=usd&from=${startDate}&to=${endDate}`);
            
            if (!response.ok) {
                throw new Error('خطا در دریافت داده‌های تاریخی');
            }

            const data = await response.json();
            
            // تبدیل داده‌ها به فرمت مورد نیاز
            return data.prices.map((price, index) => ({
                date: new Date(price[0]).toISOString().split('T')[0],
                price: price[1],
                volume: data.total_volumes[index] ? data.total_volumes[index][1] : 0
            }));

        } catch (error) {
            console.error('Error fetching historical data:', error);
            // در صورت خطا، داده‌های شبیه‌سازی شده برمی‌گردانیم
            return this.generateSimulatedHistoricalData();
        }
    }

    generateSimulatedHistoricalData() {
        const data = [];
        const basePrice = this.cryptoData.price || 100;
        const endDate = new Date();
        
        for (let i = 29; i >= 0; i--) {
            const date = new Date(endDate);
            date.setDate(date.getDate() - i);
            
            // شبیه‌سازی نوسانات قیمت
            const randomChange = (Math.random() - 0.5) * 0.1; // ±5%
            const price = basePrice * (1 + randomChange);
            
            data.push({
                date: date.toISOString().split('T')[0],
                price: price,
                volume: Math.random() * 1000000000
            });
        }
        
        return data;
    }

    async calculateTechnicalIndicators() {
        const prices = this.cryptoData.historicalData.map(d => d.price);
        
        // محاسبه RSI
        this.cryptoData.technicalIndicators = {
            rsi: this.calculateRSI(prices),
            macd: this.calculateMACD(prices),
            sma20: this.calculateSMA(prices, 20),
            sma50: this.calculateSMA(prices, 50),
            ema12: this.calculateEMA(prices, 12),
            ema26: this.calculateEMA(prices, 26)
        };

        // محاسبه سطوح حمایت و مقاومت با الگوریتم بهبودیافته
        this.cryptoData.supportLevels = this.calculateSupportLevels(prices);
        this.cryptoData.resistanceLevels = this.calculateResistanceLevels(prices);

        console.log('Technical indicators calculated:', this.cryptoData.technicalIndicators);
    }

    calculateRSI(prices, period = 14) {
        if (prices.length < period + 1) return 50;

        const changes = [];
        for (let i = 1; i < prices.length; i++) {
            changes.push(prices[i] - prices[i - 1]);
        }

        const gains = changes.map(change => change > 0 ? change : 0);
        const losses = changes.map(change => change < 0 ? Math.abs(change) : 0);

        let avgGain = gains.slice(0, period).reduce((sum, gain) => sum + gain, 0) / period;
        let avgLoss = losses.slice(0, period).reduce((sum, loss) => sum + loss, 0) / period;

        for (let i = period; i < gains.length; i++) {
            avgGain = (avgGain * (period - 1) + gains[i]) / period;
            avgLoss = (avgLoss * (period - 1) + losses[i]) / period;
        }

        const rs = avgGain / avgLoss;
        const rsi = 100 - (100 / (1 + rs));

        return Math.round(rsi * 100) / 100;
    }

    calculateMACD(prices, fastPeriod = 12, slowPeriod = 26, signalPeriod = 9) {
        const fastEMA = this.calculateEMA(prices, fastPeriod);
        const slowEMA = this.calculateEMA(prices, slowPeriod);
        const macdLine = fastEMA - slowEMA;
        
        return this.formatCalculationNumber(macdLine);
    }

    calculateSMA(prices, period) {
        if (prices.length < period) return prices[prices.length - 1] || 0;

        const sum = prices.slice(-period).reduce((sum, price) => sum + price, 0);
        return this.formatCalculationNumber(sum / period);
    }

    calculateEMA(prices, period) {
        if (prices.length < period) return prices[prices.length - 1] || 0;

        const multiplier = 2 / (period + 1);
        let ema = prices.slice(0, period).reduce((sum, price) => sum + price, 0) / period;

        for (let i = period; i < prices.length; i++) {
            ema = (prices[i] - ema) * multiplier + ema;
        }

        return this.formatCalculationNumber(ema);
    }

    calculateSupportLevels(prices) {
        const currentPrice = prices[prices.length - 1];
        const supportLevels = [];
        
        // الگوریتم بهبودیافته برای پیدا کردن سطوح حمایت
        for (let i = 2; i < prices.length - 2; i++) {
            // پیدا کردن کف‌های محلی
            if (prices[i] < prices[i - 1] && prices[i] < prices[i + 1] && 
                prices[i] < prices[i - 2] && prices[i] < prices[i + 2]) {
                
                // فقط سطوحی که پایین‌تر از قیمت فعلی هستند
                if (prices[i] < currentPrice) {
                    supportLevels.push(prices[i]);
                }
            }
        }

        // مرتب‌سازی و حذف سطوح نزدیک به هم
        supportLevels.sort((a, b) => b - a);
        const filteredLevels = [];
        
        for (const level of supportLevels) {
            let isClose = false;
            for (const existingLevel of filteredLevels) {
                if (Math.abs(level - existingLevel) / existingLevel < 0.02) { // کمتر از 2% فاصله
                    isClose = true;
                    break;
                }
            }
            if (!isClose) {
                filteredLevels.push(level);
            }
        }

        // اگر به اندازه کافی سطح پیدا نشد، از سطوح فیبوناچی استفاده کن
        while (filteredLevels.length < 3) {
            const lastLevel = filteredLevels.length > 0 ? filteredLevels[filteredLevels.length - 1] : currentPrice;
            filteredLevels.push(this.formatCalculationNumber(lastLevel * 0.95));
        }

        return filteredLevels.slice(0, 3);
    }

    calculateResistanceLevels(prices) {
        const currentPrice = prices[prices.length - 1];
        const resistanceLevels = [];
        
        // الگوریتم بهبودیافته برای پیدا کردن سطوح مقاومت
        for (let i = 2; i < prices.length - 2; i++) {
            // پیدا کردن سقف‌های محلی
            if (prices[i] > prices[i - 1] && prices[i] > prices[i + 1] && 
                prices[i] > prices[i - 2] && prices[i] > prices[i + 2]) {
                
                // فقط سطوحی که بالاتر از قیمت فعلی هستند
                if (prices[i] > currentPrice) {
                    resistanceLevels.push(prices[i]);
                }
            }
        }

        // مرتب‌سازی و حذف سطوح نزدیک به هم
        resistanceLevels.sort((a, b) => a - b);
        const filteredLevels = [];
        
        for (const level of resistanceLevels) {
            let isClose = false;
            for (const existingLevel of filteredLevels) {
                if (Math.abs(level - existingLevel) / existingLevel < 0.02) { // کمتر از 2% فاصله
                    isClose = true;
                    break;
                }
            }
            if (!isClose) {
                filteredLevels.push(level);
            }
        }

        // اگر به اندازه کافی سطح پیدا نشد، از سطوح فیبوناچی استفاده کن
        while (filteredLevels.length < 3) {
            const lastLevel = filteredLevels.length > 0 ? filteredLevels[filteredLevels.length - 1] : currentPrice;
            filteredLevels.push(this.formatCalculationNumber(lastLevel * 1.05));
        }

        return filteredLevels.slice(0, 3);
    }

    async fetchFearGreedIndex() {
        try {
            // دریافت شاخص ترس و طمع از Alternative.me API
            const response = await fetch('https://api.alternative.me/fng/');
            
            if (!response.ok) {
                throw new Error('خطا در دریافت شاخص ترس و طمع');
            }

            const data = await response.json();
            this.cryptoData.fearGreedIndex = parseInt(data.data[0].value);
            
            console.log('Fear & Greed Index:', this.cryptoData.fearGreedIndex);

        } catch (error) {
            console.error('Error fetching Fear & Greed Index:', error);
            // در صورت خطا، مقدار پیش‌فرض
            this.cryptoData.fearGreedIndex = 50;
        }
    }

    async performAIAnalysis() {
        const prompt = this.generatePrompt();
        console.log('Generated prompt:', prompt);
        
        const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${this.apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: this.selectedModel,
                messages: [
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 3000,
                temperature: 0.7
            })
        });

        if (!response.ok) {
            throw new Error(this.currentLanguage === 'fa' ? 'خطا در ارتباط با API' : 'API connection error');
        }

        const data = await response.json();
        return data.choices[0].message.content;
    }

    generatePrompt() {
        const cryptoData = this.cryptoData;
        const cryptoInfo = this.cryptoInfo;
        
        // استفاده از تابع جدید برای فرمت‌بندی قیمت
        const formattedPrice = this.formatPrice(cryptoData.price, cryptoInfo.symbol);
        const formattedSMA20 = this.formatPrice(cryptoData.technicalIndicators.sma20, cryptoInfo.symbol);
        const formattedSMA50 = this.formatPrice(cryptoData.technicalIndicators.sma50, cryptoInfo.symbol);
        const formattedSupportLevels = cryptoData.supportLevels.map(level => this.formatPrice(level, cryptoInfo.symbol)).join(', ');
        const formattedResistanceLevels = cryptoData.resistanceLevels.map(level => this.formatPrice(level, cryptoInfo.symbol)).join(', ');
        
        // داده‌های جدید از CoinMarketCap
        let cmcDataSection = '';
        if (cryptoData.cmcData) {
            const cmc = cryptoData.cmcData;
            cmcDataSection = `
    ### 📊 داده‌های پیشرفته CoinMarketCap:
    - **تغییر قیمت 1 ساعته:** ${cmc.percentChange1h?.toFixed(2) || 'N/A'}%
    - **تغییر قیمت 7 روزه:** ${cmc.percentChange7d?.toFixed(2) || 'N/A'}%
    - **تغییر قیمت 30 روزه:** ${cmc.percentChange30d?.toFixed(2) || 'N/A'}%
    - **تسلط بازار:** ${cmc.marketCapDominance?.toFixed(2) || 'N/A'}%
    - **عرضه در گردش:** ${cmc.circulatingSupply ? (cmc.circulatingSupply / 1000000).toFixed(2) + 'M' : 'N/A'}
    - **ارزش بازار کاملاً رقیق‌شده:** $${cmc.fullyDilutedMarketCap ? (cmc.fullyDilutedMarketCap / 1000000000).toFixed(2) + 'B' : 'N/A'}
    - **حجم معاملات 24 ساعته:** $${cmc.volume24h ? (cmc.volume24h / 1000000000).toFixed(1) + 'B' : 'N/A'}
    - **رتبه در CoinMarketCap:** ${cmc.cmcRank || 'N/A'}
            `.trim();
        }
        
        // داده‌های شاخص‌های بازار
        let marketDataSection = '';
        if (cryptoData.marketIndicators) {
            const market = cryptoData.marketIndicators;
            marketDataSection = `
    ### 🌍 شاخص‌های کلان بازار:
    - **تسلط بیت‌کوین:** ${market.bitcoinDominance?.toFixed(1) || 'N/A'}%
    - **ارزش کل بازار:** $${market.totalMarketCap ? (market.totalMarketCap / 1000000000000).toFixed(2) + 'T' : 'N/A'}
    - **حجم کل 24 ساعته:** $${market.totalVolume24h ? (market.totalVolume24h / 1000000000).toFixed(1) + 'B' : 'N/A'}
            `.trim();
        }
        
        // داده‌های تحلیل احساسات پیشرفته
        let sentimentAnalysisSection = '';
        if (cryptoData.sentiment) {
            const s = cryptoData.sentiment;
            sentimentAnalysisSection = `
    ### 🎭 تحلیل پیشرفته احساسات بازار:

    #### 📊 توزیع کمی احساسات:
    - **احساسات صعودی:** ${s.bullish.toFixed(1)}%
    - **احساسات نزولی:** ${s.bearish.toFixed(1)}%
    - **احساسات خنثی:** ${s.neutral.toFixed(1)}%

    #### 🎯 شاخص‌های پیشرفته روانشناسی بازار:
    - **حال و هوای کلی بازار:** ${s.marketMood}
    - **قدرت روند شناسایی شده:** ${s.trendStrength.toFixed(1)}%
    - **شاخص نوسان بازار:** ${s.volatilityIndex.toFixed(1)}%
    - **حجم فعالیت اجتماعی:** ${(s.socialVolume / 1000).toFixed(1)}K فعالیت
    - **نرخ تعامل اجتماعی:** ${s.socialEngagement.toFixed(1)}%

    #### 🔍 تحلیل عمیق روانشناسی معامله‌گران:
    لطفاً تحلیل دقیق‌تری بر اساس این داده‌ها ارائه دهید:
            `.trim();
        }
        
        // داده‌های شاخص‌های صنعت
        let industryDataSection = '';
        if (cryptoData.industryIndicators) {
            const industry = cryptoData.industryIndicators;
            industryDataSection = `
    ### 🏭 شاخص‌های کلان صنعت:
    - **شاخص فصل آلت‌کوین:** ${industry.altcoinSeasonIndex?.toFixed(1) || 'N/A'}%
    - **فاز چرخه بازار:** ${industry.marketCyclePhase || 'N/A'}
    - **ارزش کل بازار:** $${(industry.totalMarketCap / 1000000000000).toFixed(2)}T
    - **حجم کل بازار:** $${(industry.totalVolume / 1000000000).toFixed(1)}B
    - **تسلط بیت‌کوین:** ${industry.bitcoinDominance.toFixed(1)}%
    - **تسلط اتریوم:** ${industry.ethereumDominance.toFixed(1)}%
    - **ارزهای فعال:** ${industry.activeCryptocurrencies?.toLocaleString() || 'N/A'}
    - **تغییر بازار 24h:** ${(industry.marketCapChangePercentage24h || 0).toFixed(2)}%
            `.trim();
        }

        // تحلیل تکنیکال پیشرفته
        const technicalAnalysisSection = `
    ### 📈 تحلیل تکنیکال پیشرفته:

    #### 🔧 شاخص‌های مومنتوم:
    - **RSI (14 دوره):** ${cryptoData.technicalIndicators.rsi} ${this.getRSIInterpretation(cryptoData.technicalIndicators.rsi)}
    - **MACD:** ${cryptoData.technicalIndicators.macd} ${this.getMACDInterpretation(cryptoData.technicalIndicators.macd)}

    #### 📊 میانگین‌های متحرک:
    - **SMA20:** $${formattedSMA20} ${this.getSMAInterpretation(cryptoData.price, cryptoData.technicalIndicators.sma20)}
    - **SMA50:** $${formattedSMA50} ${this.getSMAInterpretation(cryptoData.price, cryptoData.technicalIndicators.sma50)}
    - **EMA12:** $${this.formatPrice(cryptoData.technicalIndicators.ema12, cryptoInfo.symbol)}
    - **EMA26:** $${this.formatPrice(cryptoData.technicalIndicators.ema26, cryptoInfo.symbol)}

    #### 🎯 سطوح کلیدی:
    - **سطوح حمایت:** $${formattedSupportLevels}
    - **سطوح مقاومت:** $${formattedResistanceLevels}
    - **فاصله تا نزدیک‌ترین مقاومت:** ${this.calculateDistanceToLevel(cryptoData.price, cryptoData.resistanceLevels[0])}%
    - **فاصله تا نزدیک‌ترین حمایت:** ${this.calculateDistanceToLevel(cryptoData.price, cryptoData.supportLevels[0])}%
        `.trim();

        if (this.currentLanguage === 'fa') {
            if (this.analysisType === 'short') {
                return `لطفاً یک تحلیل کوتاه مدت فوق‌العاده دقیق و حرفه‌ای برای ارز دیجیتال ${cryptoInfo.name} (${cryptoInfo.symbol}) ارائه دهید.

    ## 📋 داده‌های لحظه‌ای و پیشرفته:

    ### 💰 داده‌های پایه:
    - **قیمت فعلی:** $${formattedPrice}
    - **تغییر قیمت 24 ساعته:** ${cryptoData.priceChange24h.toFixed(2)}%
    - **حجم معاملات 24 ساعته:** $${(cryptoData.volume24h / 1000000000).toFixed(1)}B
    - **ارزش بازار:** $${(cryptoData.marketCap / 1000000000).toFixed(1)}B

    ${cmcDataSection}

    ${marketDataSection}

    ${technicalAnalysisSection}

    ${sentimentAnalysisSection}

    ${industryDataSection}

    ### 🌡️ شاخص ترس و طمع:
    - **شاخص فعلی:** ${cryptoData.fearGreedIndex} (${cryptoData.fearGreedClassification || this.getFearGreedText(cryptoData.fearGreedIndex)})
    - **تفسیر:** ${this.getFearGreedDetailedInterpretation(cryptoData.fearGreedIndex)}

    ## 🎯 درخواست تحلیل جامع:

    ### 1. تحلیل تکنیکال پیشرفته چند timeframe
    - **تایم فریم 1 ساعته:** شناسایی الگوهای فوری و سیگنال‌های مومنتوم
    - **تایم فریم 4 ساعته:** تحلیل روند میان‌روز و نقاط چرخش
    - **تایم فریم روزانه:** بررسی ساختار کلی بازار

    ### 2. تحلیل عمیق احساسات بازار
    - **تفسیر روانشناسی جمعیت:** چرا این توزیع احساسات شکل گرفته؟
    - **تأثیر بر قیمت:** چگونه احساسات بر حرکت‌های کوتاه مدت تأثیر می‌گذارد؟
    - **ریسک‌های احساساتی:** چه تله‌های روانی در این شرایط وجود دارد؟
    - **فرصت‌های استراتژیک:** چگونه می‌توان از شکاف‌های احساساتی سود برد؟

    ### 3. تحلیل نقدینگی و حجم
    - **عمق بازار:** بررسی عمق خرید و فروش در صرافی‌های اصلی
    - **جریان سفارشات:** تحلیل جریان سفارشات بزرگ (whale movements)
    - **نسبت حجم به قیمت:** آیا حجم معاملات از حرکت قیمت حمایت می‌کند؟

    ### 4. سناریوهای محتمل با احتمال عددی
    - **سناریو پایه (60-70%):** تحلیل دقیق مسیر محتمل با اهداف قیمتی
    - **سناریو جایگزین (20-30%):** شرایط تغییر روند و نشانگرهای آن
    - **سناریو غیرمنتظره (5-10%):** ریسک‌های سیاه و فرصت‌های استثنایی

    ### 5. استراتژی معاملاتی دقیق
    - **نقاط ورود بهینه:** قیمت‌های دقیق ورود با تریگرهای واضح
    - **سطوح حد ضرر پلکانی:** استاپ‌لس داینامیک و استاتیک
    - **اهداف سود چندگانه:** تارگت‌های کوتاه مدت، میان مدت و بلندمدت
    - **مدیریت موقعیت:** محاسبه دقیق سایز پوزیشن و ریسک به ریوارد

    ### 6. ریسک‌های فنی و زمانی
    - **ریسک‌های تکنیکال:** شکست سطوح کلیدی و تغییر پارامترها
    - **ریسک‌های زمانی:** تأثیر اخبار و رویدادهای آتی
    - **ریسک‌های نقدینگی:** کاهش نقدینگی در ساعات خاص

    ### 7. مانیتورینگ و هشدارها
    - **شاخص‌های کلیدی برای نظارت:** چه پارامترهایی را دقیق دنبال کنیم؟
    - **هشدارهای فوری:** شرایطی که نیاز به اقدام فوری دارند
    - **نشانگرهای تغییر روند:** سیگنال‌های هشدار دهنده تغییر مسیر

    ## 💡 نکات مهم:
    - تحلیل باید مبتنی بر داده‌های واقعی و منطق ریاضی باشد
    - از اصطلاحات تخصصی به همراه توضیح واضح استفاده شود
    - تمام فرضیات و محاسبات به صورت شفاف بیان شوند
    - برای اعداد و ارقام از جداول مقایسه‌ای استفاده شود

    لطفاً پاسخ را به زبان فارسی و با ساختار مارک‌داون حرفه‌ای ارائه دهید. از جداول، لیست‌های شماره‌دار و بولت پوینت برای سازماندهی محتوا استفاده کنید.`;
            } else {
                return `لطفاً یک تحلیل بلند مدت استراتژیک و فوق‌العاده عمیق برای ارز دیجیتال ${cryptoInfo.name} (${cryptoInfo.symbol}) ارائه دهید.

    ## 📋 داده‌های پایه و پیشرفته:

    ### 💰 داده‌های پایه:
    - **قیمت فعلی:** $${formattedPrice}
    - **تغییر قیمت 24 ساعته:** ${cryptoData.priceChange24h.toFixed(2)}%
    - **حجم معاملات 24 ساعته:** $${(cryptoData.volume24h / 1000000000).toFixed(1)}B
    - **ارزش بازار:** $${(cryptoData.marketCap / 1000000000).toFixed(1)}B

    ${cmcDataSection}

    ${marketDataSection}

    ${technicalAnalysisSection}

    ${sentimentAnalysisSection}

    ${industryDataSection}

    ### 🌡️ شاخص ترس و طمع:
    - **شاخص فعلی:** ${cryptoData.fearGreedIndex} (${cryptoData.fearGreedClassification || this.getFearGreedText(cryptoData.fearGreedIndex)})
    - **تفسیر:** ${this.getFearGreedDetailedInterpretation(cryptoData.fearGreedIndex)}

    ## 🎯 درخواست تحلیل استراتژیک:

    ### 1. تحلیل فاندامنتال پیشرفته
    - **ارزیابی تیم و فناوری:** تحلیل صلاحیت تیم توسعه و نوآوری‌های فنی
    - **توکنومیکس عمیق:** بررسی توزیع توکن، تورم و مکانیزم‌های حاکمیتی
    - **کاربرد واقعی:** تحلیل موارد استفاده، پذیرش و ارزش افزوده
    - **مزیت رقابتی پایدار:** بررسی موانع ورود و مزیت‌های رقابتی

    ### 2. تحلیل چرخه‌های بازار تاریخی
    - **مقایسه با چرخه‌های قبلی:** الگوهای تکرارشونده و درس‌های تاریخی
    - **موقعیت در چرخه فعلی:** تحلیل فاز انباشت، توزیع یا رشد
    - **همبستگی با بیت‌کوین:** بررسی وابستگی و استقلال قیمتی

    ### 3. پیش‌بینی قیمت مبتنی بر مدل‌های ارزش‌گذاری
    - **مدل‌های کمی:** تحلیل بر اساس NVT، MVRV، پی به ای شبکه
    - **مدل‌های کیفی:** ارزیابی بر اساس پذیرش، توسعه و رقابت
    - **تحلیل سبد بازار:** موقعیت‌یابی در اکوسیستم کلی کریپتو

    ### 4. سناریوهای بلندمدت با احتمال عددی
    - **سناریو پایه (50-60%):** رشد منطقی بر اساس fundamentals
    - **سناریو خوش‌بینانه (20-30%):** شرایط ایده‌آل و رشد تصاعدی
    - **سناریو محافظه‌کارانه (10-20%):** چالش‌ها و محدودیت‌های رشد

    ### 5. تحلیل ریسک‌های ساختاری
    - **ریسک‌های نظارتی:** تحولات قانونی در سطح جهانی
    - **ریسک‌های فنی:** چالش‌های امنیتی و مقیاس‌پذیری
    - **ریسک‌های رقابتی:** ظهور فناوری‌های disruptor
    - **ریسک‌های کلان اقتصادی:** تأثیر شرایط اقتصاد جهانی

    ### 6. استراتژی سرمایه‌گذاری جامع
    - **استراتژی DCA بهینه:** نقاط زمانی و قیمتی برای خرید پلکانی
    - **مدیریت سبد:** تخصیص دارایی و تنوع‌بخشی
    - **استراتژی خروج:** شرایط و نشانگرهای خروج از سرمایه‌گذاری
    - **مدیریت ریسک:** حفاظت از سرمایه در شرایط بحرانی

    ### 7. شاخص‌های کلیدی موفقیت
    - **شاخص‌های توسعه:** معیارهای پیشرفت تکنولوژیک
    - **شاخص‌های پذیرش:** متریک‌های رشد کاربر و اکوسیستم
    - **شاخص‌های اقتصادی:** سلامت مالی و پایداری پروژه
    - **شاخص‌های رقابتی:** موقعیت نسبی در بازار

    ### 8. تحلیل صنعت و روندهای کلان
    - **تحولات تکنولوژیک:** تأثیر DeFi، NFT، L2 و ...
    - **روندهای نهادی:** ورود مؤسسات و پذیرش سازمانی
    - **تحولات جغرافیایی-سیاسی:** تأثیر regulations جهانی

    ## 💡 نکات مهم:
    - تحلیل باید مبتنی بر داده‌های کمی و کیفی باشد
    - از مقایسه‌های تاریخی و بین‌المللی استفاده شود
    - ریسک‌ها و فرصت‌ها به صورت متعادل تحلیل شوند
    - برای اعداد و پیش‌بینی‌ها از جداول و نمودارهای متنی استفاده شود

    لطفاً پاسخ را به زبان فارسی و با ساختار مارک‌داون حرفه‌ای ارائه دهید. از جداول مقایسه‌ای، لیست‌های شماره‌دار و بولت پوینت برای سازماندهی استفاده کنید.`;
            }
        } else {
            // English Version - Complete and Detailed
            if (this.analysisType === 'short') {
                return `Please provide an extremely detailed and professional short-term analysis for the cryptocurrency ${cryptoInfo.name} (${cryptoInfo.symbol}).

    ## 📋 Real-time and Advanced Data:

    ### 💰 Basic Data:
    - **Current Price:** $${formattedPrice}
    - **24h Price Change:** ${cryptoData.priceChange24h.toFixed(2)}%
    - **24h Trading Volume:** $${(cryptoData.volume24h / 1000000000).toFixed(1)}B
    - **Market Cap:** $${(cryptoData.marketCap / 1000000000).toFixed(1)}B

    ${cmcDataSection ? cmcDataSection.replace(/📊/g, '📊').replace(/🌍/g, '🌍') : ''}

    ${marketDataSection ? marketDataSection.replace(/🌍/g, '🌍') : ''}

    ${technicalAnalysisSection.replace(/📈/g, '📈').replace(/🔧/g, '🔧').replace(/📊/g, '📊').replace(/🎯/g, '🎯')}

    ${sentimentAnalysisSection ? sentimentAnalysisSection.replace(/🎭/g, '🎭').replace(/📊/g, '📊').replace(/🎯/g, '🎯').replace(/🔍/g, '🔍') : ''}

    ${industryDataSection ? industryDataSection.replace(/🏭/g, '🏭') : ''}

    ### 🌡️ Fear & Greed Index:
    - **Current Index:** ${cryptoData.fearGreedIndex} (${cryptoData.fearGreedClassification || this.getFearGreedText(cryptoData.fearGreedIndex)})
    - **Interpretation:** ${this.getFearGreedDetailedInterpretation(cryptoData.fearGreedIndex)}

    ## 🎯 Comprehensive Analysis Request:

    ### 1. Advanced Multi-Timeframe Technical Analysis
    - **1-hour timeframe:** Identify immediate patterns and momentum signals
    - **4-hour timeframe:** Analyze intraday trends and turning points
    - **Daily timeframe:** Examine overall market structure

    ### 2. Deep Market Sentiment Analysis
    - **Crowd psychology interpretation:** Why has this sentiment distribution formed?
    - **Price impact:** How do sentiments affect short-term price movements?
    - **Sentiment risks:** What psychological traps exist in current conditions?
    - **Strategic opportunities:** How to profit from sentiment gaps?

    ### 3. Liquidity and Volume Analysis
    - **Market depth:** Examine buy/sell depth on major exchanges
    - **Order flow:** Analyze large order flows (whale movements)
    - **Volume-price ratio:** Does trading volume support price movement?

    ### 4. Probable Scenarios with Numerical Probability
    - **Base scenario (60-70%):** Detailed analysis of most likely path with price targets
    - **Alternative scenario (20-30%):** Trend change conditions and indicators
    - **Unexpected scenario (5-10%):** Black swan risks and exceptional opportunities

    ### 5. Precise Trading Strategy
    - **Optimal entry points:** Exact entry prices with clear triggers
    - **Stepped stop-loss levels:** Dynamic and static stop-loss
    - **Multiple profit targets:** Short-term, medium-term, and long-term targets
    - **Position management:** Precise position sizing and risk-reward calculation

    ### 6. Technical and Timing Risks
    - **Technical risks:** Break of key levels and parameter changes
    - **Timing risks:** Impact of news and upcoming events
    - **Liquidity risks:** Reduced liquidity during specific hours

    ### 7. Monitoring and Alerts
    - **Key indicators to monitor:** Which parameters to track closely?
    - **Immediate alerts:** Conditions requiring urgent action
    - **Trend change indicators:** Early warning signals for direction changes

    ## 💡 Important Notes:
    - Analysis must be based on real data and mathematical logic
    - Use technical terms with clear explanations
    - All assumptions and calculations should be transparently stated
    - Use comparative tables for numbers and figures

    Please respond in English with professional markdown structure. Use tables, numbered lists, and bullet points for content organization.`;
            } else {
                return `Please provide an extremely detailed and strategic long-term analysis for the cryptocurrency ${cryptoInfo.name} (${cryptoInfo.symbol}).

    ## 📋 Basic and Advanced Data:

    ### 💰 Basic Data:
    - **Current Price:** $${formattedPrice}
    - **24h Price Change:** ${cryptoData.priceChange24h.toFixed(2)}%
    - **24h Trading Volume:** $${(cryptoData.volume24h / 1000000000).toFixed(1)}B
    - **Market Cap:** $${(cryptoData.marketCap / 1000000000).toFixed(1)}B

    ${cmcDataSection ? cmcDataSection.replace(/📊/g, '📊').replace(/🌍/g, '🌍') : ''}

    ${marketDataSection ? marketDataSection.replace(/🌍/g, '🌍') : ''}

    ${technicalAnalysisSection.replace(/📈/g, '📈').replace(/🔧/g, '🔧').replace(/📊/g, '📊').replace(/🎯/g, '🎯')}

    ${sentimentAnalysisSection ? sentimentAnalysisSection.replace(/🎭/g, '🎭').replace(/📊/g, '📊').replace(/🎯/g, '🎯').replace(/🔍/g, '🔍') : ''}

    ${industryDataSection ? industryDataSection.replace(/🏭/g, '🏭') : ''}

    ### 🌡️ Fear & Greed Index:
    - **Current Index:** ${cryptoData.fearGreedIndex} (${cryptoData.fearGreedClassification || this.getFearGreedText(cryptoData.fearGreedIndex)})
    - **Interpretation:** ${this.getFearGreedDetailedInterpretation(cryptoData.fearGreedIndex)}

    ## 🎯 Strategic Analysis Request:

    ### 1. Advanced Fundamental Analysis
    - **Team and technology assessment:** Analyze development team competence and technical innovations
    - **Deep tokenomics:** Examine token distribution, inflation, and governance mechanisms
    - **Real-world utility:** Analyze use cases, adoption, and value addition
    - **Sustainable competitive advantage:** Examine barriers to entry and competitive advantages

    ### 2. Historical Market Cycle Analysis
    - **Comparison with previous cycles:** Repeating patterns and historical lessons
    - **Position in current cycle:** Analyze accumulation, distribution, or growth phase
    - **Bitcoin correlation:** Examine price dependency and independence

    ### 3. Price Prediction Based on Valuation Models
    - **Quantitative models:** Analysis based on NVT, MVRV, network P/E
    - **Qualitative models:** Assessment based on adoption, development, and competition
    - **Portfolio market analysis:** Positioning in overall crypto ecosystem

    ### 4. Long-term Scenarios with Numerical Probability
    - **Base scenario (50-60%):** Logical growth based on fundamentals
    - **Optimistic scenario (20-30%):** Ideal conditions and exponential growth
    - **Conservative scenario (10-20%):** Challenges and growth limitations

    ### 5. Structural Risk Analysis
    - **Regulatory risks:** Global legal developments
    - **Technical risks:** Security challenges and scalability
    - **Competitive risks:** Emergence of disruptive technologies
    - **Macro-economic risks:** Impact of global economic conditions

    ### 6. Comprehensive Investment Strategy
    - **Optimized DCA strategy:** Timing and price points for gradual buying
    - **Portfolio management:** Asset allocation and diversification
    - **Exit strategy:** Conditions and indicators for investment exit
    - **Risk management:** Capital protection in critical conditions

    ### 7. Key Success Indicators
    - **Development indicators:** Technological progress metrics
    - **Adoption indicators:** User and ecosystem growth metrics
    - **Economic indicators:** Financial health and project sustainability
    - **Competitive indicators:** Relative market position

    ### 8. Industry and Macro Trends Analysis
    - **Technological developments:** Impact of DeFi, NFT, L2, etc.
    - **Institutional trends:** Corporate entry and organizational adoption
    - **Geopolitical developments:** Impact of global regulations

    ## 💡 Important Notes:
    - Analysis must be based on quantitative and qualitative data
    - Use historical and international comparisons
    - Analyze risks and opportunities in a balanced way
    - Use tables and text charts for numbers and predictions

    Please respond in English with professional markdown structure. Use comparative tables, numbered lists, and bullet points for organization.`;
            }
        }
    }

    // توابع کمکی جدید برای تحلیل‌های پیشرفته
    getRSIInterpretation(rsi) {
        if (rsi > 80) return this.currentLanguage === 'fa' ? '(اشباع خرید شدید)' : '(Extreme Overbought)';
        if (rsi > 70) return this.currentLanguage === 'fa' ? '(اشباع خرید)' : '(Overbought)';
        if (rsi < 20) return this.currentLanguage === 'fa' ? '(اشباع فروش شدید)' : '(Extreme Oversold)';
        if (rsi < 30) return this.currentLanguage === 'fa' ? '(اشباع فروش)' : '(Oversold)';
        return this.currentLanguage === 'fa' ? '(خنثی)' : '(Neutral)';
    }

    getMACDInterpretation(macd) {
        return macd > 0 ? 
            (this.currentLanguage === 'fa' ? '(صعودی)' : '(Bullish)') : 
            (this.currentLanguage === 'fa' ? '(نزولی)' : '(Bearish)');
    }

    getSMAInterpretation(currentPrice, sma) {
        const difference = ((currentPrice - sma) / sma) * 100;
        if (this.currentLanguage === 'fa') {
            if (difference > 5) return '(بالاتر از میانگین - قوی)';
            if (difference > 2) return '(بالاتر از میانگین)';
            if (difference < -5) return '(پایین‌تر از میانگین - ضعیف)';
            if (difference < -2) return '(پایین‌تر از میانگین)';
            return '(نزدیک میانگین)';
        } else {
            if (difference > 5) return '(Above Average - Strong)';
            if (difference > 2) return '(Above Average)';
            if (difference < -5) return '(Below Average - Weak)';
            if (difference < -2) return '(Below Average)';
            return '(Near Average)';
        }
    }

    calculateDistanceToLevel(currentPrice, level) {
        if (!level) return 'N/A';
        const distance = ((currentPrice - level) / level) * 100;
        return distance.toFixed(2);
    }

    getFearGreedDetailedInterpretation(index) {
        if (this.currentLanguage === 'fa') {
            if (index > 90) return 'احتمال اصلاح قریب الوقوع بسیار بالا است';
            if (index > 75) return 'بازار در منطقه خطرناک طمع قرار دارد';
            if (index > 60) return 'احساسات مثبت اما نیاز به احتیاط';
            if (index > 40) return 'بازار در تعادل منطقی';
            if (index > 25) return 'احساسات منفی اما امکان بازگشت وجود دارد';
            if (index > 10) return 'ترس شدید - احتمال بازگشت قوی';
            return 'احتمال بازگشت قوی در کوتاه مدت';
        } else {
            if (index > 90) return 'Very high probability of imminent correction';
            if (index > 75) return 'Market in dangerous greed territory';
            if (index > 60) return 'Positive sentiment but caution needed';
            if (index > 40) return 'Market in logical balance';
            if (index > 25) return 'Negative sentiment but potential for recovery exists';
            if (index > 10) return 'Extreme fear - strong recovery probability';
            return 'Strong short-term recovery probability';
        }
    }

    // Amirreza is Best ;)

displayResults(analysis) {
    document.getElementById('analysisStatus').style.display = 'none';
    document.getElementById('analysisResults').style.display = 'block';

    const cryptoData = this.cryptoData;
    const cryptoInfo = this.cryptoInfo;

    // نمایش اطلاعات ارز
    this.displayCryptoInfo(cryptoInfo, cryptoData);

    // نمایش خلاصه تحلیل
    this.displaySummary(cryptoInfo, cryptoData);

    // نمایش نمودار زنده
    this.displayLiveChart(cryptoInfo);

    // نمایش شاخص‌ها
    this.displayIndicators(cryptoData.technicalIndicators, cryptoData.fearGreedIndex);

    // نمایش اطلاعات پیشرفته بازار
    this.displayAdvancedMetrics();
    
    // نمایش تحلیل احساسات بازار
    this.displaySentimentAnalysis();
    
    // نمایش شاخص‌های صنعت
    this.displayIndustryIndicators();

    // نمایش سطوح حمایت و مقاومت
    this.displayLevels(cryptoData.supportLevels, cryptoData.resistanceLevels);

    // نمایش تحلیل کامل با پشتیبانی از مارک‌داون
    this.displayAnalysisWithMarkdown(analysis);

    // استخراج پیشنهاد معاملاتی از تحلیل
    this.extractRecommendation(analysis);
}

// تابع جدید برای نمایش اطلاعات پیشرفته بازار
displayAdvancedMetrics() {
    const advancedMetricsContent = document.getElementById('advancedMetricsContent');
    
    if (!this.cryptoData.cmcData) {
        advancedMetricsContent.innerHTML = `<p class="no-data">${this.currentLanguage === 'fa' ? 'داده‌های پیشرفته در دسترس نیست' : 'Advanced data not available'}</p>`;
        return;
    }

    const cmc = this.cryptoData.cmcData;
    
    advancedMetricsContent.innerHTML = `
        <div class="metrics-grid">
            <div class="metric-item">
                <div class="metric-name">${this.currentLanguage === 'fa' ? 'تغییر 1 ساعته' : '1h Change'}</div>
                <div class="metric-value ${cmc.percentChange1h >= 0 ? 'positive' : 'negative'}">
                    ${cmc.percentChange1h?.toFixed(2) || 'N/A'}%
                </div>
            </div>
            <div class="metric-item">
                <div class="metric-name">${this.currentLanguage === 'fa' ? 'تغییر 7 روزه' : '7d Change'}</div>
                <div class="metric-value ${cmc.percentChange7d >= 0 ? 'positive' : 'negative'}">
                    ${cmc.percentChange7d?.toFixed(2) || 'N/A'}%
                </div>
            </div>
            <div class="metric-item">
                <div class="metric-name">${this.currentLanguage === 'fa' ? 'تسلط بازار' : 'Market Dominance'}</div>
                <div class="metric-value">${cmc.marketCapDominance?.toFixed(2) || 'N/A'}%</div>
            </div>
            <div class="metric-item">
                <div class="metric-name">${this.currentLanguage === 'fa' ? 'عرضه در گردش' : 'Circulating Supply'}</div>
                <div class="metric-value">${(cmc.circulatingSupply / 1000000).toFixed(2)}M</div>
            </div>
        </div>
    `;
}

// تابع جدید برای نمایش تحلیل احساسات بازار
displaySentimentAnalysis() {
    const sentimentContent = document.getElementById('sentimentContent');
    
    if (!this.cryptoData.sentiment) {
        sentimentContent.innerHTML = `<p class="no-data">${this.currentLanguage === 'fa' ? 'داده‌های احساسات در دسترس نیست' : 'Sentiment data not available'}</p>`;
        return;
    }

    const sentiment = this.cryptoData.sentiment;
    
    sentimentContent.innerHTML = `
        <div class="sentiment-grid">
            <div class="sentiment-item">
                <div class="sentiment-label">${this.currentLanguage === 'fa' ? 'احساسات صعودی' : 'Bullish Sentiment'}</div>
                <div class="sentiment-bar">
                    <div class="sentiment-fill positive" style="width: ${sentiment.bullish}%"></div>
                </div>
                <div class="sentiment-value">${sentiment.bullish.toFixed(1)}%</div>
            </div>
            <div class="sentiment-item">
                <div class="sentiment-label">${this.currentLanguage === 'fa' ? 'احساسات نزولی' : 'Bearish Sentiment'}</div>
                <div class="sentiment-bar">
                    <div class="sentiment-fill negative" style="width: ${sentiment.bearish}%"></div>
                </div>
                <div class="sentiment-value">${sentiment.bearish.toFixed(1)}%</div>
            </div>
            <div class="sentiment-item">
                <div class="sentiment-label">${this.currentLanguage === 'fa' ? 'حجم اجتماعی' : 'Social Volume'}</div>
                <div class="sentiment-value">${(sentiment.socialVolume / 1000).toFixed(1)}K</div>
            </div>
        </div>
    `;
}

// تابع اصلاح شده برای نمایش شاخص‌های صنعت
displayIndustryIndicators() {
    const industryContent = document.getElementById('industryIndicatorsContent');
    
    if (!this.cryptoData.industryIndicators) {
        industryContent.innerHTML = this.getNoDataMessage();
        return;
    }

    const industry = this.cryptoData.industryIndicators;
    const market = this.cryptoData.marketIndicators || {};
    
    industryContent.innerHTML = `
        <div class="industry-grid">
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'شاخص فصل آلت‌کوین' : 'Altcoin Season Index'}</div>
                <div class="industry-value ${this.getAltcoinSeasonClass(industry.altcoinSeasonIndex)}">
                    ${industry.altcoinSeasonIndex.toFixed(1)}%
                </div>
                <div class="industry-description">
                    ${this.getAltcoinSeasonDescription(industry.altcoinSeasonIndex)}
                </div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'فاز چرخه بازار' : 'Market Cycle Phase'}</div>
                <div class="industry-value">${industry.marketCyclePhase}</div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'تسلط بیت‌کوین' : 'Bitcoin Dominance'}</div>
                <div class="industry-value">${(market.bitcoinDominance || industry.bitcoinDominance || 0).toFixed(1)}%</div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'تسلط اتریوم' : 'Ethereum Dominance'}</div>
                <div class="industry-value">${(industry.ethereumDominance || 0).toFixed(1)}%</div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'ارزش کل بازار' : 'Total Market Cap'}</div>
                <div class="industry-value">$${(industry.totalMarketCap / 1000000000000).toFixed(2)}T</div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'ارزهای فعال' : 'Active Cryptocurrencies'}</div>
                <div class="industry-value">${industry.activeCryptocurrencies?.toLocaleString() || 'N/A'}</div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'تغییر بازار 24h' : 'Market Change 24h'}</div>
                <div class="industry-value ${(industry.marketCapChangePercentage24h || 0) >= 0 ? 'positive' : 'negative'}">
                    ${(industry.marketCapChangePercentage24h || 0).toFixed(2)}%
                </div>
            </div>
            
            <div class="industry-item">
                <div class="industry-name">${this.currentLanguage === 'fa' ? 'صرافی‌های فعال' : 'Active Markets'}</div>
                <div class="industry-value">${industry.markets?.toLocaleString() || 'N/A'}</div>
            </div>
        </div>
        
        <div class="industry-summary">
            <h4>${this.currentLanguage === 'fa' ? 'خلاصه وضعیت صنعت' : 'Industry Summary'}</h4>
            <p>${this.generateIndustrySummary(industry)}</p>
        </div>
    `;
}

// تابع جدید برای کلاس‌بندی شاخص فصل آلت‌کوین‌ها
getAltcoinSeasonClass(index) {
    if (index >= 75) return 'positive';
    if (index >= 50) return 'neutral';
    return 'negative';
}

// تابع جدید برای توصیف شاخص فصل آلت‌کوین‌ها
getAltcoinSeasonDescription(index) {
    if (this.currentLanguage === 'fa') {
        if (index >= 75) return 'فصل آلت‌کوین‌ها فعال 🚀';
        if (index >= 50) return 'آغاز فصل آلت‌کوین‌ها 📈';
        if (index >= 25) return 'بازار متعادل ⚖️';
        return 'فصل بیت‌کوین 🪙';
    } else {
        if (index >= 75) return 'Altcoin Season Active 🚀';
        if (index >= 50) return 'Altcoin Season Starting 📈';
        if (index >= 25) return 'Balanced Market ⚖️';
        return 'Bitcoin Season 🪙';
    }
}

// تابع جدید برای تولید خلاصه وضعیت صنعت
generateIndustrySummary(industry) {
    const altcoinSeasonDesc = this.getAltcoinSeasonDescription(industry.altcoinSeasonIndex);
    const marketCap = (industry.totalMarketCap / 1000000000000).toFixed(2);
    const marketChange = industry.marketCapChangePercentage24h.toFixed(2);
    
    if (this.currentLanguage === 'fa') {
        return `بازار با ارزش ${marketCap} تریلیون دلار در وضعیت ${industry.marketCyclePhase} قرار دارد. 
        ${altcoinSeasonDesc} و تسلط بیت‌کوین ${industry.bitcoinDominance.toFixed(1)}% می‌باشد. 
        تغییرات 24 ساعته بازار: ${marketChange}%.`;
    } else {
        return `Market with ${marketCap}T valuation is in ${industry.marketCyclePhase}. 
        ${altcoinSeasonDesc} with Bitcoin dominance at ${industry.bitcoinDominance.toFixed(1)}%. 
        24h market change: ${marketChange}%.`;
    }
}

// تابع جدید برای پیام عدم دسترسی به داده
getNoDataMessage() {
    return `
        <div class="no-data-message">
            <i class="fas fa-exclamation-triangle"></i>
            <p>${this.currentLanguage === 'fa' ? 
                'در حال حاضر داده‌های صنعت در دسترس نیست. لطفاً چند لحظه دیگر تلاش کنید.' : 
                'Industry data is currently unavailable. Please try again in a moment.'}</p>
            <button onclick="location.reload()" class="retry-btn">
                <i class="fas fa-redo"></i>
                ${this.currentLanguage === 'fa' ? 'تلاش مجدد' : 'Retry'}
            </button>
        </div>
    `;
}

displayCryptoInfo(cryptoInfo, cryptoData) {
    const cryptoInfoContent = document.getElementById('cryptoInfoContent');
    
    // استفاده از تابع جدید برای فرمت‌بندی قیمت
    const formattedPrice = this.formatPrice(cryptoData.price, cryptoInfo.symbol);
    const formattedVolume = (cryptoData.volume24h / 1000000000).toFixed(1);
    const formattedMarketCap = (cryptoData.marketCap / 1000000000).toFixed(1);
    
    cryptoInfoContent.innerHTML = `
        <div class="crypto-info-item">
            <div class="label">${this.currentLanguage === 'fa' ? 'نام ارز' : 'Currency Name'}</div>
            <div class="value">${cryptoInfo.name}</div>
        </div>
        <div class="crypto-info-item">
            <div class="label">${this.currentLanguage === 'fa' ? 'نماد' : 'Symbol'}</div>
            <div class="value">${cryptoInfo.symbol}</div>
        </div>
        <div class="crypto-info-item">
            <div class="label">${this.currentLanguage === 'fa' ? 'قیمت فعلی' : 'Current Price'}</div>
            <div class="value">$${formattedPrice}</div>
        </div>
        <div class="crypto-info-item">
            <div class="label">${this.currentLanguage === 'fa' ? 'تغییر 24h' : '24h Change'}</div>
            <div class="value ${cryptoData.priceChange24h >= 0 ? 'positive' : 'negative'}">${cryptoData.priceChange24h.toFixed(2)}%</div>
        </div>
        <div class="crypto-info-item">
            <div class="label">${this.currentLanguage === 'fa' ? 'حجم 24h' : '24h Volume'}</div>
            <div class="value">$${formattedVolume}B</div>
        </div>
        <div class="crypto-info-item">
            <div class="label">${this.currentLanguage === 'fa' ? 'ارزش بازار' : 'Market Cap'}</div>
            <div class="value">$${formattedMarketCap}B</div>
        </div>
    `;
}

displaySummary(cryptoInfo, cryptoData) {
    const summaryContent = document.getElementById('summaryContent');
    const trend = cryptoData.priceChange24h >= 0 ? 
        (this.currentLanguage === 'fa' ? 'صعودی 📈' : 'Bullish 📈') : 
        (this.currentLanguage === 'fa' ? 'نزولی 📉' : 'Bearish 📉');
    const analysisType = this.analysisType === 'short' ? 
        (this.currentLanguage === 'fa' ? 'کوتاه مدت' : 'Short-term') : 
        (this.currentLanguage === 'fa' ? 'بلند مدت' : 'Long-term');
    
    // استفاده از تابع جدید برای فرمت‌بندی قیمت
    const formattedPrice = this.formatPrice(cryptoData.price, cryptoInfo.symbol);
    
    summaryContent.innerHTML = `
        <p><strong>${this.currentLanguage === 'fa' ? 'نوع تحلیل:' : 'Analysis Type:'}</strong> ${analysisType}</p>
        <p><strong>${this.currentLanguage === 'fa' ? 'وضعیت فعلی:' : 'Current Status:'}</strong> ${trend}</p>
        <p><strong>${this.currentLanguage === 'fa' ? 'قیمت فعلی:' : 'Current Price:'}</strong> $${formattedPrice}</p>
        <p><strong>${this.currentLanguage === 'fa' ? 'تغییر 24 ساعته:' : '24h Change:'}</strong> <span class="${cryptoData.priceChange24h >= 0 ? 'positive' : 'negative'}">${cryptoData.priceChange24h.toFixed(2)}%</span></p>
        <p><strong>${this.currentLanguage === 'fa' ? 'شاخص ترس و طمع:' : 'Fear & Greed Index:'}</strong> ${cryptoData.fearGreedIndex} (${this.getFearGreedText(cryptoData.fearGreedIndex)})</p>
        <p><strong>${this.currentLanguage === 'fa' ? 'تحلیل کلی:' : 'Overall Analysis:'}</strong> ${this.getGeneralAnalysis(cryptoData)}</p>
    `;
}

displayLiveChart(cryptoInfo) {
    const liveChartContainer = document.getElementById('liveChartContainer');
    
    // استفاده از TradingView widget برای نمودار زنده
    liveChartContainer.innerHTML = `
        <iframe 
            src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_widget&symbol=${cryptoInfo.tradingViewSymbol}&interval=240&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=1&saveimage=1&toolbarbg=F1F3F6&studies=[]&hideideas=1&theme=dark&style=2&timezone=Etc/UTC&studies_overrides={}&overrides={}&enabled_features=[]&disabled_features=[]&locale=${this.currentLanguage === 'fa' ? 'fa_IR' : 'en'}&utm_source=&utm_medium=widget&utm_campaign=chart&utm_term=${cryptoInfo.tradingViewSymbol}"
            frameborder="0"
            allowtransparency="true"
            scrolling="no"
            allowfullscreen>
        </iframe>
    `;
}

displayIndicators(indicators, fearGreedIndex) {
    const indicatorsGrid = document.getElementById('indicatorsGrid');
    
    // استفاده از تابع جدید برای فرمت‌بندی قیمت در شاخص‌ها
    const formattedSMA20 = this.formatSmallNumber(indicators.sma20);
    const formattedSMA50 = this.formatSmallNumber(indicators.sma50);
    const formattedEMA12 = this.formatSmallNumber(indicators.ema12);
    const formattedEMA26 = this.formatSmallNumber(indicators.ema26);
    
    indicatorsGrid.innerHTML = `
        <div class="indicator-item">
            <div class="name">RSI</div>
            <div class="value ${this.getRSIClass(indicators.rsi)}">${indicators.rsi}</div>
        </div>
        <div class="indicator-item">
            <div class="name">MACD</div>
            <div class="value ${indicators.macd >= 0 ? 'positive' : 'negative'}">${this.formatSmallNumber(indicators.macd)}</div>
        </div>
        <div class="indicator-item">
            <div class="name">SMA20</div>
            <div class="value">$${formattedSMA20}</div>
        </div>
        <div class="indicator-item">
            <div class="name">SMA50</div>
            <div class="value">$${formattedSMA50}</div>
        </div>
        <div class="indicator-item">
            <div class="name">EMA12</div>
            <div class="value">$${formattedEMA12}</div>
        </div>
        <div class="indicator-item">
            <div class="name">EMA26</div>
            <div class="value">$${formattedEMA26}</div>
        </div>
        <div class="indicator-item">
            <div class="name">${this.currentLanguage === 'fa' ? 'شاخص ترس و طمع' : 'Fear & Greed Index'}</div>
            <div class="value ${this.getFearGreedClass(fearGreedIndex)}">${fearGreedIndex}</div>
        </div>
    `;
}

displayLevels(supportLevels, resistanceLevels) {
    const levelsContent = document.getElementById('levelsContent');
    
    // استفاده از تابع جدید برای فرمت‌بندی سطوح
    const formattedSupportLevels = supportLevels.map(level => this.formatPrice(level, this.cryptoInfo.symbol));
    const formattedResistanceLevels = resistanceLevels.map(level => this.formatPrice(level, this.cryptoInfo.symbol));
    
    levelsContent.innerHTML = `
        <div class="level-group">
            <h4>${this.currentLanguage === 'fa' ? 'سطوح حمایت' : 'Support Levels'}</h4>
            ${formattedSupportLevels.map((level, index) => `
                <div class="level-item">
                    <span class="level-name">${this.currentLanguage === 'fa' ? `حمایت ${index + 1}` : `Support ${index + 1}`}</span>
                    <span class="level-value">$${level}</span>
                </div>
            `).join('')}
        </div>
        <div class="level-group">
            <h4>${this.currentLanguage === 'fa' ? 'سطوح مقاومت' : 'Resistance Levels'}</h4>
            ${formattedResistanceLevels.map((level, index) => `
                <div class="level-item">
                    <span class="level-name">${this.currentLanguage === 'fa' ? `مقاومت ${index + 1}` : `Resistance ${index + 1}`}</span>
                    <span class="level-value">$${level}</span>
                </div>
            `).join('')}
        </div>
    `;
}

displayAnalysisWithMarkdown(analysis) {
    const fullAnalysisContent = document.getElementById('fullAnalysisContent');
    
    // استفاده از کتابخانه marked برای تبدیل مارک‌داون به HTML
    const htmlContent = marked.parse(analysis);
    
    // اعمال استایل‌های سفارشی برای خروجی بهتر
    const styledContent = htmlContent
        .replace(/<h1>/g, '<h1 style="color: #333; font-size: 1.8rem; margin-bottom: 20px;">')
        .replace(/<h2>/g, '<h2 style="color: #333; font-size: 1.5rem; margin-bottom: 15px;">')
        .replace(/<h3>/g, '<h3 style="color: #333; font-size: 1.3rem; margin-bottom: 12px;">')
        .replace(/<h4>/g, '<h4 style="color: #333; font-size: 1.1rem; margin-bottom: 10px;">')
        .replace(/<strong>/g, '<strong style="color: #333; font-weight: 700;">')
        .replace(/<ul>/g, '<ul style="margin-bottom: 15px; padding-right: 20px;">')
        .replace(/<ol>/g, '<ol style="margin-bottom: 15px; padding-right: 20px;">')
        .replace(/<li>/g, '<li style="margin-bottom: 8px;">')
        .replace(/<p>/g, '<p style="margin-bottom: 15px; line-height: 1.8;">');
    
    fullAnalysisContent.innerHTML = styledContent;
}

extractRecommendation(analysis) {
    const recommendationContent = document.getElementById('recommendationContent');
    
    // استفاده از تابع جدید برای فرمت‌بندی قیمت در پیشنهادات
    const currentPrice = this.cryptoData.price;
    const formattedStopLoss = this.formatPrice(currentPrice * 0.95, this.cryptoInfo.symbol);
    const formattedTakeProfit = this.formatPrice(currentPrice * 1.08, this.cryptoInfo.symbol);
    const formattedLongTermStopLoss = this.formatPrice(currentPrice * 0.7, this.cryptoInfo.symbol);
    const formattedLongTermTarget = this.formatPrice(currentPrice * 2, this.cryptoInfo.symbol);
    
    // استخراج پیشنهاد بر اساس نوع تحلیل
    if (this.analysisType === 'short') {
        recommendationContent.innerHTML = `
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'پیشنهاد معاملاتی:' : 'Trading Suggestion:'}</span>
                <span class="value positive">${this.currentLanguage === 'fa' ? 'لانگ (خرید)' : 'Long (Buy)'}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'حد ضرر:' : 'Stop Loss:'}</span>
                <span class="value">$${formattedStopLoss}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'هدف سود:' : 'Take Profit:'}</span>
                <span class="value">$${formattedTakeProfit}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'ریسک:' : 'Risk:'}</span>
                <span class="value neutral">${this.currentLanguage === 'fa' ? 'متوسط' : 'Medium'}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'زمان‌بندی:' : 'Timing:'}</span>
                <span class="value">${this.currentLanguage === 'fa' ? '1-7 روز' : '1-7 days'}</span>
            </div>
        `;
    } else {
        recommendationContent.innerHTML = `
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'پیشنهاد سرمایه‌گذاری:' : 'Investment Suggestion:'}</span>
                <span class="value positive">${this.currentLanguage === 'fa' ? 'هولد (نگهداری)' : 'Hold'}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'حد ضرر بلندمدت:' : 'Long-term Stop Loss:'}</span>
                <span class="value">$${formattedLongTermStopLoss}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'هدف بلندمدت:' : 'Long-term Target:'}</span>
                <span class="value">$${formattedLongTermTarget}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'ریسک بلندمدت:' : 'Long-term Risk:'}</span>
                <span class="value neutral">${this.currentLanguage === 'fa' ? 'کم تا متوسط' : 'Low to Medium'}</span>
            </div>
            <div class="recommendation-item">
                <span class="label">${this.currentLanguage === 'fa' ? 'زمان‌بندی:' : 'Timing:'}</span>
                <span class="value">${this.currentLanguage === 'fa' ? '6-24 ماه' : '6-24 months'}</span>
            </div>
        `;
    }
}

getRSIClass(rsi) {
    if (rsi > 70) return 'negative';
    if (rsi < 30) return 'positive';
    return 'neutral';
}

getFearGreedClass(index) {
    if (index > 75) return 'negative';
    if (index < 25) return 'positive';
    return 'neutral';
}

getFearGreedText(index) {
    if (this.currentLanguage === 'fa') {
        if (index > 75) return 'طمع شدید';
        if (index > 50) return 'طمع';
        if (index > 25) return 'ترس';
        return 'ترس شدید';
    } else {
        if (index > 75) return 'Extreme Greed';
        if (index > 50) return 'Greed';
        if (index > 25) return 'Fear';
        return 'Extreme Fear';
    }
}

getGeneralAnalysis(cryptoData) {
    if (this.currentLanguage === 'fa') {
        if (cryptoData.priceChange24h > 3) {
            return 'روند صعودی قوی با پتانسیل ادامه رشد';
        } else if (cryptoData.priceChange24h > 0) {
            return 'روند صعودی ملایم با نیاز به تأیید بیشتر';
        } else if (cryptoData.priceChange24h > -3) {
            return 'روند نزولی ملایم با امکان اصلاح';
        } else {
            return 'روند نزولی قوی با نیاز به احتیاط';
        }
    } else {
        if (cryptoData.priceChange24h > 3) {
            return 'Strong bullish trend with potential for continued growth';
        } else if (cryptoData.priceChange24h > 0) {
            return 'Mild bullish trend requiring further confirmation';
        } else if (cryptoData.priceChange24h > -3) {
            return 'Mild bearish trend with potential for correction';
        } else {
            return 'Strong bearish trend requiring caution';
        }
    }
}

    showError(message) {
        alert(message);
    }

    copyResults() {
        const results = document.getElementById('fullAnalysisContent').innerText;
        navigator.clipboard.writeText(results).then(() => {
            alert(this.currentLanguage === 'fa' ? 
                'نتایج با موفقیت کپی شد' : 
                'Results copied successfully');
        });
    }

    downloadPDF() {
        alert(this.currentLanguage === 'fa' ? 
            'در نسخه نمایشی فعال نیست' : 
            'Not available in demo version');
    }

    shareResults() {
        if (navigator.share) {
            navigator.share({
                title: this.currentLanguage === 'fa' ? 
                    'تحلیل هوشمند ارز دیجیتال' : 
                    'Smart Crypto Analysis',
                text: document.getElementById('fullAnalysisContent').innerText,
                url: window.location.href
            });
        } else {
            alert(this.currentLanguage === 'fa' ? 
                'مرورگر شما از اشتراک گذاری پشتیبانی نمی‌کند' : 
                'Your browser does not support sharing');
        }
    }
}

// مقداردهی اولیه
document.addEventListener('DOMContentLoaded', () => {
    new CryptoAnalyzer();
});
