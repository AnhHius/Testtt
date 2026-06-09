import { HomestayService } from '../services/homestay.service';

class HomestayController {
  private homestayService: HomestayService;

  constructor() {
    this.homestayService = new HomestayService();
  }

  async getAllHomestays(req, res) {
    try {
      const homestays = await this.homestayService.getAll();
      res.status(200).json(homestays);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }

  async getHomestayById(req, res) {
    try {
      const { id } = req.params;
      const homestay = await this.homestayService.getById(id);
      res.status(200).json(homestay);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async createHomestay(req, res) {
    try {
      const homestayData = req.body;
      const newHomestay = await this.homestayService.create(homestayData);
      res.status(201).json(newHomestay);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export const homestayController = new HomestayController();
