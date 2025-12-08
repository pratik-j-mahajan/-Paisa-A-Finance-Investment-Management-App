// Google Analytics event tracking utilities

/**
 * Send a custom event to Google Analytics
 * @param {string} eventName - Name of the event
 * @param {object} eventParams - Additional parameters for the event
 */
export const trackEvent = (eventName, eventParams = {}) => {
    if (typeof window !== "undefined" && window.gtag) {
        window.gtag("event", eventName, eventParams);
    }
};

/**
 * Track page views
 * @param {string} url - Page URL
 */
export const trackPageView = (url) => {
    if (typeof window !== "undefined" && window.gtag) {
        window.gtag("config", process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID, {
            page_path: url,
        });
    }
};

/**
 * Track button clicks
 * @param {string} buttonName - Name/label of the button
 * @param {string} location - Where the button is located
 */
export const trackButtonClick = (buttonName, location = "") => {
    trackEvent("button_click", {
        button_name: buttonName,
        location: location,
    });
};

/**
 * Track transaction creation
 * @param {string} type - Transaction type (INCOME/EXPENSE)
 * @param {number} amount - Transaction amount
 */
export const trackTransaction = (type, amount) => {
    trackEvent("transaction_created", {
        transaction_type: type,
        amount: amount,
    });
};

/**
 * Track investment actions
 * @param {string} action - Investment action (create/sell)
 * @param {number} amount - Investment amount
 */
export const trackInvestment = (action, amount) => {
    trackEvent("investment_action", {
        action: action,
        amount: amount,
    });
};

/**
 * Track user sign up
 */
export const trackSignUp = () => {
    trackEvent("sign_up", {
        method: "clerk",
    });
};

/**
 * Track user login
 */
export const trackLogin = () => {
    trackEvent("login", {
        method: "clerk",
    });
};
