import { 
  getAllClients, 
  getClientById, 
  createClient, 
  updateClient, 
  deleteClient 
} from '../services/client.service.js';

const getClientsHandler = async (req, res) => {
  try {
    const data = getAllClients();
    res.status(200).json({
      message: "success",
      clients: data,
      count: data.length
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};


const getClientHandlerByParam = async (req, res) => {
  try {
    const id = req.params.id;
    const client = getClientById(id);
    if (!client) {
      return res.status(404).json({ message: "cliente no encontrado" });
    }
    res.status(200).json({ message: "success",  client });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const postClientHandler = async (req, res) => {
  try {
    const result = createClient(req.body);
    if (!result.success) {
      return res.status(result.message.includes("existe") ? 409 : 400).json({ message: result.message });
    }
    res.status(201).json({ message: "success", data: { clientId: result.id } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const putClientHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = updateClient(id, req.body);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Cliente actualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const deleteClientHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = deleteClient(id);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Cliente eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export {
  getClientsHandler,
  getClientHandlerByParam,
  postClientHandler,
  putClientHandler,
  deleteClientHandler
};