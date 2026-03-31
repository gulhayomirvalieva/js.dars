// try{
//     console.log("ishga tushurildi");
//     console.log("ismlar");
// }
// catch(error) {
//     console.log(`xatolik:${error.massage}`);

// }
// try {
//     console.log("malumotlar olinmoqda");
//     const data = { ims: "Anvar", age: 15};
//     console.log(data);
// } catch (error) {
//     console.log(`xatolik: ${error.message}`);
// } finally {
//     console.log("javob keldi");
// }
// console.log("checking");

// serverdan maulumot olish

let isLoading = false;

try {
  isLoading = true;
  console.log(isLoading);
  setTimeout(() => {
    console.log("malumot keldi");
    isLoading = false;
    console.log(isLoading);
  }, 3000);
} catch (error) {
  console.log(`xatolik: ${error.message}`);
} finally {
  isLoading = false;
}
