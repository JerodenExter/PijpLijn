import express from 'express'

const app = express()

app.get('/', (req, res) => {
    res.send('Vierkante opblaastandenpasta')
})

app.listen(3006)