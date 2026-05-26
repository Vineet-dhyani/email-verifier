function isValidSyntax(email) {
    if (!email || typeof email !== "string") {
        return false;
    }

    // max email length check
    if (email.length > 254) {
        return false;
    }

    // multiple @ check
    const atCount = (email.match(/@/g) || []).length;

    if (atCount !== 1) {
        return false;
    }

    // double dots check
    if (email.includes("..")) {
        return false;
    }

    const regex =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return regex.test(email);
}

module.exports = {
    isValidSyntax
};