 use('ecommerce');

 //db.products.find({"name":"Wireless Mouse"})

 //db.products.find({ price: { $gt: 1000 } })

 //db.products.find({ price: { $gte: 1000, $lte: 50000 } })

 //db.products.find({ $or: [{ category: "Electronics" }, { stock: { $lt: 50 } }] })

 //db.products.find({}, { name: 1, price: 1, _id: 0 })

 //db.products.find().sort({ price: -1 }).limit(2)

 /*db.products.updateOne(
{ name: "Wireless Mouse" },
{ $set: { price: 899 } }
)*/

/*db.products.updateMany(
{ category: "Electronics" },
{ $inc: { stock: 10 } }
)*/

/*db.products.updateOne(
{ name: "Wireless Mouse" },
{ $push: { tags: "new" } }
)*/

//db.contacts.deleteOne({ name: "Alice" })

//db.orders.deleteMany({ status: "Delivered" })

//db.products.createIndex({ name: 1 })

//db.products.getIndexes()

db.products.find({ price: { $gt: 5000 } }).explain("executionStats")
