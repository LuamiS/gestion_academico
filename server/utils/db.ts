import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '',
  database: 'gestion_academica',
  waitForConnections: true,
  connectionLimit: 10,
  port: 3306
})