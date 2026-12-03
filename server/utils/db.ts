// server/utils/db.ts
import mysql from 'mysql2/promise'

export const pool = mysql.createPool({
  host: 'localhost',
  user: 'root',        // Cambia si usas otro usuario
  password: 'Root',        // Pon tu contraseña de MySQL si tienes una
  database: 'gestion_academica',
  waitForConnections: true,
  connectionLimit: 10
})