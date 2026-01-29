let bookName = prompt("Mời bạn nhập tên sách");
let statusBook = prompt("Mời bạn nhập trạng thái sách").toLowerCase();
let year = +prompt("Mời bạn nhập năm xuất bản");
let result = 2026 - year;
if (statusBook == "có sẵn") {
    if (result <= 5) {
        console.log("Sách này mới và có sẵn để mượn");
    }else{
        console.log( "Sách này có sẵn nhưng đã lâu năm");
    }   
}else if(statusBook == "đã mượn" ){
    if(result<=10){
        console.log( "Sách này đã mượn nhưng khá mới, có thể mượn lại sau");
    }else{
        console.log( "Sách này đã mượn và khá cũ");
    }
}