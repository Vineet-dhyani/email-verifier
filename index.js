const {
    verifyEmail
} = require("./src/verifyEmail");

async function run() {

    const result =
        await verifyEmail(
            "vineetdhyani85@gmail.com"
        );

    console.log(result);
}

run();