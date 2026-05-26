const { SMTPClient } = require("smtp-client");

async function verifySMTP(mxHost, email) {

    const client = new SMTPClient({
        host: mxHost,
        port: 25
    });

    const timeoutPromise = new Promise(
        (_, reject) => {

        setTimeout(() => {
            reject(
                new Error("Connection timeout")
            );
        }, 10000);
    });

    const smtpPromise = (async () => {

        await client.connect();

        await client.greet({
            hostname: "localhost"
        });

        await client.mail({
            from: "test@example.com"
        });

        await client.rcpt({
            to: email
        });

        await client.quit();

        return {
            result: "valid",
            resultcode: 1,
            subresult: "mailbox_exists",
            error: null
        };

    })();

    try {

        return await Promise.race([
            smtpPromise,
            timeoutPromise
        ]);

    } catch (err) {

        let result = "unknown";
        let resultcode = 3;
        let subresult = "connection_error";

        console.log("SMTP ERROR:", err);

        if (
            err.message.includes("timeout")
        ) {
            subresult = "timeout";
        }

        if (err.code === 550) {
            result = "invalid";
            resultcode = 6;
            subresult =
                "mailbox_does_not_exist";
        }

        if (err.code === 450) {
            subresult = "greylisted";
        }

        return {
            result,
            resultcode,
            subresult,
            error: err.message
        };
    }
}

module.exports = {
    verifySMTP
};