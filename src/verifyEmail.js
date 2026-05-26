const dns = require("dns").promises;

const {
    isValidSyntax
} = require("./utils");

const {
    getDidYouMean
} = require("./didYouMean");

const {
    verifySMTP
} = require("./smtp");

async function verifyEmail(email) {

    const start = Date.now();

    // =========================
    // BASIC VALIDATION
    // =========================

    if (!isValidSyntax(email)) {

        return {
            email,
            result: "invalid",
            resultcode: 6,
            subresult: "invalid_syntax",
            didyoumean: null,
            domain: null,
            mxRecords: [],
            executiontime:
                (Date.now() - start) / 1000,
            error: "Invalid email syntax",
            timestamp:
                new Date().toISOString()
        };
    }

    // =========================
    // DID YOU MEAN CHECK
    // =========================

    const suggestion =
        getDidYouMean(email);

    if (suggestion) {

        return {
            email,
            result: "invalid",
            resultcode: 6,
            subresult: "typo_detected",
            didyoumean: suggestion,
            domain: email.split("@")[1],
            mxRecords: [],
            executiontime:
                (Date.now() - start) / 1000,
            error: "Possible typo detected",
            timestamp:
                new Date().toISOString()
        };
    }

    // =========================
    // DOMAIN
    // =========================

    const domain =
        email.split("@")[1];

    try {

        // =========================
        // MX LOOKUP
        // =========================

        const mxRecords =
            await dns.resolveMx(domain);

        if (!mxRecords.length) {

            return {
                email,
                result: "invalid",
                resultcode: 6,
                subresult: "no_mx_records",
                didyoumean: null,
                domain,
                mxRecords: [],
                executiontime:
                    (Date.now() - start) / 1000,
                error: "No MX records found",
                timestamp:
                    new Date().toISOString()
            };
        }

        // sort by priority
        mxRecords.sort(
            (a, b) =>
                a.priority - b.priority
        );

        const mxHosts =
            mxRecords.map(
                record => record.exchange
            );

        // =========================
        // SMTP VERIFICATION
        // =========================

        let smtpResult = null;

        for (const mxHost of mxHosts) {

            smtpResult =
                await verifySMTP(
                    mxHost,
                    email
                );

            // stop if valid
            if (
                smtpResult.result === "valid"
            ) {
                break;
            }
        }

        return {
            email,
            ...smtpResult,
            didyoumean: null,
            domain,
            mxRecords: mxHosts,
            executiontime:
                (Date.now() - start) / 1000,
            timestamp:
                new Date().toISOString()
        };

    } catch (err) {

        return {
            email,
            result: "unknown",
            resultcode: 3,
            subresult: "dns_lookup_failed",
            didyoumean: null,
            domain,
            mxRecords: [],
            executiontime:
                (Date.now() - start) / 1000,
            error: err.message,
            timestamp:
                new Date().toISOString()
        };
    }
}

module.exports = {
    verifyEmail
};