function generatePassword(Length,includesLowerCase,includesUpperCase,includesNumbers,includesSymbols){

    const LowerCaseChars="abcdefghijklmnopqrstuvwxyz";
    const UpperCaseChars="ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const NumbersChars="0123456789";
    const SymbolsChars="!@#$%^&*()_+?|{}[]";

    let aggregate="";
    let password="";

    aggregate+= includesLowerCase? LowerCaseChars:"";
    aggregate+= includesUpperCase? UpperCaseChars:"";
    aggregate+= includesNumbers? NumbersChars:"";
    aggregate+= includesSymbols? SymbolsChars:"";

    if (Length<0){

        console.log("The password length should not less than 0");
    }

    if(aggregate.length === 0){

        console.log("password must include atleast one character");


    }

    for(i=0; i<Length; i++ ){

        const randomIndex=Math.floor(Math.random() *aggregate.length);
        password += aggregate[randomIndex];
    }


    return password;
}

const passwordLength=12;
const includeLowerCase=true;
const includeUpperCase=true;
const includeNumbers=true;
const includeSymbols=true;

const password = generatePassword(passwordLength,includeLowerCase,includeUpperCase,includeNumbers,includeSymbols);
console.log(`Generated Password is: ${password}`);



