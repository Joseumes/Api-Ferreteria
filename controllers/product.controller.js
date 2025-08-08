import { 
  getAllproduct,
  getproductById,
  createproduct,
  updateproduct,
  deleteproduct 
} from '../services/product.service.js';

const getproductHandler = async (req, res) => {
  try {
    const data = getAllproduct();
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


const getproductHandlerByParam = async (req, res) => {
  try {
    const id = req.params.id;
    const client = getproductById(id);
    if (!client) {
      return res.status(404).json({ message: "cliente no encontrado" });
    }
    res.status(200).json({ message: "success",  client });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const postproductHandler = async (req, res) => {
  try {
    const result = createproduct(req.body);
    if (!result.success) {
      return res.status(result.message.includes("existe") ? 409 : 400).json({ message: result.message });
    }
    res.status(201).json({ message: "success", data: { clientId: result.id } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const putproductHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = updateproduct(id, req.body);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Cliente actualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const deleteproductHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = deleteproduct(id);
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
  getproductHandler,
  getproductHandlerByParam,
  postproductHandler,
  putproductHandler,
  deleteproductHandler
};