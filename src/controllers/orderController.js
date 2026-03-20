const OrderRepo = require('../repositories/orderRpository');

class OrderController {
    async getHome(req, res) {
        try {
            const orders = await OrderRepo.findAll();
            const total = await OrderRepo.sumTotalAmount();
            const somi = await OrderRepo.countSomiProduct();

            let html = `
            <!DOCTYPE html>
            <html>
            <head>
                <title>eShop Management</title>
                <link rel="stylesheet" href="/css/style.css">
            </head>
            <body>
                <h1>🛒 eShop Order Management</h1>
                
                <div class="stats-container">
                    <div class="stat-card">💰 Tổng doanh thu: <strong>${total} USD</strong></div>
                    <div class="stat-card">👕 Số lượng Sơ mi: <strong>${somi}</strong></div>
                </div>

                <div class="form-container">
                    <h3>Thêm đơn hàng mới</h3>
                    <form action="/orders/add" method="POST" class="form-group">
                        <input type="number" name="orderid" placeholder="Mã đơn hàng (ID)" required>
                        <input type="text" name="product_name" placeholder="Tên sản phẩm" required>
                        <input type="number" name="price" placeholder="Giá" step="0.1" required>
                        <input type="number" name="quantity" placeholder="Số lượng" required>
                        <input type="text" name="delivery_address" placeholder="Địa chỉ giao hàng" required style="grid-column: span 2;">
                        <button type="submit">XÁC NHẬN LƯU ĐƠN HÀNG</button>
                    </form>
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>STT</th><th>Mã ĐH</th><th>Sản phẩm</th><th>Giá</th><th>SL</th><th>Tổng</th><th>Địa chỉ</th><th>Thao tác</th>
                        </tr>
                    </thead>
                    <tbody>`;
            
            let stt = 1;
            orders.forEach(o => {
                o.products.forEach(p => {
                    html += `
                    <tr>
                        <td>${stt++}</td>
                        <td>${o.orderid}</td>
                        <td>${p.product_name}</td>
                        <td>${p.price}</td>
                        <td>${p.quantity}</td>
                        <td>${(p.price * p.quantity).toFixed(2)}</td>
                        <td>
                            <form action="/orders/update-address/${o.orderid}" method="POST" style="display:inline;">
                                <input type="text" name="newAddress" value="${o.delivery_address}" style="width:100px; padding:2px;">
                                <button type="submit" style="padding:2px 5px; font-size:10px; grid-column: auto;">Lưu</button>
                            </form>
                        </td>
                        <td>
                            <a href="/orders/delete/${o.orderid}" class="btn-delete" onclick="return confirm('Xóa đơn hàng này?')">Xóa</a>
                        </td>
                    </tr>`;
                });
            });

            html += `</tbody></table></body></html>`;
            res.send(html);
        } catch (err) { res.status(500).send(err.message); }
    }

    async createOrder(req, res) {
        const { orderid, product_name, price, quantity, delivery_address } = req.body;
        const newOrder = {
            orderid: parseInt(orderid),
            products: [{
                product_id: product_name.toLowerCase().includes("somi") ? "somi" : "other",
                product_name,
                price: parseFloat(price),
                quantity: parseInt(quantity)
            }],
            total_amount: parseFloat(price) * parseInt(quantity),
            delivery_address
        };
        await OrderRepo.insertMany([newOrder]);
        res.redirect('/orders');
    }

    async updateAddress(req, res) {
        const { orderid } = req.params;
        const { newAddress } = req.body;
        await OrderRepo.updateAddress(orderid, newAddress);
        res.redirect('/orders');
    }
}

module.exports = new OrderController();