function calculateBill() {
    var units = document.getElementById("units").value;
    var bill = 0;

    if (units <= 100) {
        bill = units * 5;
    } 
    else if (units <= 200) {
        bill = (100 * 5) + (units - 100) * 7;
    } 
    else {
        bill = (100 * 5) + (100 * 7) + (units - 200) * 10;
    }
    document.getElementById("result").innerHTML =
        "Total Electricity Bill: Rs. " + bill;
}
