module.exports= reqFilter = (req, resp, next) => {
    if (!req.query.age) {
        resp.send('Please Provide Your Age')
    }
    else if (req.query.age < 19) {
        resp.send('You are under Aged')
    }
    else {
        next();
    }
}