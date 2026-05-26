const {
    isValidSyntax
} = require("../src/utils");

const {
    getDidYouMean
} = require("../src/didYouMean");

describe("Syntax Validation Tests", () => {

    test("valid gmail email passes", () => {

        expect(
            isValidSyntax(
                "user@gmail.com"
            )
        ).toBe(true);

    });

    test("valid yahoo email passes", () => {

        expect(
            isValidSyntax(
                "user@yahoo.com"
            )
        ).toBe(true);

    });

    test("missing @ rejected", () => {

        expect(
            isValidSyntax(
                "usergmail.com"
            )
        ).toBe(false);

    });

    test("multiple @ rejected", () => {

        expect(
            isValidSyntax(
                "user@@gmail.com"
            )
        ).toBe(false);

    });

    test("double dots rejected", () => {

        expect(
            isValidSyntax(
                "user..test@gmail.com"
            )
        ).toBe(false);

    });

    test("empty string rejected", () => {

        expect(
            isValidSyntax("")
        ).toBe(false);

    });

    test("null rejected", () => {

        expect(
            isValidSyntax(null)
        ).toBe(false);

    });

    test("undefined rejected", () => {

        expect(
            isValidSyntax(undefined)
        ).toBe(false);

    });

    test("spaces in email rejected", () => {

        expect(
            isValidSyntax(
                "user name@gmail.com"
            )
        ).toBe(false);

    });

    test("missing domain rejected", () => {

        expect(
            isValidSyntax(
                "user@"
            )
        ).toBe(false);

    });

    test("missing username rejected", () => {

        expect(
            isValidSyntax(
                "@gmail.com"
            )
        ).toBe(false);

    });

    test("trailing dot rejected", () => {

        expect(
            isValidSyntax(
                "user@gmail."
            )
        ).toBe(false);

    });

    test("leading dot rejected", () => {

        expect(
            isValidSyntax(
                ".user@gmail.com"
            )
        ).toBe(false);

    });

    test("very long email rejected", () => {

        const longEmail =
            "a".repeat(300) +
            "@gmail.com";

        expect(
            isValidSyntax(longEmail)
        ).toBe(false);

    });

});

describe("Did You Mean Tests", () => {

    test("gmial typo detected", () => {

        expect(
            getDidYouMean(
                "user@gmial.com"
            )
        ).toBe(
            "user@gmail.com"
        );

    });

    test("yahooo typo detected", () => {

        expect(
            getDidYouMean(
                "user@yahooo.com"
            )
        ).toBe(
            "user@yahoo.com"
        );

    });

    test("hotmial typo detected", () => {

        expect(
            getDidYouMean(
                "user@hotmial.com"
            )
        ).toBe(
            "user@hotmail.com"
        );

    });

    test("outlok typo detected", () => {

        expect(
            getDidYouMean(
                "user@outlok.com"
            )
        ).toBe(
            "user@outlook.com"
        );

    });

    test("correct domain returns null", () => {

        expect(
            getDidYouMean(
                "user@gmail.com"
            )
        ).toBe(null);

    });

    test("invalid email returns null", () => {

        expect(
            getDidYouMean(
                "invalid-email"
            )
        ).toBe(null);

    });

});