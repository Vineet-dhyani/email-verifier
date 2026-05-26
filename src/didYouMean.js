const levenshtein = require("fast-levenshtein");

const COMMON_DOMAINS = [
    "gmail.com",
    "yahoo.com",
    "hotmail.com",
    "outlook.com"
];

function getDidYouMean(email) {
    if (!email || !email.includes("@")) {
        return null;
    }

    const [name, domain] = email.split("@");

    for (const validDomain of COMMON_DOMAINS) {
        const distance =
            levenshtein.get(domain, validDomain);

        if (distance <= 2 && domain !== validDomain) {
            return `${name}@${validDomain}`;
        }
    }

    return null;
}

module.exports = {
    getDidYouMean
};