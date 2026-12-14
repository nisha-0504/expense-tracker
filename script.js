// Get HTML elements
const form = document.getElementById("transaction-form");
const transactionList = document.getElementById("transaction-list");
const filter = document.getElementById("filter");
const errorMessage = document.getElementById("error-message");
const emptyMessage = document.getElementById("empty-message");

// Load saved transactions
let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

// Save transactions
const saveTransactions = () => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
};

// Calculate summary
const updateSummary = () => {
    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expense += transaction.amount;
        }
    });

    const balance = income - expense;

    document.getElementById("total-income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("total-expense").textContent =
        "₹" + expense.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);
};

// Display transactions
const displayTransactions = () => {
    transactionList.innerHTML = "";

    const selectedFilter = filter.value;

    const filteredTransactions = transactions.filter(transaction =>
        selectedFilter === "all" ||
        transaction.type === selectedFilter
    );

    if (filteredTransactions.length === 0) {
        emptyMessage.textContent = "No transactions to display.";
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    filteredTransactions.forEach(transaction => {
        const { id, description, amount, type, category, date } = transaction;

        const li = document.createElement("li");
        li.className = `transaction ${type}`;

        const details = document.createElement("div");

        const title = document.createElement("strong");
        title.textContent = description;

        const info = document.createElement("p");
        info.textContent = `${category} | ${date}`;

        details.append(title, info);

        const amountText = document.createElement("strong");
        const sign = type === "income" ? "+" : "-";

        amountText.textContent = `${sign}₹${amount.toFixed(2)}`;

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", () => {
            deleteTransaction(id);
        });

        li.append(details, amountText, deleteButton);
        transactionList.appendChild(li);
    });
};

// Add transaction
form.addEventListener("submit", event => {
    event.preventDefault();

    const description = document.getElementById("description").value.trim();
    const amount = Number(document.getElementById("amount").value);
    const type = document.getElementById("type").value;
    const category = document.getElementById("category").value;
    const date = document.getElementById("date").value;

    // Validate input
    if (!description || !type || !category || !date) {
        errorMessage.textContent = "Please fill all fields.";
        return;
    }

    if (!Number.isFinite(amount) || amount <= 0) {
        errorMessage.textContent = "Amount must be a positive number.";
        return;
    }

    errorMessage.textContent = "";

    const transaction = {
        id: Date.now(),
        description,
        amount,
        type,
        category,
        date
    };

    transactions.push(transaction);

    saveTransactions();
    updateSummary();
    displayTransactions();

    form.reset();
});

// Delete transaction
const deleteTransaction = id => {
    transactions = transactions.filter(transaction =>
        transaction.id !== id
    );

    saveTransactions();
    updateSummary();
    displayTransactions();
};

// Filter transactions
filter.addEventListener("change", displayTransactions);

// Display saved data when page loads
updateSummary();
displayTransactions();
