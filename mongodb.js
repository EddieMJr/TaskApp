// C(create) R(read) U(update) D(delete) 

// const mongodb = require('mongodb')
// const MongoClient = mongodb.MongoClient
// const ObjectID = mongodb.ObjectId

const { MongoClient, ObjectId } = require('mongodb')

const connectionURL = 'mongodb://127.0.0.1:27017'
const databaseName = 'taskApp'

const id = new ObjectId()

MongoClient.connect(connectionURL)
    .then(client => {
        const db = client.db(databaseName)

        // db.collection('users').insertOne({
        //     _id: id,
        //     name: 'Alonzo',
        //     age: 17
        // })
        // .then(result => {
        //     console.log(result.insertedId)
        // })
        // .catch(error => {
        //     console.log('Unable to insert user!', error)
        // })

        // Find ONE user in database
        // db.collection('users').findOne({ 
        //     _id: new ObjectId("68b5bbb0fe1e1871278608ab")
        // })
        // .then (user => {
        //     console.log(user)
        // })
        // .catch(error => {
        //     return console.log('Unable to fetch')
        // })

        // Find MULTIPLE users with similar attributes
    //     db.collection('users').find({name: 'Eddie'}).toArray()
    //         .then(users => {
    //             console.log(users)
    //         })

    //     db.collection('users').countDocuments({name: 'Eddie'})
    //         .then(count => {
    //             console.log(count)
    //         })    

    // db.collection('tasks').findOne({ 
    //         _id: new ObjectId("68b5bde257e2087793821724")
    //     })
    //     .then (task => {
    //         console.log(task)
    //     })
    //     .catch(error => {
    //         return console.log('Unable to fetch')
    //     })

    //     db.collection('tasks').find({completed: true}).toArray()
    //          .then(tasks => {
    //              console.log(tasks)
    //          })

        // db.collection('tasks').updateMany({
        //     completed: false
        // }, {
        //     $set: {
        //         completed: true
        //     }
        // }).then((result) => {
        //     console.log(result.modifiedCount)
        // }).catch((error) => {
        //     console.log(error)
        // })    

        // db.collection('tasks').deleteOne({
        //     description : "Study for Mid-Evals"
        // }).then ((result) => {
        //     console.log(result)
        // }).catch((error) => {
        //     console.log(error)
        // })


    })
    .catch(error => {
        console.log('Unable to connect to database!', error)
    })