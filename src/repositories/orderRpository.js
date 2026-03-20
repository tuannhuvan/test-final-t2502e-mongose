const connectDB = require('../configs/db');

class OrderRepository {
    async getCollection() {
        const db = await connectDB();
        return db.collection("OrderCollection");
    }

    // CREATE (Yêu cầu 2)
    async insertMany(orders) {
        const col = await this.getCollection();
        return await col.insertMany(orders);
    }

    // READ ALL (Yêu cầu 5)
    async findAll() {
        const col = await this.getCollection();
        return await col.find({}).toArray();
    }

    // READ ONE
    async findById(orderid) {
        const col = await this.getCollection();
        return await col.findOne({ orderid: parseInt(orderid) });
    }

    // UPDATE (Yêu cầu 3)
    async updateAddress(orderid, newAddress) {
        const col = await this.getCollection();
        return await col.updateOne(
            { orderid: parseInt(orderid) }, 
            { $set: { delivery_address: newAddress } }
        );
    }

    // DELETE (Yêu cầu 4)
    async deleteOrder(orderid) {
        const col = await this.getCollection();
        return await col.deleteOne({ orderid: parseInt(orderid) });
    }

    // AGGREGATION (Yêu cầu 6 & 7)
    async sumTotalAmount() {
        const col = await this.getCollection();
        const result = await col.aggregate([
            { $group: { _id: null, grandTotal: { $sum: "$total_amount" } } }
        ]).toArray();
        return result[0]?.grandTotal || 0;
    }

    async countSomiProduct() {
        const col = await this.getCollection();
        const result = await col.aggregate([
            { $unwind: "$products" },
            { $match: { "products.product_id": "somi" } },
            { $count: "count" }
        ]).toArray();
        return result[0]?.count || 0;
    }
}

module.exports = new OrderRepository();