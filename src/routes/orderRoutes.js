const express = require('express');
const router = express.Router();
const OrderController = require('../controllers/orderController');
const OrderRepo = require('../repositories/orderRpository'); // Thêm import OrderRepo để sử dụng trong route xóa đơn hàng

router.get('/', OrderController.getHome);
router.post('/add', OrderController.createOrder);
router.post('/update-address/:orderid', OrderController.updateAddress); // Route cập nhật địa chỉ (Yêu cầu 3)

router.get('/delete/:id', async (req, res) => {
    await OrderRepo.deleteOrder(req.params.id);
    res.redirect('/orders');
});

module.exports = router;