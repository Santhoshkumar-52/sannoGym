const sql = require('../connection/db.js')

const addNewStaff = (req, res) => {
    sql.query('INSERT INTO staffdetails (first_name, last_name, email, phone, gender, date_of_birth, address, group_id, STATUS) VALUES (?,?,?,?,?,?,?,?,?)', ['Rahul', 'Sharma', 'rahul@sannogym.com', '9876543222', 'Male', '1995-07-15', '45 New Street, City', 3, 'Active'], (err, result) => {
        if (result) {
            return res.status(200).send(result)
        }
        res.status(500).send(err)
    })
}

module.exports = { addNewStaff }