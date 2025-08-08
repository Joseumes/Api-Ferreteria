import { suppliers } from '../mock-data/supplier.data.js';

const getAllsupplier = () => suppliers;

const getsupplierById = (id) => suppliers.find(c => c.id == id);

const createsupplier = (newsupplier) => {
  const exists = suppliers.find(c => c.id == newsupplier.id);
  if (exists) return { success: false, message: "Proveedor ya existe" };
  if (!newsupplier.nombre || !newsupplier.telefono) {
    return { success: false, message: "Nombre y teléfono son requeridos" };
  }
  suppliers.push(newsupplier);
  return { success: true, id: newsupplier.id };
};

const updatesupplier = (id, updatedsupplier) => {
  const index = suppliers.findIndex(c => c.id == id);
  if (index === -1) return { success: false, message: "Proveedor no encontrado" };
  suppliers[index] = { ...suppliers[index], ...updatedsupplier };
  return { success: true };
};

const deletesupplier = (id) => {
  const index = suppliers.findIndex(c => c.id == id);
  if (index === -1) return { success: false, message: "Proveedor no encontrado" };
  suppliers.splice(index, 1);
  return { success: true };
};

export {
  getAllsupplier,
  getsupplierById,
  createsupplier,
  updatesupplier,
  deletesupplier
};