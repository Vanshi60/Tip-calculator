function calculateTip() {

    let bill = parseFloat(document.getElementById("bill").value);
    let tipPercent = parseFloat(document.getElementById("tip").value);

    if(isNaN(bill) || bill <= 0){
        alert("Enter a valid bill amount");
        return;
    }

    let tipAmount = (bill * tipPercent) / 100;
    let totalAmount = bill + tipAmount;

    document.getElementById("tipAmount").innerText =
        tipAmount.toFixed(2);

    document.getElementById("totalAmount").innerText =
        totalAmount.toFixed(2);
}