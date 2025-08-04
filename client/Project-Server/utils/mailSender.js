const nodemailer = require("nodemailer");
require("dotenv").config();


exports.mailSender = async (email, title, body) => {
    console.log("Inside mailSender, received email:", email,title,body);

    // validation on email receieved from user
   
    const regexString = process.env.EMAIL_REGEX;
    let regex;

    if (regexString) {
        try {
            // Attempt to create a RegExp object from the string
            const match = regexString.match(/^\/(.+)\/([gimyus]*)$/);
            if (match) {
                regex = new RegExp(match[1], match[2]);
            } else {
                // If no slashes, treat the whole string as the pattern
                regex = new RegExp(regexString);
                console.warn("EMAIL_REGEX does not have slashes, treating as full pattern:", regexString);
            }
        } catch (error) {
            console.error("Error creating RegExp from EMAIL_REGEX:", error);
            // Handle the error appropriately, maybe skip validation or return an error
            return { success: false, message: "Invalid email regex configuration." };
        }
    }
    let transporter = nodemailer.createTransport({
        service: 'gmail',
        host: process.env.HOST_EMAIL,
        secure: true,
        auth: {
            user: process.env.USER_EMAIL,
            pass: process.env.PASS_EMAIL,
        },
    });
    try {
        const info = await transporter.sendMail({
            from: 'Anirudha Mohanty <anirudhamohanty2005@gmail.com>',
            to: `${email}`,
            subject: `${title}`,
            html: `${body}`,
        });
        console.log("Message sent: %s", info);
        //   console.log("Preview URL: %s", nodemailer.getTestMessageUrl(info));
        return info

    }
    catch (error) {
        console.log("Error in sending mail: ", error.messaage);
         throw error
    }
}

