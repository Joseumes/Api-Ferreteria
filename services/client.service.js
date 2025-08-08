import { clients } from '../mock-data/clients.data.js';

const getAllClients = () => clients;

const getClientById = (id) => clients.find(c => c.id == id);

const createClient = (newClient) => {
  const exists = clients.find(c => c.id == newClient.id);
  if (exists) return { success: false, message: "Cliente ya existe" };
  if (!newClient.nombre || !newClient.telefono) {
    return { success: false, message: "Nombre y teléfono son requeridos" };
  }
  clients.push(newClient);
  return { success: true, id: newClient.id };
};

const updateClient = (id, updatedClient) => {
  const index = clients.findIndex(c => c.id == id);
  if (index === -1) return { success: false, message: "Cliente no encontrado" };
  clients[index] = { ...clients[index], ...updatedClient };
  return { success: true };
};

const deleteClient = (id) => {
  const index = clients.findIndex(c => c.id == id);
  if (index === -1) return { success: false, message: "Cliente no encontrado" };
  clients.splice(index, 1);
  return { success: true };
};

export {
  getAllClients,
  getClientById,
  createClient,
  updateClient,
  deleteClient
};