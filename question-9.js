function emailValidation(email){
    const mail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.com$/
    return mail.test(email)
}
console.log(emailValidation("anurag@sample.com"))
console.log(emailValidation("person@example"))
console.log(emailValidation("thisuse.com"))