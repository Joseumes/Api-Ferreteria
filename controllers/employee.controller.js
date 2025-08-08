import { 
  getAllemployees,
  getemployeesById,
  createemployees,
  updateemployees,
  deleteemployees 
} from '../services/employee.service.js';

const getemployeesHandler = async (req, res) => {
  try {
    const data = getAllemployees();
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


const getemployeesHandlerByParam = async (req, res) => {
  try {
    const id = req.params.id;
    const client = getemployeesById(id);
    if (!client) {
      return res.status(404).json({ message: "Empleadono encontrado" });
    }
    res.status(200).json({ message: "success",  client });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const postemployeesHandler = async (req, res) => {
  try {
    const result = createemployees(req.body);
    if (!result.success) {
      return res.status(result.message.includes("existe") ? 409 : 400).json({ message: result.message });
    }
    res.status(201).json({ message: "success", data: { clientId: result.id } });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const putemployeesHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = updateemployees(id, req.body);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Empleado actualizado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

const deleteemployeesHandler = async (req, res) => {
  try {
    const id = req.params.id;
    const result = deleteemployees(id);
    if (!result.success) {
      return res.status(404).json({ message: result.message });
    }
    res.status(200).json({ message: "Empleado eliminado" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error interno del servidor" });
  }
};

export {
  getemployeesHandler,
  getemployeesHandlerByParam,
  postemployeesHandler,
  putemployeesHandler,
  deleteemployeesHandler
};