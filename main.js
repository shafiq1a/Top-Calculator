   function calculateTip() {
    const bill = document.getElementById("bill").value;
    const top = document.getElementById("top").value;
    const totalSpan = document.getElementById("total");

     if (isNaN(bill) || bill <= 0 || isNaN(top) || top < 0) {
        totalSpan.innerText ="invalid input(s)!";
      } 
      else {
        const total = (bill * (1 + top / 100)).toFixed(2);
        totalSpan.innerText = total;
      }
        }