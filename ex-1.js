// Exercise #1: Food Order
const foodOrder = {
    orderNumber: "A0234",
    address: "Bankok",
    paymentType: "Cash",
    totalPrice: 4500,
    restaurantName: "MK",
};

// Reassign ค่าใน Key ต่าง ๆ
foodOrder.totalPrice = 5000 ;
foodOrder.paymentType = "Credit card" ;

//แสดงผลเพื่อตรวจสอบ
console.log(foodOrder);
