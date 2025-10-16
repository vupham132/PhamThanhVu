/**
 * Problem 2: Fancy Form - Currency Swap Application
 *
 * A beautiful and intuitive currency swap form with modern UI/UX
 * Features: Real-time conversion, validation, loading states, responsive design
 */

// Currency data with popular cryptocurrencies and fiat currencies
const CURRENCIES = [
  { code: "BTC", name: "Bitcoin", symbol: "₿", type: "crypto", image: "🪙" },
  { code: "ETH", name: "Ethereum", symbol: "Ξ", type: "crypto", image: "💎" },
  { code: "USDT", name: "Tether", symbol: "₮", type: "crypto", image: "🔗" },
  {
    code: "BNB",
    name: "Binance Coin",
    symbol: "BNB",
    type: "crypto",
    image: "🟡",
  },
  { code: "ADA", name: "Cardano", symbol: "₳", type: "crypto", image: "🔵" },
  { code: "SOL", name: "Solana", symbol: "◎", type: "crypto", image: "☀️" },
  { code: "USD", name: "US Dollar", symbol: "$", type: "fiat", image: "💵" },
  { code: "EUR", name: "Euro", symbol: "€", type: "fiat", image: "💶" },
  { code: "JPY", name: "Japanese Yen", symbol: "¥", type: "fiat", image: "💴" },
  {
    code: "GBP",
    name: "British Pound",
    symbol: "£",
    type: "fiat",
    image: "💷",
  },
];

// Mock exchange rates (in real app, this would come from API)
const EXCHANGE_RATES = {
  "BTC-USD": 45000,
  "ETH-USD": 3000,
  "USDT-USD": 1,
  "BNB-USD": 300,
  "ADA-USD": 0.5,
  "SOL-USD": 100,
  "USD-EUR": 0.85,
  "USD-JPY": 110,
  "USD-GBP": 0.73,
  "EUR-USD": 1.18,
  "JPY-USD": 0.009,
  "GBP-USD": 1.37,
};

