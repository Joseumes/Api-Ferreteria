import { employees } from '../mock-data/employees.data.js';

const getAllemployees = () => employees;

const getemployeesById = (id) => employees.find(c => c.id == id);

const createemployees = (newemployees) => {
  const exists = employees.find(c => c.id == newemployees.id);
  if (exists) return { success: false, message: "Empleado ya existe" };
  if (!newemployees.nombre || !newemployees.telefono) {
    return { success: false, message: "Nombre y teléfono son requeridos" };
  }
  employees.push(newemployees);
  return { success: true, id: newemployees.id };
};

const updateemployees = (id, updatedemployees) => {
  const index = employees.findIndex(c => c.id == id);
  if (index === -1) return { success: false, message: "Empleado no encontrado" };
  employees[index] = { ...employees[index], ...updatedemployees };
  return { success: true };
};

const deleteemployees = (id) => {
  const index = employees.findIndex(c => c.id == id);
  if (index === -1) return { success: false, message: "Empleado no encontrado" };
  employees.splice(index, 1);
  return { success: true };
};

export {
  getAllemployees,
  getemployeesById,
  createemployees,
  updateemployees,
  deleteemployees
};