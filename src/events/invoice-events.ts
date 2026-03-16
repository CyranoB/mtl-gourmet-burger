import { EventEmitter } from "events";

const invoiceEvents = new EventEmitter();

invoiceEvents.on('sendInvoice', async (email: string) => {
	// Invoice sending logic here
});

export default invoiceEvents;
