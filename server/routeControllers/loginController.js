const sql = require('../connection/db.js')
const jwt = require('jsonwebtoken')
require('dotenv').config({ path: '../env/.env' })

const checkLogin = (req, res) => {
    const { email, password } = req.body;
    sql.query('SELECT l.login_id,s.first_name,l.email,l.password,(SELECT group_name FROM groupmaster WHERE group_id=l.group_id) AS group_name,l.group_id,s.branch_id,(SELECT branchname FROM branchmaster WHERE branch_id=b.branch_id) AS branchname  FROM loginmaster l JOIN staffdetails s ON l.staff_id = s.staff_id JOIN branchmaster b ON s.branch_id = b.branch_id WHERE l.email = ? AND l.password = ?', [email, password], (err, result) => {

        if (err) {
            return res.status(500).json({
                icon: "error",
                title: "Server Error",
                text: "Something went wrong. Please try again later.",
            });
        }
        if (result.length == 0) {
            return res.status(401).json({
                icon: "error",
                title: "Oops",
                text: "Invalid Credentials, Check your Email and Password",
            });
        }
        // console.log(result)
        const payload = {
            email: result[2],
            password: result[3]
        }
        const secretKey = process.env.SECRETKEY;
        const signedJWT = jwt.sign(payload, secretKey, { expiresIn: '30s' })
        return res.status(200).json({
            // token: signedJWT,
            icon: "success",
            title: "Login Success",
            text: `Hi ${result[0].first_name}`,
            email: result[0].email,
            password: result[0].password,
            groupid: result[0].group_id,
            loginid: result[0].login_id,
            groupname: result[0].group_name,
            first_name: result[0].first_name,
            branchid: result[0].branch_id,
            branchname: result[0].branchname
        });
    })
}


module.exports = { checkLogin }