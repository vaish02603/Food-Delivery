import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";

//placing user model from frontend
const placeOrder  = async (req,res) => {

    try {
        const newOrder = new orderModel({
            userId: req.body.userId,
            items: req.body.items,
            amount: req.body.amount,
            address: req.body.address
        })
        await newOrder.save();
        await userModel.findByIdAndUpdate(req.body.userId,{cartData:{}});     //cleaning the user cart data

        // Return order data for receipt generation
        res.status(200).json({
            success:true,
            orderId: newOrder._id,
            orderData: {
                userId: newOrder.userId,
                items: newOrder.items,
                amount: newOrder.amount,
                address: newOrder.address,
                date: newOrder.date
            }
        })
    } catch (error) {
        console.error("placeOrder error:", error);
        res.status(500).json({success:false,message:"Failed to place order"})
    }
}



//users order for frontend
const userOrders = async(req,res) =>{
    try {
        const orders = await orderModel.find({userId:req.body.userId})
        res.json({success:true,data:orders})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}


//listing orders for admin panel
const listOrders = async(req,res) =>{
    try {
        const orders = await orderModel.find({});
        res.json({success:true,data:orders})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

//api for updating the order status
const updateStatus = async (req,res) =>{
    try {
        const update = { status: req.body.status };
        if (req.body.status === 'Delivered') {
            update.payment = true;
        }
        await orderModel.findByIdAndUpdate(req.body.orderId, update);
        res.json({success:true,message:"status updated"})
    } catch (error) {
        console.log(error);
        res.json({success:false,message:"Error"})
    }
}

// api to confirm payment (mark payment true)
const confirmPayment = async (req, res) => {
    try {
        await orderModel.findByIdAndUpdate(req.body.orderId, { payment: true });
        res.json({ success: true, message: "payment confirmed" })
    } catch (error) {
        console.log(error);
        res.json({ success: false, message: "Error" })
    }
}

export {placeOrder,userOrders, listOrders, updateStatus, confirmPayment};
