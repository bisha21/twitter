// import express from "express";
// import fs from 'fs';
// import path from 'path';
// import { fileURLToPath } from 'url';
// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);
// console.log("dirname", __dirname);
// console.log("filename", __filename);

// const router = express.Router();
// const filePath = path.join(__dirname, 'data.json');
// const data = fs.readFileSync(filePath, 'utf-8');
// const products = JSON.parse(data);



// router.get('/ifsls ', (req, res) => {

//     try {

//         res.json(products);
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Inernal server Error" });
//     }
// });

// router.get('/:id', (req, res) => {
//     const id = req.params.id;
//     console.log("id", req.params.id);

//     console.log("query", req.query);

//     try {
//         const product = products.find((p) => p.id === id);
//         if (product) {
//             res.status(200).json({
//                 status: "success",
//                 message: "Product found Successfully",
//                 data: product
//             });
//         } else {
//             res.status(404).json({ error: 'Product not found' });
//         }
//     } catch (err) {
//         console.error(err);
//         res.status(500).json({ error: 'Failed to read products file' });
//     }

// })


// router.post('/', (req, res) => {
//     const { id, name, price, category, inStock } = req.body
//     if (!id || !name || !price || !category || !inStock) {
//         return res.status(400).json({ error: 'Missing required fields' });
//     }

//     /*
//     {
//     id:
//     name:
//     price:
//     category:
//     inStock:
//     }
//     */
//     const newProduct = req.body;
//     products.push(newProduct);
//     fs.writeFileSync(filePath, JSON.stringify(products));
//     res.status(201).json({ message: 'Product created successfully' });

// }

// )


// router.delete('/:id', (req, res) => {
//     const id = req.params.id;
//     const index = products.findIndex((p) => p.id === id);
//     if (index === -1) {
//         return res.status(404).json({ error: 'Product not found' });
//     }
//     products.splice(index, 1);
//     fs.writeFileSync(filePath, JSON.stringify(products));
//     res.status(204).json({ message: 'Product deleted successfully' });
// })


// router.patch('/:id', (req, res) => {
//     const id = req.params.id;
//     const updatedProduct = req.body;
//     const index = products.findIndex((p) => p.id === id);
//     if (index === -1) {
//         return res.status(404).json({ error: 'Product not found' });
//     }
//     products[index] = {
//         ...products[index],

//         ...updatedProduct
//     };
//     fs.writeFileSync(filePath, JSON.stringify(products));
//     res.status(200).json({ message: 'Product updated successfully' });
// })



// export default router
