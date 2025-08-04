// 1. Har bir soвЂzni katta harf bilan yozish
// function capitalizeWords(str) {
//   return str
//     .split(" ")
//     .map((el) => el[0].toUpperCase() + el.slice(1))
//     .join(" ");
// }
// console.log(capitalizeWords("salom dunyo")); // "Salom Dunyo"

// 2. Massivdagi har bir ismni katta harfga oвЂtkazing
// function toUpperNames(names) {
//   return names.map((el)=>el.toUpperCase())
//   // 1. map() yordamida har bir ismdan yangi massiv yaratamiz
//   // 2. Har bir ismni toUpperCase() bilan yozamiz
// }
// console.log(toUpperNames(["ali", "vali", "hasan"])); // ["ALI", "VALI", "HASAN"]

// 3. Massivda nechta musbat son borligini toping
// function countPositive(numbers) {
//   return numbers.filter((el)=>el>0).length
//   // 1. filter() yordamida musbat sonlargina ajratib oling
//   // 2. filter() natijasining uzunligini qaytaring
// }
// console.log(countPositive([1, -3, 4, 0, 6])); // 3

// 4. Stringdagi boвЂsh joylarni olib tashlang
// function removeSpaces(str) {
//   return str.trim().replaceAll(" ","")
//   // 1. trim() yordamida bosh va oxiridagi boвЂsh joylarni oling
//   // 2. replaceAll() bilan oradagi boвЂsh joylarni ham olib tashlang
// }
// console.log(removeSpaces("  salom   dunyo  ")); // "salomdunyo"

// 5. Berilgan sonlar orasidan biror juft son bor-yoвЂqligini tekshiring
// function hasEvenNumber(arr) {
//   return arr.some((el)=>el%2==0)
//   // 1. some() yordamida bironta son juft ekanligini tekshiring
// }
// console.log(hasEvenNumber([1, 3, 5, 8])); // true

// 6. Massivdagi 0 qiymatli elementlarni olib tashlang
// function removeZeros(arr) {
//   return arr.filter((el)=>el!==0)
//   // 1. filter() yordamida faqat 0 ga teng boвЂlmagan qiymatlarni oling
// }
// console.log(removeZeros([0, 1, 2, 0, 3])); // [1, 2, 3]

// // 7. Har bir soвЂzni teskari qilib qaytaring
// function reverseWords(str) {
//   return str.split(" ").map((el) => el.split("").reverse().join("")).join(" ");
//   // 1. split() bilan soвЂzlarga ajrating
//   // 2. map() orqali har bir soвЂzni teskari qilib chiqing
//   // 3. SoвЂzlarni yana birlashtiring
// }
// console.log(reverseWords("salom dunyo")); // "molas oynud"

// 8. Faqat 3 harfli soвЂzlarni qoldiring
// function threeLetterWords(words) {
//   return words.filter((el)=>el.length==3)
//   // 1. filter() yordamida uzunligi 3 ga teng soвЂzlarni ajrating
// }
// console.log(threeLetterWords(["sal", "olma", "kor", "bor"])); // ["sal", "koвЂr", "bor"]

// 9. Massivdagi sonlarni 2 ga koвЂpaytiring
// function doubleNumbers(numbers) {
//   return numbers.map((el)=>el*2)
// }
// console.log(doubleNumbers([1, 2, 3])); // [2, 4, 6]

// 10. Matndagi har bir harfni alohida massivga oling
// function splitChars(str) {
//   return str.split("")
//   // 1. split('') orqali harflarga boвЂling
// }
// console.log(splitChars("hello")); // ['h','e','l','l','o']

// 11. Massivdagi butun sonlarni saqlang
// function onlyIntegers(arr) {
//   return arr.filter((el)=>Number.isInteger(el))
//   // 1. filter() yordamida Number.isInteger bilan tekshiring
// }
// console.log(onlyIntegers([1.5, 2, 3.1, 4])); // [2, 4]

// 12. Massivdagi har bir elementga uning indexini qoвЂshing
// function addIndex(arr) {
//   return arr.map((el,index)=>el+index)
//   // 1. map() yordamida qiymatga uning indeksini qoвЂshing
// }
// console.log(addIndex([10, 20, 30])); // [10, 21, 32]

// 13. Stringda nechta 'a' harfi borligini sanang
// function countA(str) {
//   return str.toLowerCase().split("").filter((el)=>el=="a").length
//   // 1. toLowerCase() qiling
//   // 2. split() bilan harflarga boвЂling
//   // 3. filter() orqali faqat 'a' harflarini oling va uzunligini toping
// }
// console.log(countA("Ananas")); // 3

// 14. Har bir soвЂzdan faqat birinchi harfni oling
// function getInitials(str) {
//   return str
//     .split(" ")
//     .map((el) => el[0])
//     .join("");
// }
// console.log(getInitials("Hello World From JS")); // "HWFJ"

// 15. Ichma-ich massivlarni tekislashtiring
// function flattenArray(arr) {
//   return arr.flat()
//   // 1. flat() metodidan foydalaning
// }
// console.log(flattenArray([1, [2, 3], [4, 5]])); // [1,2,3,4,5]

// 16. Faqat harflardan iborat stringlarni ajrating
// function onlyWords(arr) {
//   return arr.filter((el)=>el.match(/^[a-zA-Z]+$/))
//   // 1. filter() bilan faqat /^[a-zA-Z]+$/ ga mos stringlarni ajrating
// }
// console.log(onlyWords(["hello", "123", "world!", "JS"])); // ["hello", "JS"]

// 17. Stringdagi raqamlarni sonlarga aylantiring
// function extractNumbers(str) {
//   return str.split("").filter((el)=> !isNaN(el) && el !=" ").map((el)=>Number(el))
//   // 1. split('') bilan harflarga boвЂling
//   // 2. filter() bilan faqat raqamlar ajrating
//   // 3. map() bilan ularni Number ga aylantiring
// }
// console.log(extractNumbers("ab1c3d2")); // [1,3,2]

// 18. Har bir soвЂzni teskari qilib, oxirgi soвЂzni katta harf bilan qaytaring
// function specialReverse(str) {
//   const strReverse= str.split(" ").map((el)=>el.split("").reverse().join(""))
//   const lastIndex=strReverse.length-1;
//   strReverse[lastIndex]=strReverse[lastIndex].toUpperCase()
//   return strReverse
//   // 1. split() orqali soвЂzlarga boвЂling
//   // 2. map() orqali har birini teskari qiling
//   // 3. oxirgi soвЂzni toUpperCase() qiling
// }
// console.log(specialReverse("salom dunyo js")); // ['molas', 'oynud', 'SJ']


// // 19. 2-qavatgacha boвЂlgan ichki massivlarni flatten qiling (flatMap bilan)
// function flatMapExample(arr) {
//   return arr.flat(2)
 
// }
// console.log(flatMapExample([1, [2, [3, 4]], 5])); // [1,2,3,4,5]

// 20. Massivda barcha qiymatlar son ekanligini tekshiring
// function allNumbers(arr) {
//   return arr.every((el)=>typeof el == "number")
//   // 1. every() yordamida typeof qiymat 'number' ekanligini tekshiring
// }
// console.log(allNumbers([1, 2, 3])); // true



