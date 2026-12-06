import crypto from 'node:crypto';
//util for reaching the have i been pwned api 
//if password exist, the function returns a sha1 encrypted password suffix
//and the amount of data breaches its been involved in seperated by ':'
//else undefined

export async function hasPasswordBeenPwned (password = "") {
	//sha1 encrypted password for the "Have i been Pwned? API"
	//API returns sha1 hex in uppercase.
	const sha1Password = crypto.createHash('sha1').update(password).digest('hex').toUpperCase();
	//Have i been pwned, uses the "prefix" (first 5 chars of the sha1password) to lookup related passwords.
	const prefix = sha1Password.slice(0, 5);
	const suffix = sha1Password.slice(5, 40);
	const haveIBeenPwnedAPI = `https://api.pwnedpasswords.com/range/${prefix}`;

	let pwnedPasswords;
	try {
		const response = await fetch(haveIBeenPwnedAPI);
		pwnedPasswords = await response.text();
	} catch (error) {
		return error.message;
	};

	//list seperated each row with windows style \r\n
	const pwnedPasswordArray = pwnedPasswords.split('\r\n');
	const findPwnedPassword = pwnedPasswordArray.find((p) => p.split(':')[0] === suffix);

	if (!findPwnedPassword) {
		return console.log("Password has not been pwned.")
	}
	return findPwnedPassword.split(":");
};