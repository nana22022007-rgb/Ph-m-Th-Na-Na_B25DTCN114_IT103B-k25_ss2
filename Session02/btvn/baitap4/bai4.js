let bookName = prompt("Mời nhập tên sách");
let name = prompt("Mời nhập tên");
let rate = +prompt("Mời nhập mức độ yêu thích");
switch (rate) {
    case 5: 
    case 4:
        console.log("Đây là cuốn sách yêu thích của bạn, hãy đọc ngay!");
        break;
    case 3:
        console.log("Sách này khá ổn, có thể mượn");
        break;
    case 2:
    case 1:
        console.log( "Sách này bạn có thể cân nhắc mượn lại sau");
    default:
        console.log("Mức độ yêu thích chỉ từ 0-5. Vui lòng nhập lại!");
        
        break;
}