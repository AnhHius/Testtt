import { BookingService } from '../services/booking.service';

class BookingController {
  private bookingService: BookingService;

  constructor() {
    this.bookingService = new BookingService();
  }

  async createBooking(req, res) {
    try {
      const bookingData = req.body;
      const newBooking = await this.bookingService.create(bookingData);
      res.status(201).json(newBooking);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }

  async getBookingById(req, res) {
    try {
      const { id } = req.params;
      const booking = await this.bookingService.getById(id);
      res.status(200).json(booking);
    } catch (error) {
      res.status(404).json({ error: error.message });
    }
  }

  async processPayment(req, res) {
    try {
      const { bookingId, paymentDetails } = req.body;
      const paymentResult = await this.bookingService.processPayment(bookingId, paymentDetails);
      res.status(200).json(paymentResult);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  }
}

export const bookingController = new BookingController();
