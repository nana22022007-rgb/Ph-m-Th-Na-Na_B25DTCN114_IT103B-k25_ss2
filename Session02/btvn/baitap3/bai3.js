let bookName = prompt("Mời nhập tên sách");
let kindOfBook = prompt("Mời nhập thể loại sách").toLowerCase();
let statusBook = prompt("Mời nhập tình trạng sách").toLowerCase();

if(kindOfBook ==  "khoa học" || kindOfBook ==  "lịch sử"){
    if (statusBook == "có sẵn"){
        console.log( "Sách này có sẵn trong thư viện");
    }else{
        console.log( "Sách đã được mượn");
        
    }
}else if(kindOfBook == "văn học" || kindOfBook == "truyện"){
    console.log( "Sách này có thể đọc giải trí"); 
}else{
    console.log("Không có loại sách này");
}