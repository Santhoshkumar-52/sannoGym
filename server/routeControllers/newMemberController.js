const sql = require('../connection/db.js')

const getLastAttendanceNo = () => {
    return new Promise((resolve, reject) => {
        sql.query('SELECT attendance_id FROM membermaster WHERE attendance_id IS NOT NULL ORDER BY attendance_id DESC LIMIT 1', (err, result) => {
            if (err) {
                return reject(err)
            }
            if (result.length > 0) {
                return resolve(result[0].attendance_id)
            }
            else {
                return resolve(null);
            }
        })
    })
}
const addMember = async (req, res) => {
    const lastattendanceid = await getLastAttendanceNo()
    console.log(typeof (lastattendanceid));

    let attendance_id;
    if (!lastattendanceid) {
        attendance_id = "1324";
    } else {
        attendance_id = String(Number(lastattendanceid) + 1)
    }

    const {
        address,
        branchid,
        dob,
        email,
        emg_phone,
        first_name,
        gender,
        height,
        joining_date,
        last_name,
        loginid,
        phone,
        plan,
        remarks,
        source,
        status,
        weight
    } = req.body;
    const insertingValues = [
        address,
        branchid,
        dob,
        email,
        emg_phone,
        first_name,
        gender,
        height,
        joining_date,
        last_name,
        loginid,
        phone,
        plan,
        remarks,
        source,
        status,
        weight,
        attendance_id
    ]
    sql.query('SELECT phone,email FROM membermaster WHERE phone = ? or email=?', [insertingValues[11], insertingValues[3]], (err, result) => {
        if (err) {
            return res.status(200).json({
                icon: 'error',
                text: err.sqlMessage,
                title: 'Oops'
            });
        }
        if (result.length > 0) {
            duplicateFields = []
            if (result[0].phone === insertingValues[11]) {
                duplicateFields.push("phone number");
            }

            if (result[0].email === insertingValues[3]) {
                duplicateFields.push("email");
            }
            return res.status(200).json({
                "icon": 'error',
                'text': `The ${duplicateFields} is already Registered`,
                'title': 'Oops'
                // 'result': result
            })
        }

        sql.query('INSERT INTO membermaster (address,branchid,dob,email,emergency_contact,first_name,gender,height_cm,join_date,last_name, created_by,phone,current_planid,notes,referral,membership_status, weight_kg,attendance_id) VALUES(?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)', insertingValues, (err, result) => {

            if (err) {
                return res.status(200).json({
                    "icon": 'error',
                    'text': err,
                    'title': 'Oops'
                })
            }
            res.status(200).json({
                "icon": 'success',
                'text': 'New Member added',
                'title': 'Success',
                'sub_text': result
            })
        })

    })
}
const getallMembers = async (req, res) => {
    const { branchid } = req.body
    sql.query('SELECT *, (SELECT plan_name FROM planmaster WHERE planid = current_planid) AS plan_name FROM membermaster WHERE branchid = 3 ORDER BY created_at DESC, memberid DESC', [branchid], (err, result) => {
        if (err) {
            return res.status(404)
        }
        if (result.length > 0) {
            res.status(200).send(result)
        }
    })
}

const updateMember = (req, res) => {
    const memberid = req.params.memberId;
    const action = req.query.action;
    if (action === 'getMember') {
        sql.query('SELECT * FROM membermaster WHERE memberid=?', [memberid], (err, result) => {
            if (err) {
                return res.status(500).json({
                    icon: 'error',
                    title: 'Oops',
                    text: 'Something went wrong, try later'
                })
            }
            if (result.length == 0) {
                return res.status(200).json({
                    icon: 'info',
                    text: 'No Member Found'
                })
            }
            if (result.length > 0) {
                // console.log(result[0].dob.split('T'));

                const data = {
                    'first_name': result[0].first_name,
                    'last_name': result[0].last_name,
                    'email': result[0].email,
                    'phone': result[0].phone,
                    'emg_phone': result[0].emergency_contact,
                    'source': result[0].referral,
                    'gender': result[0].gender.toLowerCase(),
                    'dob': `${result[0].dob.getFullYear()}-${String(result[0].dob.getMonth() + 1).padStart(2, '0')}-${String(result[0].dob.getDate()).padStart(2, '0')}`,
                    'address': result[0].address,
                    'joining_date': `${result[0].join_date.getFullYear()}-${String(result[0].join_date.getMonth() + 1).padStart(2, '0')}-${String(result[0].join_date.getDate()).padStart(2, '0')}`,
                    'plan': result[0].current_planid,
                    'status': result[0].membership_status.toLowerCase(), //== 1 ? 'active' : 'inactive',
                    'height': parseInt(result[0].height_cm, 10),
                    'weight': parseInt(result[0].weight_kg, 10),
                    'remarks': result[0].notes,
                }
                return res.status(200).send(data)
            }
        })
    }
    if (action === 'updateMember') {
        console.log(memberid, "has been Updated")
    }
}
module.exports = { addMember, getallMembers, updateMember }