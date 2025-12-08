/**
 * Generate external trading platform URL
 * @param {string} symbol - Stock symbol
 * @param {string} platform - Trading platform (zerodha, groww, upstox, google)
 * @returns {string} Trading platform URL
 */
export function getExternalTradingUrl(symbol, platform = "zerodha") {
    const urls = {
        zerodha: `https://kite.zerodha.com/`,
        groww: `https://groww.in/stocks/${symbol.toLowerCase()}`,
        upstox: `https://upstox.com/market/stock/${symbol}`,
        google: `https://www.google.com/finance/quote/${symbol}:NSE`,
    };

    return urls[platform] || urls.zerodha;
}

/**
 * Calculate SIP returns
 * @param {number} monthlyInvestment - Monthly investment amount
 * @param {number} annualReturnRate - Expected annual return rate (percentage)
 * @param {number} years - Investment period in years
 * @returns {Object} Calculation results
 */
export function calculateSIP(monthlyInvestment, annualReturnRate, years) {
    const months = years * 12;
    const monthlyRate = annualReturnRate / 12 / 100;

    // Future Value = P × ((1 + r)^n - 1) / r × (1 + r)
    const futureValue = monthlyInvestment *
        (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));

    const totalInvested = monthlyInvestment * months;
    const returns = futureValue - totalInvested;

    return {
        futureValue: parseFloat(futureValue.toFixed(2)),
        totalInvested: parseFloat(totalInvested.toFixed(2)),
        returns: parseFloat(returns.toFixed(2)),
        returnsPercentage: parseFloat(((returns / totalInvested) * 100).toFixed(2)),
    };
}
