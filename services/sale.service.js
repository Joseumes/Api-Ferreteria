import { sales } from '../mock-data/sales.data.js';

const getAllsales = () => sales;

const getsalesById = (id) => sales.find(s => s.id == id);

const createsales = (newsales) => {
  const exists = sales.find(s => s.id == newsales.id);
  if (exists) return { success: false, message: "Venta ya existe" };
  
  if (!newsales.clienteId || !newsales.productoId || !newsales.cantidad || !newsales.total || !newsales.fecha) {
    return { success: false, message: "clienteId, productoId, cantidad, total y fecha son requeridos" };
  }
  
  sales.push(newsales);
  return { success: true, id: newsales.id };
};

const updatesales = (id, updatedsales) => {
  const index = sales.findIndex(s => s.id == id);
  if (index === -1) return { success: false, message: "Venta no encontrada" };
  
  sales[index] = { ...sales[index], ...updatedsales };
  return { success: true };
};

const deletesales = (id) => {
  const index = sales.findIndex(s => s.id == id);
  if (index === -1) return { success: false, message: "Venta no encontrada" };
  
  sales.splice(index, 1);
  return { success: true };
};

export {
  getAllsales,
  getsalesById,
  createsales,
  updatesales,
  deletesales
};