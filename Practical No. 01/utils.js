function getCurrentDate() {
    return new Date().toDateString();
}

function formatCurrency(amount) {
    return '$' + amount.toFixed(2);
}

module.exports = {
    getCurrentDate,
    formatCurrency
};