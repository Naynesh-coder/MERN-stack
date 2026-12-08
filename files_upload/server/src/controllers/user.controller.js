const create = (req, res) => {
    console.log(req.files)
    console.log(req.body)
}

module.exports = {create}