let bookName = prompt("Mời nhập tên sách");
let bookAuthor = prompt("Nhập tác giả");
let year = +prompt("Nhập năm xuất bản");
let result = 2026 - year;
if (result == 0){
    console.log("Đây là sách mới!");
}else if(result <=5){
    console.log("Sách khá mới");
}else{
    console.log("Sách đã cũ");
}