import { products } from '../mock-data/products.data.js';

const getAllproduct = () => products;

const getproductById = (id) => products.find(p => p.id == id);

const createproduct = (newProduct) => {
  const exists = products.find(p => p.id == newProduct.id);
  if (exists) return { success: false, message: "Producto ya existe" };
  
  if (!newProduct.nombre || !newProduct.categoria || !newProduct.precio || !newProduct.stock) {
    return { success: false, message: "Nombre, categoría, precio y stock son requeridos" };
  }
  
  products.push(newProduct);
  return { success: true, id: newProduct.id };
};

const updateproduct = (id, updatedProduct) => {
  const index = products.findIndex(p => p.id == id);
  if (index === -1) return { success: false, message: "Producto no encontrado" };
  
  products[index] = { ...products[index], ...updatedProduct };
  return { success: true };
};

const deleteproduct = (id) => {
  const index = products.findIndex(p => p.id == id);
  if (index === -1) return { success: false, message: "Producto no encontrado" };
  
  products.splice(index, 1);
  return { success: true };
};

export {
  getAllproduct,
  getproductById,
  createproduct,
  updateproduct,
  deleteproduct
};