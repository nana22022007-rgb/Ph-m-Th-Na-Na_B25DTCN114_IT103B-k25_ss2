let bookName = prompt("Mời nhập tên sách");
let name = prompt("Mời nhập tên");
let statusBook = prompt("Nhập tình trạng sách ").toLowerCase();
let day = +prompt("Mời bạn nhập số ngày mượn");
let card = prompt("Người mượn có thẻ thư viện không (có / không)").toLowerCase();
if (statusBook == "có sẵn" && card == "có"){
    console.log( "Chúc mừng, bạn có thể mượn sách này");
}else if(statusBook == "đã mượn" && day<=30){
    if(card == "có"){
        console.log( "Sách đang được mượn, vui lòng đợi đến khi trả lại");
    }else if(card == "không"){
        console.log( "Bạn không thể mượn sách nếu không có thẻ thư viện");
    }else{
        console.log("Thông tin không hợp lệ, vui lòng nhập lại");
    }
}else if(statusBook == "không có sẵn"){
    console.log("Sách này hiện tại không có sẵn trong thư viện, bạn có thể đăng ký mượn sau");
}else{
    console.log("Thông tin không hợp lệ, vui lòng nhập lại");  
}