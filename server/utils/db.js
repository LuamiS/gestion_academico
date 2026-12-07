import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',
  password: 'Root',
  database: 'gestion_academico',
  waitForConnections: true,
  connectionLimit: 10
})