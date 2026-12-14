
let transactions = [];
let totalIncome = 0;
let totalExpense = 0;
let balance = 0;

if (localStorage.getItem("transactions") != null) {
    transactions = JSON.parse(localStorage.getItem("transactions"));
}

function addTransaction() {

    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;
    let type = document.getElementById("type").value;
    let category = document.getElementById("category").value;

    if (name == "" || amount == "" || type == "" || category == "") {
        document.getElementById("message").innerHTML = "Please fill all fields!";
        return;
    }

    if (Number(amount) <= 0) {
        document.getElementById("message").innerHTML = "Amount must be greater than zero!";
        return;
    }

    let newTransaction = {
        name: name,
        amount: Number(amount),
        type: type,
        category: category
    };

    transactions.push(newTransaction);

    if (type == "income") {
        totalIncome = totalIncome + Number(amount);
    } else {
        totalExpense = totalExpense + Number(amount);
    }

    balance = totalIncome - totalExpense;

    document.getElementById("income").innerHTML = totalIncome;
    document.getElementById("expense").innerHTML = totalExpense;
    document.getElementById("balance").innerHTML = balance;

    localStorage.setItem("transactions", JSON.stringify(transactions));

    showTransactions();

    document.getElementById("message").innerHTML = "Transaction added successfully!";

    document.getElementById("myForm").reset();
}

function showTransactions() {

    let output = "";

    for (let i = 0; i < transactions.length; i++) {

        output += "<tr>";

        output += "<td>" + transactions[i].name + "</td>";
        output += "<td>" + transactions[i].amount + "</td>";
        output += "<td>" + transactions[i].type + "</td>";
        output += "<td>" + transactions[i].category + "</td>";

        output += "<td><button class='deleteBtn' onclick='deleteTransaction(" + i + ")'>Delete</button></td>";

        output += "</tr>";
    }

    document.getElementById("transactionList").innerHTML = output;
}

function deleteTransaction(index) {

    transactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    showTransactions();

}

function updateSummary() {

    totalIncome = 0;
    totalExpense = 0;

    for (let i = 0; i < transactions.length; i++) {

        if (transactions[i].type == "income") {
            totalIncome = totalIncome + transactions[i].amount;
        } else {
            totalExpense = totalExpense + transactions[i].amount;
        }
    }

    balance = totalIncome - totalExpense;

    document.getElementById("income").innerHTML = totalIncome;
    document.getElementById("expense").innerHTML = totalExpense;
    document.getElementById("balance").innerHTML = balance;
}

function searchTransactions() {

    let searchValue = document.getElementById("search").value.toLowerCase();
    let rows = document.getElementById("transactionList").getElementsByTagName("tr");

    for (let i = 0; i < rows.length; i++) {

        let text = rows[i].innerText.toLowerCase();

        if (text.includes(searchValue)) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

function filterTransactions() {

    let filterValue = document.getElementById("filter").value;

    let rows = document.getElementById("transactionList").getElementsByTagName("tr");

    for (let i = 0; i < transactions.length; i++) {

        if (filterValue == "all" || transactions[i].type == filterValue) {
            rows[i].style.display = "";
        } else {
            rows[i].style.display = "none";
        }
    }
}

document.getElementById("myForm").addEventListener("submit", function(event) {
    event.preventDefault();
    addTransaction();
});

document.getElementById("search").addEventListener("keyup", function() {
    searchTransactions();
});

document.getElementById("filter").addEventListener("change", function() {
    filterTransactions();
});

updateSummary();
showTransactions();
