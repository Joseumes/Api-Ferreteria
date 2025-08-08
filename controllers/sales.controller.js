import { 
  getAllsales,
  getsalesById,
  createsales,
  updatesales,
  deletesales 
} from '../services/sale.service.js';

const getsalesHandler = async (req, res) => {
  try {
    const data = getAllsales();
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


const getsalesHandlerByParam = async (req, res) => {
  try {
    const id = req.params.id;
    const client = getsalesById(id);
    if (!client) {
      return res.status(404).json({ message: "cliente no encontrado" });
    }
    res.status(200).json({ message: "success",  client });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const postsalesHandler = async (req, res) => {
  try {
    const result = createsales(req.body);
    if (!result.success) {
      return res.status(result.message.includes("existe") ? 409 : 400).json({ message: result.message });
    }
    res.status(201).json({ message: "success", data: { clientId: result.id } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const putsalesHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = updatesales(id, req.body);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Cliente actualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const deletesalesHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = deletesales(id);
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
  getsalesHandler,
  getsalesHandlerByParam,
  postsalesHandler,
  putsalesHandler,
  deletesalesHandler
};