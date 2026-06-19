const nodemailer = require("nodemailer");
const dotenv = require("dotenv");
dotenv.config();
const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.sendermail,
        pass: process.env.pass
    }
})




async function sentMail() {
    try {
        const attachment = [];
        for (let i = 1; i <= 500; i++) {
            console.log(`attached${i}`);
            attachment.push({
                filename: `photo${i}.png`,
                path: `./screenshot/photo${i}.png`
            });
        }
        const mailoption = {
            from: process.env.sendermail,
            to: process.env.receivermail,
            subject: "crud operation with playwrite",
            html: "<h1>curd operation data</h1>",
            attachments: attachment
        }

        console.log("mail is sending....");
        transport.sendMail(mailoption, (err) => {
            if (err) {
                console.log("error occured", err);
            }
            else {
                console.log("mail sent succesfully....");
            }
        })
    }
    catch (error) {
        console.log("error", error);

    }

}

module.exports = sentMail;