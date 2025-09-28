const sql = require('../connection/db.js')


const getAllExpense = (req, res) => {
    sql.query('SELECT e.*,ec.categoryname FROM expenses e JOIN expensecategory ec ON e.category = ec.id', (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(200).json(result);
    });
};
const insertExpense = (req, res) => {
    sql.query('INSERT INTO expenses(title,amount,category,expense_date,memberid,groupid) VALUES (?,?,?,?,?,?)', [], (err, result) => {
        if (err) return res.status(500).json(err);
        res.status(200).json(result);
    });
}

module.exports = { getAllExpense, insertExpense };