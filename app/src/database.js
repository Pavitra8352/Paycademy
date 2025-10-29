var mysql = require('mysql');
var con = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    port: '3306',
    database: 'paycademy'
});
//now establish connection 
con.connect(function (error) {
    if (error) {
        console.log('Error in establishing connection');
        connect.log(error);
    }
    else
        console.log('Database connection established.');
});
module.exports.con = con //required