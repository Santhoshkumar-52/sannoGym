const sql = require('../connection/db.js')

const getPlans = (req, res) => {
    sql.query('SELECT * FROM planmaster WHERE is_active=1 ORDER BY planid', (err, result) => {
        if (err) {
            return res.status(404)
        }
        res.status(200).send(result)
        console.log(result)
    })
}

module.exports = { getPlans }