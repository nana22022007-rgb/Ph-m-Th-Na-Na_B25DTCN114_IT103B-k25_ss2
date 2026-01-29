      
let userName = prompt("Mời nhập tên người dùng").toUpperCase();
let role = prompt("Mời nhập vai trò người dùng");
let account_balance = +prompt("Mời nhập số dư tài khoản ngân hàng");
let card_status = prompt("Mời nhập trạng thái thẻ trong thư viện");
let date = +prompt("Mời nhập số ngày quá hạn trả sách");
let right = "";
switch (role.toLowerCase()) {
    case "admin":
        right = "Chào Admin, bạn có toàn quyền hệ thống";
        break;
    case "student":
        right = "Chào sinh viên, bạn có thể mượn sách";
        break;
    case "guest":
        right = "Chào khách, bạn chỉ có thể đọc tại chỗ";
        break;
    default:
        right = "Lỗi: Vai trò không hợp lệ!";
        break;
}
let check = userName && (role == "admin" || role == "student") 
&& account_balance > 0 && card_status == "true";
let borrowResult = "";
if(check) {
    borrowResult = "ĐƯỢC PHÉP MƯỢN SÁCH";
} else {
    borrowResult = "YÊU CẦU BỊ TỪ CHỐI";
}
let returnStatus = "";
let money = "";
let warning = "";
if(date <= 0) {
    returnStatus = "Cảm ơn bạn đã trả đúng hạn";
} else {
    returnStatus = `Quá hạn ${date} ngày`;
    if(date >= 1 && date <= 5) {
        money = date * 5000;
    } else if (date >= 6 && date <= 10) {
        money = date * 10000;
    } else if (date > 10) {
        money = 200000;
        warning = "- TÀI KHOẢN BỊ KHÓA";
    }
}
console.log("--- HỆ THỐNG MƯỢN TRẢ ---");
console.log(`Người dùng: ${userName}`);
console.log(`Quyền hạn: ${right}`);
console.log(`Kết quả mượn: ${borrowResult}`);
console.log(`Tình trạng trả sách: ${returnStatus}`);
if(date <= 0) {
    console.log("Tiền phạt: 0 VNĐ");
} else {
    console.log(`Tiền phạt: ${money} VNĐ ${warning}`);
}