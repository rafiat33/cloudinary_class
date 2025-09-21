const {addProduct} = require('../controller/userController')
const upload = require('../middleware/multer')
const router =  require ('express').Router()
//const {storage} =require('../config/cloudinary')

router.post('/product',upload.single('image'), addProduct)
//router.get('/product', allProduct);
router.get('/users', getAll)
router.get('/user/:userId', getOne);router.get('/userId',getAll);
router.put('/user/:userId', upload.array('images', 5), updateUser);
router.delete('/user/:userId', deleteUser);



module.exports = router