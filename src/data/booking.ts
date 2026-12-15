// ONE place for the booking link.
// Every "Book Ticket" / "Booking" button imports this and opens a WhatsApp chat
// with a ready-to-send message. To change the number or message, change it here only.
export const whatsappNumber = '919070890709' // country code + number, no "+" or spaces

export const bookingMessage = [
  'Hello Air Bounce Team,',
  '',
  'I would like to book tickets. Please share the details:',
  '',
  'Name: ',
  'Date of visit: ',
  'Preferred time slot: ',
  'Number of persons (adults / kids): ',
  '',
  'Thank you!',
].join('\n')

export const bookingUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(bookingMessage)}`
