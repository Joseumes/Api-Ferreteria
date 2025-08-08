import { 
  getAllsupplier,
  getsupplierById,
  createsupplier,
  updatesupplier,
  deletesupplier 
} from '../services/supplier.service.js';

const getsupplierHandler = async (req, res) => {
  try {
    const data = getAllsupplier();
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


const getsupplierHandlerByParam = async (req, res) => {
  try {
    const id = req.params.id;
    const client = getsupplierById(id);
    if (!client) {
      return res.status(404).json({ message: "Proveedor no encontrado" });
    }
    res.status(200).json({ message: "success",  client });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const postsupplierHandler = async (req, res) => {
  try {
    const result = createsupplier(req.body);
    if (!result.success) {
      return res.status(result.message.includes("existe") ? 409 : 400).json({ message: result.message });
    }
    res.status(201).json({ message: "success", data: { clientId: result.id } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const putsupplierHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = updatesupplier(id, req.body);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Proveedor actualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const deletesupplierHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = deletesupplier(id);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Provedor eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export {
  getsupplierHandler,
  getsupplierHandlerByParam,
  postsupplierHandler,
  putsupplierHandler,
  deletesupplierHandler
};