// Generate HTML structure
function generateHTML() {
  return `
    <!DOCTYPE html>
    <html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Fancy Currency Swap</title>
        <style>
            * {
                margin: 0;
                padding: 0;
                box-sizing: border-box;
            }

            body {
                font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
                min-height: 100vh;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 20px;
            }

            .container {
                background: rgba(255, 255, 255, 0.95);
                backdrop-filter: blur(10px);
                border-radius: 20px;
                box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
                padding: 40px;
                max-width: 500px;
                width: 100%;
                position: relative;
                overflow: hidden;
            }

            .container::before {
                content: '';
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                height: 4px;
                background: linear-gradient(90deg, #ff6b6b, #4ecdc4, #45b7d1, #96ceb4);
            }

            .header {
                text-align: center;
                margin-bottom: 30px;
            }

            .header h1 {
                color: #2c3e50;
                font-size: 2.5rem;
                margin-bottom: 10px;
                font-weight: 700;
            }

            .header p {
                color: #7f8c8d;
                font-size: 1.1rem;
            }

            .swap-form {
                display: flex;
                flex-direction: column;
                gap: 20px;
            }

            .currency-group {
                position: relative;
            }

            .currency-group label {
                display: block;
                color: #34495e;
                font-weight: 600;
                margin-bottom: 8px;
                font-size: 0.9rem;
                text-transform: uppercase;
                letter-spacing: 0.5px;
            }

            .currency-input-group {
                display: flex;
                background: #f8f9fa;
                border-radius: 12px;
                overflow: hidden;
                border: 2px solid transparent;
                transition: all 0.3s ease;
            }

            .currency-input-group:focus-within {
                border-color: #4ecdc4;
                box-shadow: 0 0 0 3px rgba(78, 205, 196, 0.1);
            }

            .currency-select {
                background: #e9ecef;
                border: none;
                padding: 15px;
                font-size: 1rem;
                font-weight: 600;
                color: #2c3e50;
                cursor: pointer;
                min-width: 120px;
                border-right: 1px solid #dee2e6;
            }

            .currency-select:focus {
                outline: none;
            }

            .amount-input {
                flex: 1;
                border: none;
                padding: 15px 20px;
                font-size: 1.2rem;
                font-weight: 600;
                color: #2c3e50;
                background: transparent;
            }

            .amount-input:focus {
                outline: none;
            }

            .amount-input::placeholder {
                color: #adb5bd;
                font-weight: 400;
            }

            .swap-button {
                background: linear-gradient(135deg, #4ecdc4, #44a08d);
                border: none;
                color: white;
                padding: 15px;
                border-radius: 12px;
                font-size: 1.2rem;
                font-weight: 600;
                cursor: pointer;
                transition: all 0.3s ease;
                margin: 10px 0;
                position: relative;
                overflow: hidden;
            }

            .swap-button:hover {
                transform: translateY(-2px);
                box-shadow: 0 10px 25px rgba(78, 205, 196, 0.3);
            }

            .swap-button:active {
                transform: translateY(0);
            }

            .swap-button:disabled {
                opacity: 0.6;
                cursor: not-allowed;
                transform: none;
            }

            .loading-spinner {
                display: none;
                width: 20px;
                height: 20px;
                border: 2px solid #ffffff;
                border-top: 2px solid transparent;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin-right: 10px;
            }

            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }

            .error-message {
                color: #e74c3c;
                font-size: 0.9rem;
                margin-top: 5px;
                display: none;
                font-weight: 500;
            }

            .success-message {
                color: #27ae60;
                font-size: 0.9rem;
                margin-top: 5px;
                display: none;
                font-weight: 500;
            }

            .rate-info {
                background: #e8f5e8;
                border-radius: 8px;
                padding: 15px;
                margin-top: 20px;
                text-align: center;
                border-left: 4px solid #27ae60;
            }

            .rate-info h3 {
                color: #27ae60;
                font-size: 1rem;
                margin-bottom: 5px;
            }

            .rate-info p {
                color: #2c3e50;
                font-size: 0.9rem;
            }

            .currency-option {
                display: flex;
                align-items: center;
                padding: 8px;
            }

            .currency-option img {
                width: 20px;
                height: 20px;
                margin-right: 8px;
            }

            .currency-option span {
                font-size: 1.2rem;
                margin-right: 8px;
            }

            @media (max-width: 600px) {
                .container {
                    padding: 20px;
                    margin: 10px;
                }
                
                .header h1 {
                    font-size: 2rem;
                }
                
                .currency-input-group {
                    flex-direction: column;
                }
                
                .currency-select {
                    border-right: none;
                    border-bottom: 1px solid #dee2e6;
                }
            }
        </style>
    </head>
    <body>
        <div class="container">
            <div class="header">
                <h1>🔄 Currency Swap</h1>
                <p>Exchange your assets instantly</p>
            </div>
            
            <form class="swap-form" id="swapForm">
                <div class="currency-group">
                    <label for="fromCurrency">From</label>
                    <div class="currency-input-group">
                        <select class="currency-select" id="fromCurrency" required>
                            <option value="">Select currency</option>
                        </select>
                        <input 
                            type="number" 
                            class="amount-input" 
                            id="fromAmount" 
                            placeholder="0.00"
                            step="0.000001"
                            min="0"
                            required
                        >
                    </div>
                    <div class="error-message" id="fromError"></div>
                </div>

                <button type="button" class="swap-button" id="swapCurrencies">
                    ⇅ Swap
                </button>

                <div class="currency-group">
                    <label for="toCurrency">To</label>
                    <div class="currency-input-group">
                        <select class="currency-select" id="toCurrency" required>
                            <option value="">Select currency</option>
                        </select>
                        <input 
                            type="number" 
                            class="amount-input" 
                            id="toAmount" 
                            placeholder="0.00"
                            readonly
                        >
                    </div>
                    <div class="error-message" id="toError"></div>
                </div>

                <button type="submit" class="swap-button" id="submitButton">
                    <span class="loading-spinner" id="loadingSpinner"></span>
                    <span id="buttonText">Execute Swap</span>
                </button>

                <div class="rate-info" id="rateInfo" style="display: none;">
                    <h3>Exchange Rate</h3>
                    <p id="rateText"></p>
                </div>

                <div class="success-message" id="successMessage"></div>
            </form>
        </div>

        <script>
            // Currency Swap Application Logic
            class CurrencySwapApp {
                constructor() {
                    this.currencies = ${JSON.stringify(CURRENCIES)};
                    this.exchangeRates = ${JSON.stringify(EXCHANGE_RATES)};
                    this.init();
                }

                init() {
                    this.populateCurrencySelects();
                    this.bindEvents();
                    this.updateExchangeRate();
                }

                populateCurrencySelects() {
                    const fromSelect = document.getElementById('fromCurrency');
                    const toSelect = document.getElementById('toCurrency');

                    this.currencies.forEach(currency => {
                        const option = document.createElement('option');
                        option.value = currency.code;
                        option.innerHTML = \`\${currency.image} \${currency.code} - \${currency.name}\`;
                        
                        fromSelect.appendChild(option.cloneNode(true));
                        toSelect.appendChild(option);
                    });
                }

                bindEvents() {
                    const fromCurrency = document.getElementById('fromCurrency');
                    const toCurrency = document.getElementById('toCurrency');
                    const fromAmount = document.getElementById('fromAmount');
                    const swapButton = document.getElementById('swapCurrencies');
                    const submitButton = document.getElementById('submitButton');
                    const form = document.getElementById('swapForm');

                    fromCurrency.addEventListener('change', () => this.updateExchangeRate());
                    toCurrency.addEventListener('change', () => this.updateExchangeRate());
                    fromAmount.addEventListener('input', () => this.calculateConversion());
                    
                    swapButton.addEventListener('click', () => this.swapCurrencies());
                    form.addEventListener('submit', (e) => this.handleSubmit(e));
                }

                updateExchangeRate() {
                    const fromCurrency = document.getElementById('fromCurrency').value;
                    const toCurrency = document.getElementById('toCurrency').value;
                    const rateInfo = document.getElementById('rateInfo');
                    const rateText = document.getElementById('rateText');

                    if (fromCurrency && toCurrency && fromCurrency !== toCurrency) {
                        const rate = this.getExchangeRate(fromCurrency, toCurrency);
                        if (rate) {
                            rateText.textContent = \`1 \${fromCurrency} = \${rate.toFixed(6)} \${toCurrency}\`;
                            rateInfo.style.display = 'block';
                        } else {
                            rateInfo.style.display = 'none';
                        }
                    } else {
                        rateInfo.style.display = 'none';
                    }
                }

                calculateConversion() {
                    const fromCurrency = document.getElementById('fromCurrency').value;
                    const toCurrency = document.getElementById('toCurrency').value;
                    const fromAmount = parseFloat(document.getElementById('fromAmount').value);
                    const toAmount = document.getElementById('toAmount');

                    if (fromCurrency && toCurrency && fromAmount > 0) {
                        const rate = this.getExchangeRate(fromCurrency, toCurrency);
                        if (rate) {
                            const convertedAmount = fromAmount * rate;
                            toAmount.value = convertedAmount.toFixed(6);
                        } else {
                            toAmount.value = '';
                        }
                    } else {
                        toAmount.value = '';
                    }
                }

                getExchangeRate(from, to) {
                    if (from === to) return 1;
                    
                    // Direct rate
                    const directRate = this.exchangeRates[\`\${from}-\${to}\`];
                    if (directRate) return directRate;

                    // Inverse rate
                    const inverseRate = this.exchangeRates[\`\${to}-\${from}\`];
                    if (inverseRate) return 1 / inverseRate;

                    // USD intermediate rate
                    const fromToUsd = this.exchangeRates[\`\${from}-USD\`] || (1 / this.exchangeRates[\`USD-\${from}\`]);
                    const usdToTo = this.exchangeRates[\`USD-\${to}\`] || (1 / this.exchangeRates[\`\${to}-USD\`]);
                    
                    if (fromToUsd && usdToTo) {
                        return fromToUsd * usdToTo;
                    }

                    return null;
                }

                swapCurrencies() {
                    const fromCurrency = document.getElementById('fromCurrency');
                    const toCurrency = document.getElementById('toCurrency');
                    const fromAmount = document.getElementById('fromAmount');
                    const toAmount = document.getElementById('toAmount');

                    // Swap currencies
                    const tempCurrency = fromCurrency.value;
                    fromCurrency.value = toCurrency.value;
                    toCurrency.value = tempCurrency;

                    // Swap amounts
                    const tempAmount = fromAmount.value;
                    fromAmount.value = toAmount.value;
                    toAmount.value = tempAmount;

                    this.updateExchangeRate();
                    this.calculateConversion();
                }

                validateForm() {
                    const fromCurrency = document.getElementById('fromCurrency').value;
                    const toCurrency = document.getElementById('toCurrency').value;
                    const fromAmount = parseFloat(document.getElementById('fromAmount').value);
                    const fromError = document.getElementById('fromError');
                    const toError = document.getElementById('toError');

                    // Clear previous errors
                    fromError.style.display = 'none';
                    toError.style.display = 'none';

                    let isValid = true;

                    if (!fromCurrency) {
                        fromError.textContent = 'Please select a currency to swap from';
                        fromError.style.display = 'block';
                        isValid = false;
                    }

                    if (!toCurrency) {
                        toError.textContent = 'Please select a currency to swap to';
                        toError.style.display = 'block';
                        isValid = false;
                    }

                    if (fromCurrency === toCurrency) {
                        toError.textContent = 'Cannot swap the same currency';
                        toError.style.display = 'block';
                        isValid = false;
                    }

                    if (!fromAmount || fromAmount <= 0) {
                        fromError.textContent = 'Please enter a valid amount';
                        fromError.style.display = 'block';
                        isValid = false;
                    }

                    return isValid;
                }

                async handleSubmit(e) {
                    e.preventDefault();

                    if (!this.validateForm()) {
                        return;
                    }

                    const submitButton = document.getElementById('submitButton');
                    const loadingSpinner = document.getElementById('loadingSpinner');
                    const buttonText = document.getElementById('buttonText');
                    const successMessage = document.getElementById('successMessage');

                    // Show loading state
                    submitButton.disabled = true;
                    loadingSpinner.style.display = 'inline-block';
                    buttonText.textContent = 'Processing...';

                    // Simulate API call with timeout
                    try {
                        await new Promise(resolve => setTimeout(resolve, 2000));
                        
                        // Show success message
                        successMessage.textContent = 'Swap executed successfully! 🎉';
                        successMessage.style.display = 'block';
                        
                        // Reset form after success
                        setTimeout(() => {
                            document.getElementById('swapForm').reset();
                            document.getElementById('toAmount').value = '';
                            document.getElementById('rateInfo').style.display = 'none';
                            successMessage.style.display = 'none';
                        }, 3000);

                    } catch (error) {
                        successMessage.textContent = 'Swap failed. Please try again.';
                        successMessage.style.display = 'block';
                        successMessage.style.color = '#e74c3c';
                    } finally {
                        // Reset button state
                        submitButton.disabled = false;
                        loadingSpinner.style.display = 'none';
                        buttonText.textContent = 'Execute Swap';
                    }
                }
            }

            // Initialize the app when DOM is loaded
            document.addEventListener('DOMContentLoaded', () => {
                new CurrencySwapApp();
            });
        </script>
    </body>
    </html>
  `;
}

// Export the HTML content
if (typeof module !== "undefined" && module.exports) {
  module.exports = { generateHTML, CURRENCIES, EXCHANGE_RATES };

  // If running directly with node, show instructions
  if (require.main === module) {
    console.log("🔄 Currency Swap Application");
    console.log("============================");
    console.log("File này chứa ứng dụng web hoán đổi tiền tệ.");
    console.log("Để xem giao diện, hãy tạo file HTML:");
    console.log("");
    console.log(
      "node -e \"const { generateHTML } = require('./problem2.js'); require('fs').writeFileSync('currency-swap.html', generateHTML());\""
    );
    console.log("");
    console.log("Sau đó mở file currency-swap.html trong browser!");
  }
} else {
  // If running in browser, generate and display the HTML
  document.write(generateHTML());
}
