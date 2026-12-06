import db from './connection.js'

const createDb = process.argv.includes('--create-db');

if (createDb) {
	db.exec('DROP TABLE IF EXISTS users;');
	db.exec('DROP TABLE IF EXISTS calendars;');
	db.exec('DROP TABLE IF EXISTS calendar_days;');
};

//DDL
db.exec(`
	CREATE TABLE IF NOT EXISTS users (
		user_id INTEGER PRIMARY KEY AUTOINCREMENT,
		email VARCHAR(255) UNIQUE NOT NULL,
		username VARCHAR(100) UNIQUE NOT NULL,
		password VARCHAR(255),
		verified_email BOOLEAN
	);
`);

db.exec(`
	CREATE TABLE IF NOT EXISTS calendars (
		calendar_id INTEGER PRIMARY KEY AUTOINCREMENT,
		calendar_user_id INTEGER,
		name VARCHAR(255),
		url VARCHAR(255),
		FOREIGN KEY (calendar_user_id) REFERENCES (user_id)
	);
`);

db.exec(`
	CREATE TABLE IF NOT EXISTS doors (
		door_id INTEGER PRIMARY KEY AUTOINCREMENT,
		door_calendar_id INTEGER,
		name VARCHAR(255),
		url VARCHAR(255),
		FOREIGN KEY (door_calendar_id) REFERENCES (calendar_id)
	);
`);

//DML
db.exec("INSERT INTO users (email, name, password, verified_email) VALUES ('anoep@test.com', 'anoep', '$2b$10$Fdz1HYY3LUTci9cO0zwMRuruJhvdZi4W.NRBjCztTHkoNZYBNbima', 1);");
db.exec("INSERT INTO calendars (name, calendar_user_id) VALUES ('main', 1)");

//INSERT CALENDAR DAYS FROM calendarDays.js
