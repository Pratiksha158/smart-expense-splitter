let expenses = JSON.parse(localStorage.getItem("expenses")) || [];
displayExpenses();

function addExpense() {
    let name = document.getElementById("name").value;
    let amount = document.getElementById("amount").value;

    if(name === "" || amount === "") {
        alert("Enter all fields");
        return;
    }

    expenses.push({name, amount: Number(amount)});
    localStorage.setItem("expenses", JSON.stringify(expenses));

    document.getElementById("name").value = "";
    document.getElementById("amount").value = "";
    displayExpenses();
}

function displayExpenses() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    let total = 0;
    expenses.forEach((e, index) => {
        total += e.amount;
        let li = document.createElement("li");
        li.innerHTML = `${e.name} paid ₹${e.amount}
        <button onclick="deleteExpense(${index})">❌</button>`;
        list.appendChild(li);
    });

    calculateSplit(total);
}

function deleteExpense(index) {
    expenses.splice(index, 1);
    localStorage.setItem("expenses", JSON.stringify(expenses));
    displayExpenses();
}

function calculateSplit(total) {
    if(expenses.length === 0) {
        document.getElementById("calculation").innerHTML = "";
        document.getElementById("result").innerHTML = "";
        return;
    }

    let perPerson = total / expenses.length;
    let calcText = `Total ₹${total} ÷ ${expenses.length} people = ₹${perPerson.toFixed(2)} per person`;
    document.getElementById("calculation").innerHTML = calcText + "<br><br>";

    let result = "";
    let receivers = [];
    let givers = [];

    expenses.forEach(e => {
        let diff = e.amount - perPerson;
        if(diff > 0)
            receivers.push({name:e.name, amount:diff});
        else if(diff < 0)
            givers.push({name:e.name, amount:Math.abs(diff)});
    });

    receivers.forEach(r => {
        givers.forEach(g => {
            if(r.amount > 0 && g.amount > 0) {
                let min = Math.min(r.amount, g.amount);
                result += `${g.name} will give ₹${min.toFixed(2)} to ${r.name}<br>`;
                r.amount -= min;
                g.amount -= min;
            }
        });
    });

    document.getElementById("result").innerHTML = result;
}

function clearAll() {
    localStorage.removeItem("expenses");
    expenses = [];
    displayExpenses();
}
