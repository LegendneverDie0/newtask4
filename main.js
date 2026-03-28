// 1. 4 ta elementli massiv yaratish
let mevalar = ["Olma", "Banan", "Gilos", "Shaftoli"];

// 2. Uzunligini alert va console.log da chiqarish
alert("Massiv uzunligi: " + mevalar.length);
console.log("Massiv uzunligi:", mevalar.length);

// 3. Confirm orqali foydalanuvchidan so'rash
let savol = confirm("Massivdan bitta elementni o'chirib tashlaylikmi?");

// 4. Shartga ko'ra elementni o'chirish yoki qoldirish
if (savol) {
    mevalar.pop(); // Oxirgi elementni olib tashlaydi
    console.log("Element o'chirildi. Yangi massiv:", mevalar);
    alert("Element o'chirildi. Qolgan elementlar soni: " + mevalar.length);
} else {
    console.log("O'zgarishsiz qoldi:", mevalar);
    alert("Massiv o'zgarishsiz qoldi. Elementlar soni: " + mevalar.length);
}
