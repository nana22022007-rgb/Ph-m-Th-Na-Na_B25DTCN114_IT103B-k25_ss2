/* 
    Toán tử trong JS
    1.Toán tử số học : + - * / %(chia lấy dư) **(mũ)
    2.Toán tử so sánh: > , < , != ,!==, >= , <= , ==,===;
        == : so sánh tương đối: chỉ so sánh giá trị
        === : so sánh tuyệt đối: so sánh giá trị và kiểu dữ liệu
    3.Toán tử logic : || , &&
    4.Toán tử 3 ngôi: dạng viết gọn của if_else
    5.Toán tử phủ định !

    I _ truthy: k phải falsy
    II _ falsy: 0, false, null, undefined, NaN, ""
         || Tính từ trái sang phải gặp giá trị thuthy thì lấy không thì lấy cuối cùng
         && Gặp thì lấy falsy k thì lấy cuối cùng




    Câu điều kiện
    1.if_else
    2.if_else bậc thang
    3.switch case


*/
let month = prompt("nhập tháng")
switch (month) {
    case 2:
        console.log(`Tháng  có 28||29 ngày`);
        break;
    case 3:
        console.log();
        

    default:
        break;
}


