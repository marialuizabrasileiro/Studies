//Ever wonder how much a "lifetime supply" of your favorite snack is? Wonder no more!

const currentAge = 20;
const maximumAge = 89;
const snacksperDay = 3;

//const totalofSnacks = snacksperDay * maximumAge;
//console.log(`You will need ${totalofSnacks} to last you untill the age of ${maximumAge}`);

// correction 

const totalofSnacks = (snacksperDay * 365) * (maximumAge - currentAge);
console.log(`You will need ${totalofSnacks} to last you untill the age of ${maximumAge}`)