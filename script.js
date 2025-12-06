function maskEmail(email){
    const index = email.indexOf("@");
    const localPart = email.slice(0,index);
    const domain = email.slice(index);

    const maskedLocalPart = localPart[0] + "*".repeat(localPart.length -2,) + localPart[localPart.length -1];
    
    return maskedLocalPart + domain;

}

const email = "apple.pie@example.com";
console.log(maskEmail(email))

const email2 = "freecodecamp@example.com";
console.log(maskEmail(email2));

const email3 = "info@test.dev";
console.log(maskEmail(email3));

const email4 = "user@domaine.org";
console.log(maskEmail(email4))
